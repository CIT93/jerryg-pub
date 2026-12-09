console.log('App Loaded');

import * as formHandler from './form-handler.js';
import * as decisionLogic from './decision-logic.js';
import * as ui from './ui.js';
import * as storage from './data-store.js';
import * as tableRender from './table-render.js';

const mealEntries = storage.getFromLS();

const mealForm = document.getElementById('mealForm');

// References for FV error messages
const foodTypeError = mealForm.querySelector('#foodTypeError');
const mealPriceLimitError = mealForm.querySelector('#mealPriceLimitError');

//const submit = mealForm.querySelector('#submitButton'); - not needed, because mealForm event listener catches the event from submitButton click
const clearFormButton = mealForm.querySelector('#clearFormButton');

const handleClearForm = () => {
    console.log('Clear Button Clicked');
    formHandler.clearForm();
    ui.hideDecision();
    // Reset errors everytime Clear Form button is clicked
    clearErrorMessages();
};

const handleDeleteEntry = (id) => {
    console.log(`Delete clicked for ID: ${id}`);

    const indexToDelete = mealEntries.findIndex((entry) => {
        return entry.id === id;
    });

    if(indexToDelete !== -1) {
        mealEntries.splice(indexToDelete, 1);
        storage.saveToLS(mealEntries);
        tableRender.renderTable(mealEntries, {
            onDelete: handleDeleteEntry,
            onEdit: handleEditEntry
        });
    }
    
    if(mealEntries.length === 0) ui.hideDecision();
};

const handleEditEntry = (id) => {
    console.log("Edit clicked for ID:", id);
    const orderToEdit = mealEntries.find((entry) => {
        return entry.id === id;
    });
 
    if(orderToEdit) {
        formHandler.populateFormForEdit(orderToEdit);
    }
};

const validateForm = (inputs) => {
    // Reset errors everytime validateForm() is called, regardless where it is called
    clearErrorMessages();

    let isValid = true;
    // Rule 1: One of the food type radios must be selected
    if(!inputs.foodType) {
        foodTypeError.textContent = 'Please select your food type!';
        // Explanation: When input is invalid, make the error span visible by setting style.display to 'block'
        // We do this to enable the CSS styling class the span has when there is an error message
        foodTypeError.style.display = 'block';
        isValid = false;
    }
    // Rule 2: Meal Price Limit must be positive (food costs money)
    if(inputs.mealPriceLimit < 1) {
        mealPriceLimitError.textContent = "Meal price limit must be positive!";
        // Explanation: When input is invalid, make the error span visible by setting style.display to 'block'
        // We do this to enable the CSS styling class the span has when there is an error message
        mealPriceLimitError.style.display = 'block';
        isValid = false;
    }
    // No Rule 3 because the other inputs (checkboxes) do not require form validation
     
    return isValid;
};

const clearErrorMessages = () => {
    // Explanation: Set textContent to an empty string, wiping out any previous error text
    foodTypeError.textContent = '';
    mealPriceLimitError.textContent = '';

    // Explanation: Set style.display to 'none' to hide span visibility
    // We do this to disable the CSS styling class the span has when there is no error message
    foodTypeError.style.display = 'none';
    mealPriceLimitError.style.display = 'none';
};

const handleFormSubmit = (event) => {
    event.preventDefault();
    console.log('Form Submitted');
    const inputs = formHandler.getFormInputs();
    // validate form inputs, and do not submit new entry if invalid
    if (!validateForm(inputs)) {
        console.log("Form validation failed. Stopping submission.");
        return;
    }
    console.log("Form validation passed. Proceeding with submission.");
    console.log('Input Object:');
    console.log(inputs);
    const mealDecision = decisionLogic.evaluateChoice(inputs);
    console.log('Decision Object:');
    console.log(mealDecision);

    const newObject = {
        ...inputs,
        ...mealDecision
    };

    if(inputs.id) {
        const index = mealEntries.findIndex((entry) => {
            return entry.id === inputs.id;
        });

        if (index !== -1) {
            newObject.timestamp = mealEntries[index].timestamp;
            mealEntries[index] = newObject;
        } else {
            console.warn(`Attempted to update entry with id ${inputs.id}, but it was not found, adding as new`);
            newObject.id = storage.generateUniqueId();
            // If formData.id is null (it's a new entry), assign a new timestamp.
            newObject.timestamp = new Date().toISOString();
            mealEntries.push(newObject);
            // Fallback: If not found (e.g., localStorage was manually cleared for that ID), add as new.
        }
        
    } else {
        newObject.id = storage.generateUniqueId();
        newObject.timestamp = new Date().toISOString();
        mealEntries.push(newObject);
    }

    console.log('Combined Object:');
    console.log(mealEntries);

    storage.saveToLS(mealEntries);

    ui.renderDecision(newObject);

    tableRender.renderTable(mealEntries, { 
        onDelete: handleDeleteEntry,
        onEdit: handleEditEntry
     });

    formHandler.clearForm();
};

const init = () => {
    mealForm.addEventListener('submit', handleFormSubmit);
    clearFormButton.addEventListener('click', handleClearForm);
    ui.hideDecision(); //not necessary? page reload hides it w/o this

    tableRender.renderTable(mealEntries, { 
        onDelete: handleDeleteEntry,
        onEdit: handleEditEntry
    });
};

document.addEventListener('DOMContentLoaded', init);
