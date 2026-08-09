// Lidl Food & Ingredient Nutrition Database
// Values represent approximations per 100g (or per single unit where specified)

const foodDatabase = [
  {
    id: 0,
    name: "Whole Milk 4 pints",
    category: "Dairy",
    unit: "100ml",
    calories: 62,
    protein: 3.2,
    carbs: 4.8,
    fat: 3.2,
    cost: 1.65,
    servingSize: 200, // 200ml glass
    emoji: "🥛"
  },
  {
    id: 1,
    name: "FR Large Eggs (1 Egg)",
    category: "Dairy",
    unit: "unit",
    calories: 78,
    protein: 6.3,
    carbs: 0.6,
    fat: 5.3,
    cost: 0.24,
    servingSize: 1, // 1 egg
    emoji: "🥚"
  },
  {
    id: 2,
    name: "Froz Cod Fish Fingers",
    category: "Meat & Fish",
    unit: "100g",
    calories: 200,
    protein: 12.0,
    carbs: 20.0,
    fat: 8.0,
    cost: 1.79,
    servingSize: 84, // 3 fish fingers
    emoji: "🐟"
  },
  {
    id: 3,
    name: "Beef Kebabs BBQ",
    category: "Meat & Fish",
    unit: "100g",
    calories: 220,
    protein: 18.0,
    carbs: 2.0,
    fat: 15.0,
    cost: 3.89,
    servingSize: 150, // 1 kebab
    emoji: "🍢"
  },
  {
    id: 4,
    name: "Roasted Hazelnuts",
    category: "Fresh Produce",
    unit: "100g",
    calories: 646,
    protein: 15.0,
    carbs: 16.7,
    fat: 60.8,
    cost: 3.29,
    servingSize: 30, // handful
    emoji: "🌰"
  },
  {
    id: 5,
    name: "Chicken Thigh Fillet",
    category: "Meat & Fish",
    unit: "100g",
    calories: 177,
    protein: 19.0,
    carbs: 0.0,
    fat: 11.3,
    cost: 3.39,
    servingSize: 120, // 1 thigh
    emoji: "🍗"
  },
  {
    id: 6,
    name: "Nagyu Meatballs",
    category: "Meat & Fish",
    unit: "100g",
    calories: 236,
    protein: 14.5,
    carbs: 4.5,
    fat: 17.8,
    cost: 3.99,
    servingSize: 100, // 4 meatballs
    emoji: "🍖"
  },
  {
    id: 7,
    name: "Minted Lamb Kebabs",
    category: "Meat & Fish",
    unit: "100g",
    calories: 248,
    protein: 16.2,
    carbs: 1.0,
    fat: 19.8,
    cost: 3.45,
    servingSize: 150,
    emoji: "🐑"
  },
  {
    id: 8,
    name: "Iceberg Lettuce",
    category: "Fresh Produce",
    unit: "100g",
    calories: 14,
    protein: 0.9,
    carbs: 2.9,
    fat: 0.1,
    cost: 0.64,
    servingSize: 50,
    emoji: "🥬"
  },
  {
    id: 9,
    name: "Corn Cobettes",
    category: "Fresh Produce",
    unit: "100g",
    calories: 86,
    protein: 3.2,
    carbs: 19.0,
    fat: 1.2,
    cost: 1.29,
    servingSize: 100, // 1 cobette
    emoji: "🌽"
  },
  {
    id: 10,
    name: "Carrots",
    category: "Fresh Produce",
    unit: "100g",
    calories: 41,
    protein: 0.9,
    carbs: 9.6,
    fat: 0.2,
    cost: 0.69,
    servingSize: 80,
    emoji: "🥕"
  },
  {
    id: 11,
    name: "Cucumber",
    category: "Fresh Produce",
    unit: "100g",
    calories: 15,
    protein: 0.7,
    carbs: 3.6,
    fat: 0.1,
    cost: 0.89,
    servingSize: 50,
    emoji: "🥒"
  },
  {
    id: 12,
    name: "Cherry Tomatoes",
    category: "Fresh Produce",
    unit: "100g",
    calories: 18,
    protein: 0.9,
    carbs: 3.9,
    fat: 0.2,
    cost: 0.79,
    servingSize: 60,
    emoji: "🍅"
  },
  {
    id: 13,
    name: "White Grapes",
    category: "Fresh Produce",
    unit: "100g",
    calories: 69,
    protein: 0.7,
    carbs: 18.1,
    fat: 0.2,
    cost: 1.79,
    servingSize: 100,
    emoji: "🍇"
  },
  {
    id: 14,
    name: "Burger Buns Natur",
    category: "Bakery",
    unit: "unit",
    calories: 160, // per bun (approx 60g)
    protein: 5.4,
    carbs: 30.0,
    fat: 2.1,
    cost: 0.30,
    servingSize: 1,
    emoji: "🍔"
  },
  {
    id: 15,
    name: "Italian Linguine",
    category: "Bakery",
    unit: "100g",
    calories: 351, // dry weight
    protein: 12.0,
    carbs: 72.2,
    fat: 1.5,
    cost: 1.29,
    servingSize: 75, // dry portion
    emoji: "🍝"
  },
  {
    id: 16,
    name: "Chestnut Mushrooms",
    category: "Fresh Produce",
    unit: "100g",
    calories: 22,
    protein: 3.0,
    carbs: 3.3,
    fat: 0.3,
    cost: 0.65,
    servingSize: 70,
    emoji: "🍄"
  },
  {
    id: 17,
    name: "Stir Fry Bowl",
    category: "Fresh Produce",
    unit: "100g",
    calories: 35,
    protein: 1.5,
    carbs: 6.2,
    fat: 0.2,
    cost: 0.89,
    servingSize: 150,
    emoji: "🥢"
  },
  {
    id: 18,
    name: "Activia Mixed Fruits",
    category: "Pantry",
    unit: "unit",
    calories: 110, // per pot (125g)
    protein: 4.8,
    carbs: 16.3,
    fat: 3.6,
    cost: 0.82,
    servingSize: 1,
    emoji: "🍓"
  },
  {
    id: 19,
    name: "Activia 0% Berry",
    category: "Pantry",
    unit: "unit",
    calories: 69, // per pot (125g)
    protein: 5.0,
    carbs: 11.3,
    fat: 0.1,
    cost: 0.82,
    servingSize: 1,
    emoji: "🫐"
  },
  {
    id: 20,
    name: "Loose Mango",
    category: "Fresh Produce",
    unit: "100g",
    calories: 60,
    protein: 0.8,
    carbs: 15.0,
    fat: 0.4,
    cost: 0.59,
    servingSize: 150, // half a mango
    emoji: "🥭"
  },
  {
    id: 21,
    name: "Apple Juice",
    category: "Pantry",
    unit: "100ml",
    calories: 45,
    protein: 0.1,
    carbs: 11.0,
    fat: 0.1,
    cost: 1.79,
    servingSize: 200,
    emoji: "🍎"
  },
  {
    id: 22,
    name: "Chocolate Biscuits (1 Biscuit)",
    category: "Pantry",
    unit: "unit",
    calories: 75,
    protein: 0.9,
    carbs: 9.6,
    fat: 3.6,
    cost: 0.08,
    servingSize: 1,
    emoji: "🍪"
  },
  {
    id: 23,
    name: "Kefir Berries",
    category: "Dairy",
    unit: "100g",
    calories: 76,
    protein: 3.2,
    carbs: 11.2,
    fat: 1.9,
    cost: 2.09,
    servingSize: 150,
    emoji: "🫐"
  },
  {
    id: 24,
    name: "Alexandros Potatoes",
    category: "Fresh Produce",
    unit: "100g",
    calories: 77,
    protein: 2.0,
    carbs: 17.0,
    fat: 0.1,
    cost: 1.19,
    servingSize: 150,
    emoji: "🥔"
  },
  {
    id: 25,
    name: "Greek Natural Yogurt",
    category: "Dairy",
    unit: "100g",
    calories: 121,
    protein: 9.0,
    carbs: 4.0,
    fat: 9.0,
    cost: 0.72,
    servingSize: 100,
    emoji: "🥛"
  },
  {
    id: 26,
    name: "Macaroni",
    category: "Bakery",
    unit: "100g",
    calories: 351,
    protein: 12.0,
    carbs: 72.2,
    fat: 1.5,
    cost: 1.09,
    servingSize: 75,
    emoji: "🍝"
  },
  {
    id: 27,
    name: "Butterscotch Nuts",
    category: "Pantry",
    unit: "100g",
    calories: 552,
    protein: 8.2,
    carbs: 45.0,
    fat: 37.8,
    cost: 0.69,
    servingSize: 30,
    emoji: "🥜"
  },
  {
    id: 28,
    name: "Cheese Tomato Pizza",
    category: "Pantry",
    unit: "100g",
    calories: 245,
    protein: 11.2,
    carbs: 28.1,
    fat: 9.8,
    cost: 2.89, // per half pizza cost approx
    servingSize: 150, // 1 slice
    emoji: "🍕"
  },
  {
    id: 29,
    name: "Galia Melon",
    category: "Fresh Produce",
    unit: "100g",
    calories: 34,
    protein: 0.8,
    carbs: 8.0,
    fat: 0.2,
    cost: 1.79,
    servingSize: 150,
    emoji: "🍈"
  },
  {
    id: 30,
    name: "Danish Mackerel Fillet",
    category: "Meat & Fish",
    unit: "100g",
    calories: 305,
    protein: 18.6,
    carbs: 0.0,
    fat: 25.4,
    cost: 3.80,
    servingSize: 100, // 1 fillet
    emoji: "🐟"
  },
  {
    id: 31,
    name: "Double Chocolate Muffin",
    category: "Pantry",
    unit: "unit",
    calories: 395,
    protein: 5.2,
    carbs: 52.0,
    fat: 19.5,
    cost: 1.15,
    servingSize: 1,
    emoji: "🧁"
  }
];

// Export database for browser usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = foodDatabase;
}
