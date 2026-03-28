const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const foodItems = [
    // === INDIAN FOODS (IFCT 2017) ===
    // Cereals & Grains
    { name: 'Bajra (Pearl Millet)', category: 'Cereals', calories: 363, protein: 11.6, carbs: 67.5, fats: 5.0, fiberG: 1.2, source: 'IFCT' },
    { name: 'Jowar (Sorghum)', category: 'Cereals', calories: 349, protein: 10.4, carbs: 72.6, fats: 1.9, fiberG: 1.6, source: 'IFCT' },
    { name: 'Maize (Corn) Dry', category: 'Cereals', calories: 342, protein: 11.1, carbs: 66.2, fats: 3.6, fiberG: 2.7, source: 'IFCT' },
    { name: 'Ragi (Finger Millet)', category: 'Cereals', calories: 328, protein: 7.3, carbs: 72.0, fats: 1.3, fiberG: 3.6, source: 'IFCT' },
    { name: 'Rice, Raw, Milled', category: 'Cereals', calories: 345, protein: 6.8, carbs: 78.2, fats: 0.5, fiberG: 0.2, source: 'IFCT' },
    { name: 'Rice, Cooked (Steamed)', category: 'Cereals', calories: 130, protein: 2.7, carbs: 28.2, fats: 0.3, fiberG: 0.4, source: 'IFCT' },
    { name: 'Wheat Flour (Atta)', category: 'Cereals', calories: 341, protein: 12.1, carbs: 71.2, fats: 1.7, fiberG: 1.9, source: 'IFCT' },
    { name: 'Wheat, Whole', category: 'Cereals', calories: 346, protein: 11.8, carbs: 71.2, fats: 1.5, fiberG: 1.2, source: 'IFCT' },
    { name: 'Semolina (Suji, Rava)', category: 'Cereals', calories: 348, protein: 10.4, carbs: 74.8, fats: 0.8, fiberG: 0.2, source: 'IFCT' },
    { name: 'Poha (Flattened Rice)', category: 'Cereals', calories: 346, protein: 6.6, carbs: 77.3, fats: 1.2, fiberG: 0.7, source: 'IFCT' },
    { name: 'Oats', category: 'Cereals', calories: 374, protein: 13.6, carbs: 67.7, fats: 6.3, fiberG: 1.2, source: 'IFCT' },

    // Pulses & Legumes
    { name: 'Bengal Gram Dal (Chana Dal)', category: 'Pulses', calories: 372, protein: 20.8, carbs: 59.8, fats: 5.3, fiberG: 1.2, source: 'IFCT' },
    { name: 'Black Gram Dal (Urad Dal)', category: 'Pulses', calories: 347, protein: 24.0, carbs: 59.6, fats: 1.4, fiberG: 0.9, source: 'IFCT' },
    { name: 'Green Gram Dal (Moong Dal)', category: 'Pulses', calories: 348, protein: 24.5, carbs: 59.9, fats: 1.2, fiberG: 0.8, source: 'IFCT' },
    { name: 'Green Gram, Whole (Moong)', category: 'Pulses', calories: 334, protein: 24.0, carbs: 56.7, fats: 1.3, fiberG: 4.1, source: 'IFCT' },
    { name: 'Lentil (Masoor Dal)', category: 'Pulses', calories: 343, protein: 25.1, carbs: 59.0, fats: 0.7, fiberG: 0.7, source: 'IFCT' },
    { name: 'Pigeon Pea (Arhar/Toor Dal)', category: 'Pulses', calories: 335, protein: 22.3, carbs: 57.6, fats: 1.7, fiberG: 1.5, source: 'IFCT' },
    { name: 'Rajma (Kidney Beans)', category: 'Pulses', calories: 346, protein: 22.9, carbs: 60.6, fats: 1.3, fiberG: 4.8, source: 'IFCT' },
    { name: 'Soybean', category: 'Pulses', calories: 432, protein: 43.2, carbs: 20.9, fats: 19.5, fiberG: 3.7, source: 'IFCT' },
    { name: 'Chickpea (Kabuli Chana)', category: 'Pulses', calories: 360, protein: 17.1, carbs: 60.9, fats: 5.3, fiberG: 3.9, source: 'IFCT' },
    { name: 'Black Eyed Peas (Lobia)', category: 'Pulses', calories: 323, protein: 22.8, carbs: 54.1, fats: 1.4, fiberG: 3.8, source: 'IFCT' },

    // Vegetables
    { name: 'Potato', category: 'Vegetables', calories: 97, protein: 1.6, carbs: 22.6, fats: 0.1, fiberG: 0.4, source: 'IFCT' },
    { name: 'Onion', category: 'Vegetables', calories: 50, protein: 1.2, carbs: 11.1, fats: 0.1, fiberG: 0.6, source: 'IFCT' },
    { name: 'Tomato', category: 'Vegetables', calories: 20, protein: 0.9, carbs: 3.6, fats: 0.2, fiberG: 0.8, source: 'IFCT' },
    { name: 'Brinjal (Eggplant)', category: 'Vegetables', calories: 24, protein: 1.4, carbs: 4.0, fats: 0.3, fiberG: 1.3, source: 'IFCT' },
    { name: 'Bottle Gourd (Lauki)', category: 'Vegetables', calories: 12, protein: 0.2, carbs: 2.5, fats: 0.1, fiberG: 0.6, source: 'IFCT' },
    { name: 'Bitter Gourd (Karela)', category: 'Vegetables', calories: 25, protein: 1.6, carbs: 4.2, fats: 0.2, fiberG: 0.8, source: 'IFCT' },
    { name: 'Cauliflower', category: 'Vegetables', calories: 30, protein: 2.6, carbs: 4.0, fats: 0.4, fiberG: 1.2, source: 'IFCT' },
    { name: 'Cabbage', category: 'Vegetables', calories: 27, protein: 1.8, carbs: 4.6, fats: 0.1, fiberG: 1.0, source: 'IFCT' },
    { name: 'Spinach (Palak)', category: 'Vegetables', calories: 26, protein: 2.0, carbs: 2.9, fats: 0.7, fiberG: 0.6, source: 'IFCT' },
    { name: 'Methi (Fenugreek Leaves)', category: 'Vegetables', calories: 49, protein: 4.4, carbs: 6.0, fats: 0.9, fiberG: 1.1, source: 'IFCT' },
    { name: 'Okra (Bhindi)', category: 'Vegetables', calories: 35, protein: 1.9, carbs: 6.4, fats: 0.2, fiberG: 1.2, source: 'IFCT' },
    { name: 'Carrot', category: 'Vegetables', calories: 48, protein: 0.9, carbs: 10.6, fats: 0.2, fiberG: 1.2, source: 'IFCT' },
    { name: 'Beetroot', category: 'Vegetables', calories: 43, protein: 1.7, carbs: 8.8, fats: 0.1, fiberG: 0.9, source: 'IFCT' },
    { name: 'Sweet Potato', category: 'Vegetables', calories: 120, protein: 1.2, carbs: 28.2, fats: 0.3, fiberG: 0.8, source: 'IFCT' },
    { name: 'Peas, Green', category: 'Vegetables', calories: 93, protein: 7.2, carbs: 15.9, fats: 0.1, fiberG: 4.0, source: 'IFCT' },
    { name: 'Capsicum (Green Pepper)', category: 'Vegetables', calories: 24, protein: 1.3, carbs: 4.3, fats: 0.3, fiberG: 1.4, source: 'IFCT' },
    { name: 'Cucumber', category: 'Vegetables', calories: 13, protein: 0.4, carbs: 2.5, fats: 0.1, fiberG: 0.4, source: 'IFCT' },
    { name: 'Mushroom', category: 'Vegetables', calories: 18, protein: 3.1, carbs: 0.5, fats: 0.4, fiberG: 0.6, source: 'IFCT' },
    { name: 'Drumstick (Moringa)', category: 'Vegetables', calories: 26, protein: 2.5, carbs: 3.7, fats: 0.1, fiberG: 0.9, source: 'IFCT' },

    // Fruits
    { name: 'Banana', category: 'Fruits', calories: 116, protein: 1.2, carbs: 27.2, fats: 0.3, fiberG: 0.4, source: 'IFCT' },
    { name: 'Mango (Ripe)', category: 'Fruits', calories: 74, protein: 0.6, carbs: 16.9, fats: 0.4, fiberG: 0.7, source: 'IFCT' },
    { name: 'Apple', category: 'Fruits', calories: 59, protein: 0.2, carbs: 13.7, fats: 0.5, fiberG: 1.0, source: 'IFCT' },
    { name: 'Papaya', category: 'Fruits', calories: 32, protein: 0.6, carbs: 7.2, fats: 0.1, fiberG: 0.8, source: 'IFCT' },
    { name: 'Guava', category: 'Fruits', calories: 51, protein: 0.9, carbs: 11.2, fats: 0.3, fiberG: 5.4, source: 'IFCT' },
    { name: 'Watermelon', category: 'Fruits', calories: 26, protein: 0.2, carbs: 5.7, fats: 0.2, fiberG: 0.1, source: 'IFCT' },
    { name: 'Orange', category: 'Fruits', calories: 48, protein: 0.7, carbs: 10.9, fats: 0.2, fiberG: 0.3, source: 'IFCT' },
    { name: 'Pomegranate', category: 'Fruits', calories: 65, protein: 1.6, carbs: 14.5, fats: 0.1, fiberG: 5.1, source: 'IFCT' },
    { name: 'Grapes', category: 'Fruits', calories: 71, protein: 0.5, carbs: 16.5, fats: 0.3, fiberG: 2.9, source: 'IFCT' },
    { name: 'Chikoo (Sapota)', category: 'Fruits', calories: 98, protein: 0.7, carbs: 21.4, fats: 1.1, fiberG: 2.6, source: 'IFCT' },
    { name: 'Pineapple', category: 'Fruits', calories: 46, protein: 0.4, carbs: 9.8, fats: 0.1, fiberG: 0.5, source: 'IFCT' },
    { name: 'Custard Apple (Sitaphal)', category: 'Fruits', calories: 104, protein: 1.6, carbs: 23.5, fats: 0.3, fiberG: 3.1, source: 'IFCT' },
    { name: 'Lychee', category: 'Fruits', calories: 61, protein: 0.8, carbs: 13.6, fats: 0.2, fiberG: 0.5, source: 'IFCT' },
    { name: 'Jackfruit', category: 'Fruits', calories: 88, protein: 1.9, carbs: 19.8, fats: 0.1, fiberG: 0.8, source: 'IFCT' },

    // Dairy
    { name: 'Milk, Whole (Buffalo)', category: 'Dairy', calories: 117, protein: 4.3, carbs: 5.2, fats: 8.8, fiberG: 0, source: 'IFCT' },
    { name: 'Milk, Whole (Cow)', category: 'Dairy', calories: 67, protein: 3.2, carbs: 4.4, fats: 4.1, fiberG: 0, source: 'IFCT' },
    { name: 'Milk, Toned', category: 'Dairy', calories: 54, protein: 3.0, carbs: 4.6, fats: 2.0, fiberG: 0, source: 'IFCT' },
    { name: 'Curd (Dahi/Yogurt)', category: 'Dairy', calories: 60, protein: 3.1, carbs: 3.0, fats: 4.0, fiberG: 0, source: 'IFCT' },
    { name: 'Paneer', category: 'Dairy', calories: 265, protein: 18.3, carbs: 1.2, fats: 20.8, fiberG: 0, source: 'IFCT' },
    { name: 'Buttermilk (Chaas)', category: 'Dairy', calories: 15, protein: 0.7, carbs: 1.1, fats: 1.0, fiberG: 0, source: 'IFCT' },
    { name: 'Ghee (Clarified Butter)', category: 'Dairy', calories: 900, protein: 0, carbs: 0, fats: 99.5, fiberG: 0, source: 'IFCT' },
    { name: 'Khoya (Mawa)', category: 'Dairy', calories: 421, protein: 15.6, carbs: 18.0, fats: 31.2, fiberG: 0, source: 'IFCT' },

    // Nuts & Seeds
    { name: 'Almond', category: 'Nuts & Seeds', calories: 655, protein: 20.8, carbs: 10.5, fats: 58.9, fiberG: 1.7, source: 'IFCT' },
    { name: 'Cashew Nut', category: 'Nuts & Seeds', calories: 596, protein: 21.2, carbs: 22.3, fats: 46.9, fiberG: 1.3, source: 'IFCT' },
    { name: 'Peanut (Groundnut)', category: 'Nuts & Seeds', calories: 567, protein: 25.3, carbs: 26.1, fats: 40.1, fiberG: 3.1, source: 'IFCT' },
    { name: 'Walnut', category: 'Nuts & Seeds', calories: 687, protein: 15.6, carbs: 11.1, fats: 64.5, fiberG: 1.1, source: 'IFCT' },
    { name: 'Coconut, Fresh', category: 'Nuts & Seeds', calories: 444, protein: 4.5, carbs: 13.0, fats: 41.6, fiberG: 6.0, source: 'IFCT' },
    { name: 'Coconut, Dry', category: 'Nuts & Seeds', calories: 662, protein: 6.6, carbs: 18.4, fats: 62.3, fiberG: 6.0, source: 'IFCT' },
    { name: 'Sesame Seeds (Til)', category: 'Nuts & Seeds', calories: 563, protein: 18.3, carbs: 25.0, fats: 43.3, fiberG: 2.9, source: 'IFCT' },
    { name: 'Flax Seeds (Alsi)', category: 'Nuts & Seeds', calories: 530, protein: 20.3, carbs: 28.9, fats: 37.1, fiberG: 5.0, source: 'IFCT' },
    { name: 'Sunflower Seeds', category: 'Nuts & Seeds', calories: 584, protein: 20.8, carbs: 20.0, fats: 51.5, fiberG: 8.6, source: 'IFCT' },

    // Spices & Condiments
    { name: 'Turmeric Powder', category: 'Spices', calories: 349, protein: 6.3, carbs: 69.4, fats: 5.1, fiberG: 2.6, source: 'IFCT' },
    { name: 'Red Chilli Powder', category: 'Spices', calories: 246, protein: 15.9, carbs: 31.6, fats: 6.2, fiberG: 6.8, source: 'IFCT' },
    { name: 'Cumin Seeds (Jeera)', category: 'Spices', calories: 375, protein: 17.8, carbs: 44.2, fats: 22.3, fiberG: 10.5, source: 'IFCT' },
    { name: 'Mustard Seeds', category: 'Spices', calories: 508, protein: 24.9, carbs: 23.8, fats: 39.7, fiberG: 6.0, source: 'IFCT' },
    { name: 'Black Pepper', category: 'Spices', calories: 304, protein: 11.5, carbs: 49.2, fats: 6.8, fiberG: 14.9, source: 'IFCT' },
    { name: 'Coriander Seeds', category: 'Spices', calories: 298, protein: 14.1, carbs: 21.6, fats: 16.1, fiberG: 11.2, source: 'IFCT' },
    { name: 'Ginger, Fresh', category: 'Spices', calories: 67, protein: 1.8, carbs: 12.3, fats: 0.9, fiberG: 1.1, source: 'IFCT' },
    { name: 'Garlic', category: 'Spices', calories: 145, protein: 6.3, carbs: 29.8, fats: 0.1, fiberG: 0.8, source: 'IFCT' },

    // Indian Prepared Foods
    { name: 'Roti / Chapati (Wheat)', category: 'Prepared - Indian', calories: 240, protein: 6.7, carbs: 49.0, fats: 1.0, fiberG: 1.9, source: 'IFCT' },
    { name: 'Naan (Plain)', category: 'Prepared - Indian', calories: 310, protein: 9.0, carbs: 50.0, fats: 7.0, fiberG: 2.0, source: 'IFCT' },
    { name: 'Paratha (Plain)', category: 'Prepared - Indian', calories: 326, protein: 7.3, carbs: 44.4, fats: 13.0, fiberG: 1.5, source: 'IFCT' },
    { name: 'Dosa (Plain)', category: 'Prepared - Indian', calories: 168, protein: 3.9, carbs: 27.0, fats: 5.2, fiberG: 0.5, source: 'IFCT' },
    { name: 'Masala Dosa', category: 'Prepared - Indian', calories: 250, protein: 5.0, carbs: 30.0, fats: 12.0, fiberG: 1.5, source: 'IFCT' },
    { name: 'Idli (Steamed)', category: 'Prepared - Indian', calories: 78, protein: 2.0, carbs: 15.0, fats: 0.5, fiberG: 0.3, source: 'IFCT' },
    { name: 'Vada (Medu Vada)', category: 'Prepared - Indian', calories: 290, protein: 8.5, carbs: 25.0, fats: 17.0, fiberG: 1.8, source: 'IFCT' },
    { name: 'Upma', category: 'Prepared - Indian', calories: 196, protein: 4.0, carbs: 28.0, fats: 7.0, fiberG: 0.5, source: 'IFCT' },
    { name: 'Poha (Prepared)', category: 'Prepared - Indian', calories: 180, protein: 3.5, carbs: 32.0, fats: 4.5, fiberG: 0.8, source: 'IFCT' },
    { name: 'Samosa (Veg)', category: 'Prepared - Indian', calories: 308, protein: 4.5, carbs: 32.0, fats: 18.0, fiberG: 2.0, source: 'IFCT' },
    { name: 'Pakora / Bhaji', category: 'Prepared - Indian', calories: 280, protein: 5.0, carbs: 25.0, fats: 18.0, fiberG: 1.5, source: 'IFCT' },
    { name: 'Pav Bhaji', category: 'Prepared - Indian', calories: 290, protein: 7.0, carbs: 38.0, fats: 12.0, fiberG: 3.0, source: 'IFCT' },
    { name: 'Chole (Chana Masala)', category: 'Prepared - Indian', calories: 180, protein: 9.0, carbs: 28.0, fats: 4.0, fiberG: 5.0, source: 'IFCT' },
    { name: 'Rajma Curry', category: 'Prepared - Indian', calories: 170, protein: 8.0, carbs: 26.0, fats: 4.0, fiberG: 5.0, source: 'IFCT' },
    { name: 'Dal Tadka', category: 'Prepared - Indian', calories: 130, protein: 7.0, carbs: 17.0, fats: 4.0, fiberG: 2.0, source: 'IFCT' },
    { name: 'Palak Paneer', category: 'Prepared - Indian', calories: 178, protein: 8.0, carbs: 5.0, fats: 14.0, fiberG: 1.5, source: 'IFCT' },
    { name: 'Biryani (Veg)', category: 'Prepared - Indian', calories: 210, protein: 5.0, carbs: 32.0, fats: 7.0, fiberG: 1.5, source: 'IFCT' },
    { name: 'Biryani (Chicken)', category: 'Prepared - Indian', calories: 250, protein: 12.0, carbs: 30.0, fats: 10.0, fiberG: 1.0, source: 'IFCT' },
    { name: 'Paneer Butter Masala', category: 'Prepared - Indian', calories: 240, protein: 10.0, carbs: 8.0, fats: 19.0, fiberG: 1.0, source: 'IFCT' },
    { name: 'Butter Chicken', category: 'Prepared - Indian', calories: 235, protein: 15.0, carbs: 6.0, fats: 17.0, fiberG: 0.5, source: 'IFCT' },
    { name: 'Tandoori Chicken', category: 'Prepared - Indian', calories: 195, protein: 25.0, carbs: 3.0, fats: 9.0, fiberG: 0.3, source: 'IFCT' },
    { name: 'Fish Curry', category: 'Prepared - Indian', calories: 150, protein: 16.0, carbs: 5.0, fats: 8.0, fiberG: 0.5, source: 'IFCT' },
    { name: 'Egg Curry', category: 'Prepared - Indian', calories: 175, protein: 10.0, carbs: 6.0, fats: 12.0, fiberG: 1.0, source: 'IFCT' },
    { name: 'Aloo Gobi', category: 'Prepared - Indian', calories: 120, protein: 3.0, carbs: 15.0, fats: 5.5, fiberG: 2.5, source: 'IFCT' },
    { name: 'Bhindi Masala', category: 'Prepared - Indian', calories: 95, protein: 2.5, carbs: 8.0, fats: 6.5, fiberG: 2.0, source: 'IFCT' },
    { name: 'Raita (Cucumber)', category: 'Prepared - Indian', calories: 55, protein: 2.5, carbs: 4.0, fats: 3.5, fiberG: 0.3, source: 'IFCT' },
    { name: 'Pickle (Mango)', category: 'Prepared - Indian', calories: 195, protein: 1.0, carbs: 6.0, fats: 19.0, fiberG: 1.0, source: 'IFCT' },
    { name: 'Papad (Roasted)', category: 'Prepared - Indian', calories: 307, protein: 22.0, carbs: 46.0, fats: 2.0, fiberG: 3.0, source: 'IFCT' },

    // Indian Sweets & Beverages
    { name: 'Gulab Jamun', category: 'Sweets - Indian', calories: 387, protein: 5.0, carbs: 54.0, fats: 17.0, fiberG: 0.2, source: 'IFCT' },
    { name: 'Jalebi', category: 'Sweets - Indian', calories: 400, protein: 2.0, carbs: 60.0, fats: 17.0, fiberG: 0.1, source: 'IFCT' },
    { name: 'Rasgulla', category: 'Sweets - Indian', calories: 186, protein: 5.0, carbs: 35.0, fats: 3.0, fiberG: 0, source: 'IFCT' },
    { name: 'Ladoo (Besan)', category: 'Sweets - Indian', calories: 420, protein: 8.0, carbs: 45.0, fats: 24.0, fiberG: 1.0, source: 'IFCT' },
    { name: 'Barfi (Kaju)', category: 'Sweets - Indian', calories: 450, protein: 10.0, carbs: 50.0, fats: 23.0, fiberG: 0.5, source: 'IFCT' },
    { name: 'Kheer (Rice Pudding)', category: 'Sweets - Indian', calories: 155, protein: 4.0, carbs: 22.0, fats: 6.0, fiberG: 0.1, source: 'IFCT' },
    { name: 'Halwa (Sooji)', category: 'Sweets - Indian', calories: 350, protein: 4.0, carbs: 42.0, fats: 18.0, fiberG: 0.5, source: 'IFCT' },
    { name: 'Masala Chai (Milk Tea)', category: 'Beverages - Indian', calories: 105, protein: 2.5, carbs: 14.0, fats: 4.0, fiberG: 0, source: 'IFCT' },
    { name: 'Lassi (Sweet)', category: 'Beverages - Indian', calories: 120, protein: 3.0, carbs: 18.0, fats: 4.0, fiberG: 0, source: 'IFCT' },

    // Non-veg (Indian context)
    { name: 'Chicken Breast (Raw)', category: 'Meat & Poultry', calories: 110, protein: 23.0, carbs: 0, fats: 1.2, fiberG: 0, source: 'IFCT' },
    { name: 'Chicken Thigh (Raw)', category: 'Meat & Poultry', calories: 119, protein: 19.0, carbs: 0, fats: 4.3, fiberG: 0, source: 'IFCT' },
    { name: 'Mutton/Goat (Raw)', category: 'Meat & Poultry', calories: 118, protein: 21.4, carbs: 0, fats: 3.6, fiberG: 0, source: 'IFCT' },
    { name: 'Egg (Whole, Boiled)', category: 'Eggs', calories: 155, protein: 12.6, carbs: 1.1, fats: 10.6, fiberG: 0, source: 'IFCT' },
    { name: 'Egg White (Boiled)', category: 'Eggs', calories: 52, protein: 10.9, carbs: 0.7, fats: 0.2, fiberG: 0, source: 'IFCT' },
    { name: 'Fish (Rohu, Raw)', category: 'Seafood', calories: 97, protein: 16.6, carbs: 0, fats: 3.4, fiberG: 0, source: 'IFCT' },
    { name: 'Prawns (Raw)', category: 'Seafood', calories: 89, protein: 19.3, carbs: 0, fats: 1.0, fiberG: 0, source: 'IFCT' },

    // Oils & Fats
    { name: 'Mustard Oil', category: 'Oils & Fats', calories: 884, protein: 0, carbs: 0, fats: 100, fiberG: 0, source: 'IFCT' },
    { name: 'Coconut Oil', category: 'Oils & Fats', calories: 892, protein: 0, carbs: 0, fats: 99.1, fiberG: 0, source: 'IFCT' },
    { name: 'Sunflower Oil', category: 'Oils & Fats', calories: 884, protein: 0, carbs: 0, fats: 100, fiberG: 0, source: 'IFCT' },
    { name: 'Groundnut Oil', category: 'Oils & Fats', calories: 884, protein: 0, carbs: 0, fats: 100, fiberG: 0, source: 'IFCT' },
    { name: 'Butter', category: 'Oils & Fats', calories: 729, protein: 0.9, carbs: 0.1, fats: 81.0, fiberG: 0, source: 'IFCT' },
    { name: 'Olive Oil', category: 'Oils & Fats', calories: 884, protein: 0, carbs: 0, fats: 100, fiberG: 0, source: 'IFCT' },

    // Sugar & Sweeteners
    { name: 'Sugar (White)', category: 'Sweeteners', calories: 398, protein: 0, carbs: 99.4, fats: 0, fiberG: 0, source: 'IFCT' },
    { name: 'Jaggery (Gur)', category: 'Sweeteners', calories: 383, protein: 0.4, carbs: 95.0, fats: 0.1, fiberG: 0, source: 'IFCT' },
    { name: 'Honey', category: 'Sweeteners', calories: 319, protein: 0.3, carbs: 79.5, fats: 0, fiberG: 0, source: 'IFCT' },

    // === GENERAL / INTERNATIONAL FOODS (USDA) ===
    // Proteins
    { name: 'Chicken Breast, Grilled', category: 'Meat & Poultry', calories: 165, protein: 31.0, carbs: 0, fats: 3.6, fiberG: 0, source: 'USDA' },
    { name: 'Turkey Breast, Roasted', category: 'Meat & Poultry', calories: 135, protein: 30.0, carbs: 0, fats: 1.0, fiberG: 0, source: 'USDA' },
    { name: 'Beef, Ground (85% lean)', category: 'Meat & Poultry', calories: 215, protein: 26.0, carbs: 0, fats: 13.0, fiberG: 0, source: 'USDA' },
    { name: 'Pork Chop, Grilled', category: 'Meat & Poultry', calories: 231, protein: 25.7, carbs: 0, fats: 14.0, fiberG: 0, source: 'USDA' },
    { name: 'Salmon, Baked', category: 'Seafood', calories: 208, protein: 20.0, carbs: 0, fats: 13.0, fiberG: 0, source: 'USDA' },
    { name: 'Tuna, Canned in Water', category: 'Seafood', calories: 116, protein: 25.5, carbs: 0, fats: 0.8, fiberG: 0, source: 'USDA' },
    { name: 'Shrimp, Cooked', category: 'Seafood', calories: 99, protein: 24.0, carbs: 0, fats: 0.3, fiberG: 0, source: 'USDA' },
    { name: 'Tofu, Firm', category: 'Plant Protein', calories: 76, protein: 8.0, carbs: 1.9, fats: 4.8, fiberG: 0.3, source: 'USDA' },
    { name: 'Tempeh', category: 'Plant Protein', calories: 192, protein: 20.3, carbs: 7.6, fats: 10.8, fiberG: 0, source: 'USDA' },

    // Grains & Starches
    { name: 'Pasta, Cooked', category: 'Grains', calories: 158, protein: 5.8, carbs: 30.9, fats: 0.9, fiberG: 1.8, source: 'USDA' },
    { name: 'Bread, Whole Wheat', category: 'Grains', calories: 247, protein: 13.0, carbs: 41.0, fats: 3.4, fiberG: 7.0, source: 'USDA' },
    { name: 'Bread, White', category: 'Grains', calories: 265, protein: 9.0, carbs: 49.0, fats: 3.2, fiberG: 2.7, source: 'USDA' },
    { name: 'Quinoa, Cooked', category: 'Grains', calories: 120, protein: 4.4, carbs: 21.3, fats: 1.9, fiberG: 2.8, source: 'USDA' },
    { name: 'Brown Rice, Cooked', category: 'Grains', calories: 123, protein: 2.7, carbs: 25.6, fats: 1.0, fiberG: 1.6, source: 'USDA' },
    { name: 'Tortilla, Flour', category: 'Grains', calories: 312, protein: 8.0, carbs: 52.0, fats: 8.0, fiberG: 2.0, source: 'USDA' },
    { name: 'Cornflakes', category: 'Cereals', calories: 357, protein: 7.5, carbs: 84.0, fats: 0.4, fiberG: 1.0, source: 'USDA' },
    { name: 'Granola', category: 'Cereals', calories: 471, protein: 10.0, carbs: 64.0, fats: 20.0, fiberG: 5.0, source: 'USDA' },

    // Dairy (International)
    { name: 'Greek Yogurt (Plain)', category: 'Dairy', calories: 59, protein: 10.0, carbs: 3.6, fats: 0.7, fiberG: 0, source: 'USDA' },
    { name: 'Cheddar Cheese', category: 'Dairy', calories: 403, protein: 25.0, carbs: 1.3, fats: 33.0, fiberG: 0, source: 'USDA' },
    { name: 'Mozzarella Cheese', category: 'Dairy', calories: 280, protein: 28.0, carbs: 3.1, fats: 17.0, fiberG: 0, source: 'USDA' },
    { name: 'Cream Cheese', category: 'Dairy', calories: 342, protein: 5.9, carbs: 4.1, fats: 34.0, fiberG: 0, source: 'USDA' },
    { name: 'Whey Protein (Scoop)', category: 'Supplements', calories: 120, protein: 24.0, carbs: 3.0, fats: 1.0, fiberG: 0, source: 'USDA' },

    // Fruits (International)
    { name: 'Avocado', category: 'Fruits', calories: 160, protein: 2.0, carbs: 8.5, fats: 14.7, fiberG: 6.7, source: 'USDA' },
    { name: 'Blueberries', category: 'Fruits', calories: 57, protein: 0.7, carbs: 14.5, fats: 0.3, fiberG: 2.4, source: 'USDA' },
    { name: 'Strawberries', category: 'Fruits', calories: 32, protein: 0.7, carbs: 7.7, fats: 0.3, fiberG: 2.0, source: 'USDA' },
    { name: 'Kiwi', category: 'Fruits', calories: 61, protein: 1.1, carbs: 14.7, fats: 0.5, fiberG: 3.0, source: 'USDA' },
    { name: 'Peach', category: 'Fruits', calories: 39, protein: 0.9, carbs: 9.5, fats: 0.3, fiberG: 1.5, source: 'USDA' },
    { name: 'Pear', category: 'Fruits', calories: 57, protein: 0.4, carbs: 15.2, fats: 0.1, fiberG: 3.1, source: 'USDA' },
    { name: 'Cherry', category: 'Fruits', calories: 63, protein: 1.1, carbs: 16.0, fats: 0.2, fiberG: 2.1, source: 'USDA' },
    { name: 'Dates (Medjool)', category: 'Fruits', calories: 277, protein: 1.8, carbs: 75.0, fats: 0.2, fiberG: 6.7, source: 'USDA' },

    // Vegetables (International)
    { name: 'Broccoli', category: 'Vegetables', calories: 34, protein: 2.8, carbs: 6.6, fats: 0.4, fiberG: 2.6, source: 'USDA' },
    { name: 'Kale', category: 'Vegetables', calories: 49, protein: 4.3, carbs: 8.8, fats: 0.9, fiberG: 3.6, source: 'USDA' },
    { name: 'Asparagus', category: 'Vegetables', calories: 20, protein: 2.2, carbs: 3.9, fats: 0.1, fiberG: 2.1, source: 'USDA' },
    { name: 'Zucchini', category: 'Vegetables', calories: 17, protein: 1.2, carbs: 3.1, fats: 0.3, fiberG: 1.0, source: 'USDA' },
    { name: 'Bell Pepper (Red)', category: 'Vegetables', calories: 31, protein: 1.0, carbs: 6.0, fats: 0.3, fiberG: 2.1, source: 'USDA' },
    { name: 'Corn, Sweet', category: 'Vegetables', calories: 86, protein: 3.3, carbs: 19.0, fats: 1.4, fiberG: 2.7, source: 'USDA' },
    { name: 'Lettuce, Iceberg', category: 'Vegetables', calories: 14, protein: 0.9, carbs: 3.0, fats: 0.1, fiberG: 1.2, source: 'USDA' },
    { name: 'Avocado Oil', category: 'Oils & Fats', calories: 884, protein: 0, carbs: 0, fats: 100, fiberG: 0, source: 'USDA' },

    // Fast Food / Common Items
    { name: 'Pizza, Cheese (1 slice)', category: 'Fast Food', calories: 266, protein: 11.0, carbs: 33.0, fats: 10.0, fiberG: 2.3, source: 'USDA' },
    { name: 'Burger, Single Patty', category: 'Fast Food', calories: 354, protein: 20.0, carbs: 29.0, fats: 17.0, fiberG: 1.3, source: 'USDA' },
    { name: 'French Fries (Medium)', category: 'Fast Food', calories: 365, protein: 4.0, carbs: 48.0, fats: 17.0, fiberG: 4.0, source: 'USDA' },
    { name: 'Hot Dog', category: 'Fast Food', calories: 290, protein: 10.0, carbs: 24.0, fats: 18.0, fiberG: 0.8, source: 'USDA' },
    { name: 'Fried Chicken (1 piece)', category: 'Fast Food', calories: 320, protein: 20.0, carbs: 15.0, fats: 20.0, fiberG: 0.5, source: 'USDA' },
    { name: 'Wrap / Burrito', category: 'Fast Food', calories: 350, protein: 15.0, carbs: 40.0, fats: 14.0, fiberG: 3.0, source: 'USDA' },
    { name: 'Caesar Salad', category: 'Salads', calories: 180, protein: 7.0, carbs: 8.0, fats: 14.0, fiberG: 2.0, source: 'USDA' },
    { name: 'Pasta Alfredo', category: 'Prepared', calories: 290, protein: 10.0, carbs: 30.0, fats: 15.0, fiberG: 1.5, source: 'USDA' },
    { name: 'Sushi Roll (6 pcs)', category: 'Prepared', calories: 250, protein: 9.0, carbs: 38.0, fats: 7.0, fiberG: 1.5, source: 'USDA' },
    { name: 'Stir Fry (Vegetable)', category: 'Prepared', calories: 120, protein: 3.0, carbs: 12.0, fats: 7.0, fiberG: 2.5, source: 'USDA' },

    // Snacks & Beverages
    { name: 'Protein Bar', category: 'Snacks', calories: 250, protein: 20.0, carbs: 25.0, fats: 8.0, fiberG: 3.0, source: 'USDA' },
    { name: 'Dark Chocolate (70%)', category: 'Snacks', calories: 598, protein: 7.8, carbs: 45.9, fats: 42.6, fiberG: 10.9, source: 'USDA' },
    { name: 'Popcorn (Air-popped)', category: 'Snacks', calories: 375, protein: 11.0, carbs: 74.0, fats: 4.3, fiberG: 14.5, source: 'USDA' },
    { name: 'Trail Mix', category: 'Snacks', calories: 462, protein: 14.0, carbs: 44.0, fats: 29.0, fiberG: 4.0, source: 'USDA' },
    { name: 'Chips (Potato)', category: 'Snacks', calories: 536, protein: 7.0, carbs: 53.0, fats: 35.0, fiberG: 4.4, source: 'USDA' },
    { name: 'Biscuit/Cookie', category: 'Snacks', calories: 480, protein: 5.5, carbs: 65.0, fats: 22.0, fiberG: 1.5, source: 'USDA' },
    { name: 'Ice Cream (Vanilla)', category: 'Desserts', calories: 207, protein: 3.5, carbs: 24.0, fats: 11.0, fiberG: 0.7, source: 'USDA' },
    { name: 'Cake (Chocolate)', category: 'Desserts', calories: 371, protein: 5.0, carbs: 50.0, fats: 17.0, fiberG: 2.0, source: 'USDA' },
    { name: 'Orange Juice', category: 'Beverages', calories: 45, protein: 0.7, carbs: 10.4, fats: 0.2, fiberG: 0.2, source: 'USDA' },
    { name: 'Coca-Cola (330ml)', category: 'Beverages', calories: 139, protein: 0, carbs: 35.0, fats: 0, fiberG: 0, source: 'USDA' },
    { name: 'Black Coffee', category: 'Beverages', calories: 2, protein: 0.3, carbs: 0, fats: 0, fiberG: 0, source: 'USDA' },
    { name: 'Cappuccino (Milk)', category: 'Beverages', calories: 120, protein: 8.0, carbs: 10.0, fats: 5.0, fiberG: 0, source: 'USDA' },
    { name: 'Green Tea', category: 'Beverages', calories: 2, protein: 0, carbs: 0.5, fats: 0, fiberG: 0, source: 'USDA' },
    { name: 'Smoothie (Fruit)', category: 'Beverages', calories: 135, protein: 2.0, carbs: 30.0, fats: 1.0, fiberG: 2.0, source: 'USDA' },
    { name: 'Protein Shake', category: 'Beverages', calories: 160, protein: 25.0, carbs: 8.0, fats: 3.0, fiberG: 1.0, source: 'USDA' },

    // Peanut Butter & other essentials
    { name: 'Peanut Butter', category: 'Spreads', calories: 588, protein: 25.0, carbs: 20.0, fats: 50.0, fiberG: 6.0, source: 'USDA' },
    { name: 'Jam / Jelly', category: 'Spreads', calories: 250, protein: 0.3, carbs: 65.0, fats: 0.1, fiberG: 0.6, source: 'USDA' },
    { name: 'Hummus', category: 'Spreads', calories: 166, protein: 7.9, carbs: 14.3, fats: 9.6, fiberG: 6.0, source: 'USDA' },
];

