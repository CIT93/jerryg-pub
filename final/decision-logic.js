//helper 1 - store the meal price category into a variable
const maxMealPriceCalc = (inputs) => {
    if (inputs.mealPriceLimit <= 5) return 'cheap';
    else if (inputs.mealPriceLimit <= 17) return 'moderate';
    else if (inputs.mealPriceLimit > 17) return 'expensive';
};

//main function
export const evaluateChoice = (inputs) => {
    //my form inputs: type, mealPriceLimit, workday, lazy
    //return { suggestion: "Read a Book", icon: "📖", style: "relaxing" }
    
    const maxMealPrice = maxMealPriceCalc(inputs); //call helper 1 to get food price category
 
    //determine what the Meal of the Day is
    //could make helper function for this too if we pass in inputs.foodType and maxMealPrice
    let mealOfTheDay;

    if(inputs.isWorkday) mealOfTheDay = 'Simple Sandwich';  //if it's a workday, change inputs.foodType to conveinent since I don't have time to eat anything else
    else if (inputs.foodType === 'spicy') {
        if (maxMealPrice === 'cheap' || inputs.isLazy) mealOfTheDay = 'Spicy Ramen';    // Within each category, if price is cheap OR if Lazy is checked, set meal to cheapest option
        else if (maxMealPrice === 'moderate') mealOfTheDay = 'Spicy Chicken Sandwich';
        else if (maxMealPrice === 'expensive') mealOfTheDay = 'Spicy Curry Entree';
    }
    else if (inputs.foodType === 'comfort') {
        if (maxMealPrice === 'cheap' || inputs.isLazy) mealOfTheDay = 'Pancakes';
        else if (maxMealPrice === 'moderate') mealOfTheDay = 'Chicken Soup';
        else if (maxMealPrice === 'expensive') mealOfTheDay = 'Premium Pizza';
    }
    else if (inputs.foodType === 'hearty') {
        if (maxMealPrice === 'cheap' || inputs.isLazy) mealOfTheDay = 'Mashed potatoes';
        else if (maxMealPrice === 'moderate') mealOfTheDay = 'Burger and Fries';
        else if (maxMealPrice === 'expensive') mealOfTheDay = 'Beef Stew';
    }
    else if (inputs.foodType === 'sweet') {
        if (maxMealPrice === 'cheap' || inputs.isLazy) mealOfTheDay = 'Candy Bar';
        else if (maxMealPrice === 'moderate') mealOfTheDay = 'Premium Ice Cream';
        else if (maxMealPrice === 'expensive') mealOfTheDay = 'Cheesecake';
    }

    return {
        mealOfTheDay: mealOfTheDay,            //decision
        priceOfMeal: maxMealPrice,             //factor1 (calculated)
        foodType: inputs.foodType,             //factor2 (raw)
        mealPriceLimit: inputs.mealPriceLimit, //factor3 (raw)
        isWorkday: inputs.isWorkday,           //factor4 (raw)
        isLazy: inputs.isLazy                  //factor5 (raw)
    };
};