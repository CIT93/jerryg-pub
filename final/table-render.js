const table = document.getElementById('mealTable');
const tableBody = table.querySelector('#meal-list');
const noEntriesMessage = document.getElementById('noEntriesMessage');

let _currentCallbacks = {};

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
        case 'cheap': return 'Cheap: $';
        case 'moderate': return 'Moderate: $$';
        case 'expensive': return 'Expensive: $$$';
        default: return 'Error - N/A';
    }
};

// Format checkbox value for Workday and Lazy checkboxes
const formatCheckboxValue = (value) => {
    if(value) return 'Yes';
    else return 'No';
};

const createTableRow = (entry) => {
    const row = document.createElement('tr');
    // This is super useful for JavaScript to quickly find a row later for editing or deleting.
    // Store the entry's unique ID directly on the row using a data-id attribute.
    row.dataset.id = entry.id;  
    
    // Set the inner HTML of the row using a template literal. 
    row.innerHTML = `    
        <td>${new Date(entry.timestamp).toLocaleString('en-US')}</td>    
        <td>${formatFoodType(entry.foodType)}</td>    
        <td>$${entry.mealPriceLimit}</td>    
        <td>${formatPriceOfMeal(entry.priceOfMeal)}</td>    
        <td>${formatCheckboxValue(entry.isWorkday)}</td>    
        <td>${formatCheckboxValue(entry.isLazy)}</td>    
        <td>${entry.mealOfTheDay}</td>    
        <td class="action-cell">
            <button class="action-button edit" data-id="${entry.id}">Edit</button>
            <button class="action-button delete" data-id="${entry.id}">Delete</button>
        </td> 
    `;

    return row;
}; 

export const renderTable = (data, callbacks) => {
    _currentCallbacks = callbacks;
    
    tableBody.innerHTML = '';

    if(data.length === 0) {
        table.style.display = 'none';
        noEntriesMessage.style.display = 'block';
        return;
    } else {
        table.style.display = 'table';
        noEntriesMessage.style.display = 'none';
    }


    for (const entry of data) {
        // Call our helper function to build the row
        const rowElement = createTableRow(entry);

        tableBody.appendChild(rowElement);
    }
};

const handleTableClick = (event) => {
    const target = event.target;
    // Extract the ID from the data-id attribute
    const id = target.dataset.id;

    if (!id) return;

    if (target.classList.contains('delete') && typeof _currentCallbacks.onDelete === 'function') _currentCallbacks.onDelete(id);
    else if (target.classList.contains('edit') && typeof _currentCallbacks.onEdit === 'function') _currentCallbacks.onEdit(id);
};

document.querySelector('#meal-list').addEventListener('click', handleTableClick);