
const MEAL_DATA = 'meal-app-data';

export const generateUniqueId = () => {
    return Date.now().toString();
};

export const saveToLS = (array) => {
    try {
        localStorage.setItem(MEAL_DATA, JSON.stringify(array));
        console.log('Saved to localStorage');
    }
    catch (e) {
        console.error(`Error saving to localStorage: ${e}`);
    }
};

export const getFromLS = () => {
    try {
        const dataString = localStorage.getItem(MEAL_DATA);
        if (dataString) return JSON.parse(dataString);
        else return [];
    }
    catch (e) {
        console.error(`Error loading localStorage: ${e}`);
        localStorage.removeItem(MEAL_DATA);
        return [];
    }
};