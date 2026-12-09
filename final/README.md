# My Decision Making App
## Project Title: Meal of the Day
## Description: 
This app decides the featured meal of the day based on what I feel like eating, whether it's a workday, and how much I am willing to spend. There are different meals that I will choose depending on these factors.
## Input Types Used: 
- **Radio buttons** for picking what I feel like eating, such as something spicy, hearty, sweet, etc. If I want something spicy, I'll choose something spicy, like curry.
- **Checkbox** for checking whether it's a workday or not. If it is a workday, I usually default to a simple sandwhich for time's sake. 
- **Number** for how much I am willing to spend (USD) on the featured meal for the day. If I spend more, I'll get something fancier.
## Color Palette:
I'm using a coffe bean and platinum color palette, and tropical teal for buttons.

- #1C110A - Main Background (Coffee Bean)
- #333549 - Primary Text (Dark Grey)
- #50A2A7 - Button Accent (Tropical Teal)
- #a8d8da - Container (Light Blue)
- #fefce6 - Fieldset (Yellow-Light Shade)
## Step 5 Planning
What new input will you add?
- I will be adding a checkbox asking if I am feeling lazy and want to keep cooking to a minimum. This checkbox will affect the meal choice on non-workdays.

How will this change your logic?
- Because the cheap menu options also require the least amount of time for me to prepare and cook, my decision.js file will use this input to choose the cheapest (and also easiest) meal within the food type group that is selected. If the workday checkbox is also checked simultaenously (meaning it's a workday where I want things to be as simple as possible), the workday checkbox will take priority.

## Step 6 Planning: Validation
Input 1 - (foodType):
    i. It is mandatory. The user must select one of the radio buttons for a food category.
    ii. There are no boundary rules for the food type radio buttons; we only need to validate the user has selected a radio button for a food category. 
    iii. "Please select a food type!"

Input 2 - (mealPriceLimit):
    i. It is mandatory. Money is needed for the meal, even if it's cheap.
    ii. There are boundary rules for the number input. The number must be positive and greater than 0.
    iii. "Meal price limit must be positive!"

Input 3 - (isWorkday):
    i. It is not mandatory. The checkbox is optional.
    ii. There are no boundary rules for the checkbox. It will either be checked for true, or not checked for false, depending on if it's a workday.
    iii. This input does not require validation, so no error message is needed.

Input 4 - (isLazy):
    i. It is not mandatory. The checkbox is optional.
    ii. There are no boundary rules for the checkbox. It will either be checked for true, or not checked for false, depending on whether I feel like cooking or not.
    iii. This input does not require validation, so no error message is needed.

