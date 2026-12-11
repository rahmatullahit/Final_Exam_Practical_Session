
var allMeals = [];

// Search Meals Function

function searchMeals() {

    var searchText = document.getElementById("mealSearch").value;

    var resultLimit = parseInt(document.getElementById("resultCount").value) || 1;

    document.getElementById("mealResults").innerHTML = "";

    document.getElementById("message").innerHTML = "Searching meals...";

    document.getElementById("showAllButton").style.display = "none";

    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + searchText)

    .then(response => response.json())

    .then(data => displayMeals(data, resultLimit));

}


// Display Meals Function

function displayMeals(data, resultLimit) {

    allMeals = data.meals || [];

    document.getElementById("mealResults").innerHTML = "";

    var mealCount = Math.min(resultLimit, allMeals.length);

    for (var i = 0; i < mealCount; i++) {

        createMealCard(allMeals[i]);

    }

    document.getElementById("message").innerHTML =
        allMeals.length == 0
        ? "No meals found. Please try another search."
        : "Showing " + mealCount + " out of " + allMeals.length + " meals.";

    document.getElementById("showAllButton").style.display =
        allMeals.length > mealCount ? "inline-block" : "none";

}


// Create Meal Card Function

function createMealCard(meal) {

    var mealCard = document.createElement("div");

    mealCard.classList.add("meal-card");

    var mealImage = document.createElement("img");

    mealImage.src = meal.strMealThumb;

    mealImage.alt = meal.strMeal;

    var mealInfo = document.createElement("div");

    mealInfo.classList.add("meal-info");

    var mealTitle = document.createElement("h2");

    mealTitle.textContent = "Meal Title: " + meal.strMeal;

    var mealName = document.createElement("p");

    mealName.textContent = "Meal Name: " + meal.strMeal;

    var mealId = document.createElement("p");

    mealId.textContent = "Meal ID: " + meal.idMeal;

    var instructions = document.createElement("p");

    instructions.classList.add("instructions");

    instructions.textContent = "Cooking Instructions: " + meal.strInstructions;

    mealInfo.appendChild(mealTitle);

    mealInfo.appendChild(mealName);

    mealInfo.appendChild(mealId);

    mealInfo.appendChild(instructions);

    mealCard.appendChild(mealImage);

    mealCard.appendChild(mealInfo);

    document.getElementById("mealResults").appendChild(mealCard);

}


// Show All Meals Function

function showAllMeals() {

    document.getElementById("mealResults").innerHTML = "";

    for (var i = 0; i < allMeals.length; i++) {

        createMealCard(allMeals[i]);

    }

    document.getElementById("message").innerHTML =
        "Showing all " + allMeals.length + " meals.";

    document.getElementById("showAllButton").style.display = "none";

}
