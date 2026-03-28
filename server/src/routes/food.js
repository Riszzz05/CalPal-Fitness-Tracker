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

// GET /api/food/search?q= — search food items (REQ-2.1)
router.get('/search', authenticate, async (req, res, next) => {
    try {
        const { q } = req.query;
        if (!q || q.trim().length < 2) {
            return res.status(400).json({ error: 'Search query must be at least 2 characters.' });
        }

        const foods = await prisma.foodItem.findMany({
            where: {
                name: { contains: q.trim(), mode: 'insensitive' },
            },
            take: 20,
            orderBy: { name: 'asc' },
        });

        res.json({ foods });
    } catch (err) {
        next(err);
    }
});

// POST /api/food/log — log a food entry (REQ-2.2)
router.post('/log', authenticate, async (req, res, next) => {
    try {
        const { foodItemId, quantityGrams } = req.body;

        if (!foodItemId || !quantityGrams) {
            return res.status(400).json({ error: 'foodItemId and quantityGrams are required.' });
        }
        if (quantityGrams <= 0 || quantityGrams > 5000) {
            return res.status(400).json({ error: 'Quantity must be between 1 and 5000 grams.' });
        }

        const foodItem = await prisma.foodItem.findUnique({ where: { id: foodItemId } });
        if (!foodItem) {
            return res.status(404).json({ error: 'Food item not found.' });
        }

        const calories = Math.round((foodItem.calories / 100) * quantityGrams);
        const today = getLocalToday();

        const entry = await prisma.dietLog.create({
            data: {
                userId: req.userId,
                foodItemId,
                quantityGrams,
                calories,
                logDate: today,
            },
            include: { foodItem: true },
        });

        res.status(201).json({ entry });
    } catch (err) {
        next(err);
    }
});

// GET /api/food/today — get today's food entries + totals
router.get('/today', authenticate, async (req, res, next) => {
    try {
        const today = getLocalToday();

        const entries = await prisma.dietLog.findMany({
            where: { userId: req.userId, logDate: today },
            include: { foodItem: true },
            orderBy: { loggedAt: 'desc' },
        });

        const totals = entries.reduce(
            (acc, entry) => {
                acc.calories += entry.calories;
                acc.protein += (entry.foodItem.protein || 0) * (entry.quantityGrams / 100);
                acc.carbs += (entry.foodItem.carbs || 0) * (entry.quantityGrams / 100);
                acc.fats += (entry.foodItem.fats || 0) * (entry.quantityGrams / 100);
                return acc;
            },
            { calories: 0, protein: 0, carbs: 0, fats: 0 }
        );

        // Round totals
        Object.keys(totals).forEach((k) => (totals[k] = Math.round(totals[k])));

        res.json({ entries, totals });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/food/log/:id — remove a logged entry
router.delete('/log/:id', authenticate, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const entry = await prisma.dietLog.findUnique({ where: { id } });

        if (!entry || entry.userId !== req.userId) {
            return res.status(404).json({ error: 'Entry not found.' });
        }

        await prisma.dietLog.delete({ where: { id } });
        res.json({ message: 'Entry deleted.' });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
