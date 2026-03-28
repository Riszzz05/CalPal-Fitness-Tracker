/**
 * CalPal - BMR & TDEE Calculation Utilities
 * Uses the Mifflin-St Jeor Equation (SRS REQ-1.2, REQ-1.3)
 */

// Activity level multipliers for TDEE calculation
const ACTIVITY_MULTIPLIERS = {
    sedentary: 1.2,       // Little or no exercise
    light: 1.375,         // Light exercise 1-3 days/week
    moderate: 1.55,       // Moderate exercise 3-5 days/week
    active: 1.725,        // Hard exercise 6-7 days/week
    very_active: 1.9,     // Very hard exercise, physical job
};

/**
 * Calculate Basal Metabolic Rate using Mifflin-St Jeor Equation
 * Men:   10 * weight(kg) + 6.25 * height(cm) - 5 * age + 5
 * Women: 10 * weight(kg) + 6.25 * height(cm) - 5 * age - 161
 */
function calculateBMR(weightKg, heightCm, age, gender) {
    const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
    return gender === 'male' ? base + 5 : base - 161;
}

/**
 * Calculate Total Daily Energy Expenditure
 * TDEE = BMR * Activity Level Multiplier
 */
function calculateTDEE(bmr, activityLevel) {
    const multiplier = ACTIVITY_MULTIPLIERS[activityLevel];
    if (!multiplier) {
        throw new Error(`Invalid activity level: ${activityLevel}`);
    }
    return Math.round(bmr * multiplier);
}

module.exports = {
    calculateBMR,
    calculateTDEE,
    ACTIVITY_MULTIPLIERS,
};
