const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticate } = require('../middleware/auth');

const prisma = new PrismaClient();

// GET /api/history?month=&year= — monthly summary for heatmap (REQ-4.1)
router.get('/', authenticate, async (req, res, next) => {
    try {
        const now = new Date();
        const month = parseInt(req.query.month) || now.getMonth() + 1;
        const year = parseInt(req.query.year) || now.getFullYear();

        // Build UTC-anchored date range for the month
        const startDate = new Date(`${year}-${String(month).padStart(2, '0')}-01T00:00:00.000Z`);
        const daysInMonth = new Date(year, month, 0).getDate();
        const endDate = new Date(`${year}-${String(month).padStart(2, '0')}-${String(daysInMonth).padStart(2, '0')}T00:00:00.000Z`);

        // Get the user's TDEE for goal comparison
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: { tdee: true },
        });

        // Get daily diet totals
        const dietLogs = await prisma.dietLog.groupBy({
            by: ['logDate'],
            where: {
                userId: req.userId,
                logDate: { gte: startDate, lte: endDate },
            },
            _sum: { calories: true },
        });

        // Get daily hydration totals
        const waterLogs = await prisma.waterLog.groupBy({
            by: ['logDate'],
            where: {
                userId: req.userId,
                logDate: { gte: startDate, lte: endDate },
            },
            _sum: { volumeMl: true },
        });

        // Helper to extract YYYY-MM-DD from a Date without UTC shift
        function toDateStr(d) {
            return d.toISOString().slice(0, 10);
        }

        // Build day map
        const hydrationGoal = 3000;
        const days = [];

        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const diet = dietLogs.find((l) => toDateStr(l.logDate) === dateStr);
            const water = waterLogs.find((l) => toDateStr(l.logDate) === dateStr);

            const caloriesConsumed = diet?._sum?.calories || 0;
            const waterConsumed = water?._sum?.volumeMl || 0;
            const hasData = !!(diet || water);

            let status = 'none'; // no data
            if (hasData && user?.tdee) {
                const withinBudget = caloriesConsumed <= user.tdee && caloriesConsumed > 0;
                const waterOk = waterConsumed >= hydrationGoal;
                if (!withinBudget) status = 'red';          // over budget = always red
                else if (withinBudget && waterOk) status = 'green';  // both goals met
                else status = 'amber';                       // within budget but missed hydration
            }

            days.push({ date: dateStr, caloriesConsumed, waterConsumed, status, hasData });
        }

        res.json({ month, year, days, tdee: user?.tdee || 0 });
    } catch (err) {
        next(err);
    }
});

// GET /api/history/:date — detailed log for a specific date (REQ-4.3)
router.get('/:date', authenticate, async (req, res, next) => {
    try {
        const dateStr = req.params.date;
        const date = new Date(`${dateStr}T00:00:00.000Z`);
        if (isNaN(date.getTime())) {
            return res.status(400).json({ error: 'Invalid date format. Use YYYY-MM-DD.' });
        }

        const dietEntries = await prisma.dietLog.findMany({
            where: { userId: req.userId, logDate: date },
            include: { foodItem: true },
            orderBy: { loggedAt: 'asc' },
        });

        const waterEntries = await prisma.waterLog.findMany({
            where: { userId: req.userId, logDate: date },
            orderBy: { loggedAt: 'asc' },
        });

        const totalCalories = dietEntries.reduce((sum, e) => sum + e.calories, 0);
        const totalWater = waterEntries.reduce((sum, e) => sum + e.volumeMl, 0);

        if (dietEntries.length === 0 && waterEntries.length === 0) {
            return res.json({ date: dateStr, message: 'No data available for this date.', dietEntries: [], waterEntries: [], totalCalories: 0, totalWater: 0 });
        }

        res.json({ date: dateStr, dietEntries, waterEntries, totalCalories, totalWater });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
