//console.log('In form-handler.js');

const mealForm = document.getElementById('mealForm');
//These references we're previously in app.js but moved here after form-handler.js creation
const foodTypeRadios = mealForm.querySelectorAll('input[name="foodType"]');
const mealPriceLimit = mealForm.querySelector('#mealPriceLimit');
const isWorkday = mealForm.querySelector('#isWorkday');
const isLazy = mealForm.querySelector('#isLazy');

const orderIdInput = document.getElementById('order-id');
const submitButton = document.getElementById('submitButton');

const getSelectedRadioValue = (radioButtons) => {
    for (const radio of radioButtons) {
        if (radio.checked) return radio.value;
    }
};

const setSelectedRadioValue = (radioButtons, valueToSet) => {
    for (const radio of radioButtons) {
        if (radio.value === valueToSet) {
            radio.checked = true;
            break;
        }
    }
};

export const populateFormForEdit = (order) => {
    orderIdInput.value = order.id;
    setSelectedRadioValue(foodTypeRadios, order.foodType);
    mealPriceLimit.value = order.mealPriceLimit;
    isWorkday.checked = order.isWorkday;
    isLazy.checked = order.isLazy;
    submitButton.textContent = 'Update Entry';
};

export const getFormInputs = () => {

    return {
        id: orderIdInput.value || null,
        foodType: getSelectedRadioValue(foodTypeRadios),
        mealPriceLimit: parseInt(mealPriceLimit.value),
        isWorkday: isWorkday.checked,
        isLazy: isLazy.checked
    };
};

export const clearForm = () => {
    mealForm.reset();
    submitButton.textContent = 'Meal of the Day';
    orderIdInput.value = '';
    console.log('Form cleared');
};