const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticate } = require('../middleware/auth');

const prisma = new PrismaClient();

// Helper: get today's date as a Date object anchored to local calendar day
function getLocalToday() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return new Date(`${yyyy}-${mm}-${dd}T00:00:00.000Z`);
}

// POST /api/hydration/log — log water intake (REQ-3.2)
router.post('/log', authenticate, async (req, res, next) => {
    try {
        const { volumeMl } = req.body;

        // REQ-3.4: validate
        if (!volumeMl || volumeMl <= 0 || volumeMl > 5000) {
            return res.status(400).json({ error: 'Volume must be between 1 and 5000 ml.' });
        }

        const today = getLocalToday();

        const entry = await prisma.waterLog.create({
            data: {
                userId: req.userId,
                volumeMl,
                logDate: today,
            },
        });

        res.status(201).json({ entry });
    } catch (err) {
        next(err);
    }
});

// GET /api/hydration/today — get today's water logs + total
router.get('/today', authenticate, async (req, res, next) => {
    try {
        const today = getLocalToday();

        const entries = await prisma.waterLog.findMany({
            where: { userId: req.userId, logDate: today },
            orderBy: { loggedAt: 'desc' },
        });

        const totalMl = entries.reduce((sum, e) => sum + e.volumeMl, 0);

        res.json({ entries, totalMl, goalMl: 3000 });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/hydration/log/:id — remove a water entry
router.delete('/log/:id', authenticate, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const entry = await prisma.waterLog.findUnique({ where: { id } });

        if (!entry || entry.userId !== req.userId) {
            return res.status(404).json({ error: 'Entry not found.' });
        }

        await prisma.waterLog.delete({ where: { id } });
        res.json({ message: 'Entry deleted.' });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
