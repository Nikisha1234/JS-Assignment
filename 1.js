//1
const recipes = [
  {
    id: 1,
    name: "Pasta",
    cuisine: "Italian",
    ingredients: ["Tomato Sauce", "Pasta", "Cheese"],
    calories: 350,
  },
  {
    id: 2,
    name: "Kimbap",
    cuisine: "Korean",
    ingredients: ["rice", "fish", "seaweed"],
    calories: 450,
  },
  {
    id: 3,
    name: "Fried Rice",
    cuisine: "Chinese",
    ingredients: ["rice", "egg", "vegetables"],
    calories: 450,
  },
];
//console.log(recipes[0]);

//2
recipes.push({
  id: 4,
  name: "Burger",
  cuisine: "american",
  ingredients: ["bun", "patty", "cheese", "onion"],
  calories: 550,
});
//console.log(recipes);

//3
recipes.pop();
//console.log(recipes);

//4
const newRecipe = [...recipes];
//console.log(newRecipe);

//5
const recipeNames = recipes.map((recipe) => {
  return recipe.name;
});
//console.log(recipeNames);

//6
const lowCalories = recipes.filter((recipe) => {
  return recipe.calories < 400;
});
//console.log(lowCalories);

//7
const totalCalories = recipes.reduce((total, recipe) => {
  return total + recipe.calories;
}, 0);
//console.log(totalCalories);

//8
const firstTwo = recipes.slice(0, 2);
//console.log(firstTwo);

//9
const replaceTwo = recipes.splice(1, 1, {
  id: 2,
  name: "Salad",
  cuisine: "American",
  ingredients: ["tomato", "cucumber", "lettuce", "onion"],
  calories: 550,
});
//console.log(replaceTwo);

//10
const { name, cuisine, calories } = recipes[0];
//console.log(name, cuisine,calories);

//11
const { ingredients } = recipes[0];
console.log(ingredients);

//12
const extraRecipe = {
  id: 4,
  name: "Tacos",
  cuisine: "Mexican",
  ingredients: ["tortilla", "meat", "cheese"],
  calories: 400,
};
//console.log(...recipes, extraRecipe);

//13
//function getRecipeByCuisine(cuisineType){
//return recipes.filter=(recipe=>cuisineType===recipe.cuisine);
//}
//console.log(getRecipeByCuisine("Italian"));

//14
const recipeDetails = recipes.map(recipe => {
  return `${recipe.name} - ${recipe.cuisine} - ${recipe.calories}`;
});
//console.log(recipeDetails);

//15
let totalLowCal = recipes
  .filter(recipe => recipe.calories < 500)
  .reduce((sum, recipe) => sum + recipe.calories, 0);

console.log(totalLowCal);