async function main() {
    console.log('🌱 Seeding food database...');
    console.log(`📦 Total items to seed: ${foodItems.length}`);

    // Clear existing food items
    await prisma.foodItem.deleteMany();
    console.log('🧹 Cleared existing food items');

    // Insert all food items
    const result = await prisma.foodItem.createMany({
        data: foodItems,
        skipDuplicates: true,
    });

    console.log(`✅ Seeded ${result.count} food items`);

    // Summary by category
    const categories = {};
    foodItems.forEach(item => {
        categories[item.category] = (categories[item.category] || 0) + 1;
    });

    console.log('\n📊 Breakdown by category:');
    Object.entries(categories)
        .sort((a, b) => b[1] - a[1])
        .forEach(([cat, count]) => {
            console.log(`   ${cat}: ${count} items`);
        });

    const sources = {};
    foodItems.forEach(item => {
        sources[item.source] = (sources[item.source] || 0) + 1;
    });

    console.log('\n📚 Breakdown by source:');
    Object.entries(sources).forEach(([src, count]) => {
        console.log(`   ${src}: ${count} items`);
    });
}

main()
    .then(async () => {
        await prisma.$disconnect();
        console.log('\n🎉 Seed completed successfully!');
    })
    .catch(async (e) => {
        console.error('❌ Seed failed:', e);
        await prisma.$disconnect();
        process.exit(1);
    });
