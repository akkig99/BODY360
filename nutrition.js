
window.BODY360_CALCULATE_NUTRITION = function(recipe) {
  const foods = window.BODY360_FOODS;

  if (!foods || !recipe || !recipe.ingredients) {
    return null;
  }

  const total = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
  };

  for (const ingredient of recipe.ingredients) {
    const food = foods.find(
      item => item[0] === ingredient.foodId
    );

    if (!food) {
      console.warn("Food not found:", ingredient.foodId);
      continue;
    }

    const quantity = Number(ingredient.quantity);
    const servingSize = Number(food[5]);

    if (
      !Number.isFinite(quantity) ||
      quantity <= 0 ||
      !Number.isFinite(servingSize) ||
      servingSize <= 0
    ) {
      continue;
    }

    const multiplier = quantity / servingSize;

    total.calories += Number(food[6]) * multiplier;
    total.protein += Number(food[7]) * multiplier;
    total.carbs += Number(food[8]) * multiplier;
    total.fat += Number(food[9]) * multiplier;
  }

  const servings = Number(recipe.servings) || 1;

  return {
    calories: +total.calories.toFixed(1),
    protein: +total.protein.toFixed(1),
    carbs: +total.carbs.toFixed(1),
    fat: +total.fat.toFixed(1),

    perServing: {
      calories: +(total.calories / servings).toFixed(1),
      protein: +(total.protein / servings).toFixed(1),
      carbs: +(total.carbs / servings).toFixed(1),
      fat: +(total.fat / servings).toFixed(1)
    }
  };
};
