const resultsContainer = document.getElementById('decision');

const meal = resultsContainer.querySelector('#meal');
const factorFoodType = resultsContainer.querySelector('#factorFoodType');
const factorMealPriceLimit = resultsContainer.querySelector('#factorMealPriceLimit');
const factorMealPriceTier = resultsContainer.querySelector('#factorMealPriceTier');
const factorWorkday = resultsContainer.querySelector('#factorWorkday');
const factorLazy = resultsContainer.querySelector('#factorLazy');

const formatFoodType = (type) => {
    switch(type) {
        case 'spicy': return 'Spicy';
        case 'comfort': return 'Comfort';
        case 'hearty': return 'Hearty';
        case 'sweet': return 'Sweet';
    }
};

const formatPriceOfMeal = (priceString) => {
    switch(priceString) {
        case 'cheap': return 'Cheap';
        case 'moderate': return 'Moderate';
        case 'expensive': return 'Expensive';
    }
};

//standardize the workday and lazy checkbox value from true/false to yes/no
const formatCheckbox = (value) => {
    if(value) return 'Yes';
    else return 'No';
};

export const renderDecision = (mealDecision) => {

    meal.textContent = mealDecision.mealOfTheDay;
    factorFoodType.textContent = `Food Type: ${formatFoodType(mealDecision.foodType)}`;
    //standardize meal price limit to include dollar sign
    factorMealPriceLimit.textContent = `Meal Price Limit: $${mealDecision.mealPriceLimit.toFixed(0)}`;
    factorMealPriceTier.textContent = `Meal Price Tier (Calculated): ${formatPriceOfMeal(mealDecision.priceOfMeal)}`;
    factorWorkday.textContent = `Workday: ${formatCheckbox(mealDecision.isWorkday)}`;
    factorLazy.textContent = `Lazy: ${formatCheckbox(mealDecision.isLazy)}`;


    //show results container after new submission
    resultsContainer.style.display = 'block';
};

export const hideDecision = () => {
    resultsContainer.style.display = 'none';
};


