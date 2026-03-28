const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticate } = require('../middleware/auth');
const { calculateBMR, calculateTDEE, ACTIVITY_MULTIPLIERS } = require('../utils/calculations');

const prisma = new PrismaClient();

// POST /api/metrics/setup — initial profile setup
router.post('/setup', authenticate, async (req, res, next) => {
    try {
        const { age, gender, heightCm, weightKg, activityLevel } = req.body;

        // Validate inputs (REQ-1.5)
        if (!age || !gender || !heightCm || !weightKg || !activityLevel) {
            return res.status(400).json({ error: 'All fields are required: age, gender, heightCm, weightKg, activityLevel.' });
        }

        if (age < 10 || age > 120) {
            return res.status(400).json({ error: 'Age must be between 10 and 120.' });
        }
        if (heightCm < 50 || heightCm > 300) {
            return res.status(400).json({ error: 'Height must be between 50 and 300 cm.' });
        }
        if (weightKg < 20 || weightKg > 500) {
            return res.status(400).json({ error: 'Weight must be between 20 and 500 kg.' });
        }
        if (!['male', 'female'].includes(gender)) {
            return res.status(400).json({ error: 'Gender must be "male" or "female".' });
        }
        if (!ACTIVITY_MULTIPLIERS[activityLevel]) {
            return res.status(400).json({ error: `Activity level must be one of: ${Object.keys(ACTIVITY_MULTIPLIERS).join(', ')}` });
        }

        const bmr = calculateBMR(weightKg, heightCm, age, gender);
        const tdee = calculateTDEE(bmr, activityLevel);

        const user = await prisma.user.update({
            where: { id: req.userId },
            data: { age, gender, heightCm, weightKg, activityLevel, bmr, tdee, isSetupComplete: true },
        });

        res.json({
            user: {
                id: user.id, name: user.name, age: user.age, gender: user.gender,
                heightCm: user.heightCm, weightKg: user.weightKg,
                activityLevel: user.activityLevel, bmr: user.bmr, tdee: user.tdee,
                isSetupComplete: user.isSetupComplete,
            },
        });
    } catch (err) {
        next(err);
    }
});

// GET /api/metrics — get current profile & metrics
router.get('/', authenticate, async (req, res, next) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: {
                id: true, name: true, age: true, gender: true,
                heightCm: true, weightKg: true, activityLevel: true,
                bmr: true, tdee: true, isSetupComplete: true,
            },
        });

        if (!user) return res.status(404).json({ error: 'User not found.' });
        res.json({ user });
    } catch (err) {
        next(err);
    }
});

// POST /api/metrics/weigh-in — weekly weigh-in (REQ-1.4)
router.post('/weigh-in', authenticate, async (req, res, next) => {
    try {
        const { weightKg } = req.body;

        if (!weightKg || weightKg < 20 || weightKg > 500) {
            return res.status(400).json({ error: 'Weight must be between 20 and 500 kg.' });
        }

        const currentUser = await prisma.user.findUnique({ where: { id: req.userId } });
        if (!currentUser || !currentUser.isSetupComplete) {
            return res.status(400).json({ error: 'Please complete initial setup first.' });
        }

        const bmr = calculateBMR(weightKg, currentUser.heightCm, currentUser.age, currentUser.gender);
        const tdee = calculateTDEE(bmr, currentUser.activityLevel);

        // Update user weight and recalculated values
        const user = await prisma.user.update({
            where: { id: req.userId },
            data: { weightKg, bmr, tdee },
        });

        // Log the weigh-in
        await prisma.weighIn.create({
            data: { userId: req.userId, weightKg },
        });

        res.json({
            user: {
                weightKg: user.weightKg, bmr: user.bmr, tdee: user.tdee,
            },
            message: 'Weight updated and TDEE recalculated successfully.',
        });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
