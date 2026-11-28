// Manages grocery item objects in an array synced with localStorage


const GROCERY_KEY = "groceryItems";

// Retrieve grocery items array from localStorage
function getGroceryItems() {
    const data = localStorage.getItem(GROCERY_KEY);
    return data ? JSON.parse(data) : [];
}

// Save grocery items array to localStorage
function saveGroceryItems(items) {
    localStorage.setItem(GROCERY_KEY, JSON.stringify(items));
}

// Render all item objects into the <ul> element
function renderList() {
    const groceryList = document.getElementById("groceryList");
    const items = getGroceryItems();

    groceryList.innerHTML = "";

    items.forEach(function (entry) {
        const li = document.createElement("li");

        const nameSpan = document.createElement("span");
        nameSpan.textContent = entry.name;

        const qtySpan = document.createElement("span");
        qtySpan.className = "qty-badge";
        qtySpan.textContent = "QTY: " + entry.qty;

        li.appendChild(nameSpan);
        li.appendChild(qtySpan);
        groceryList.appendChild(li);
    });
}

// Add a new grocery item object to the array and localStorage
function addItem() {
    const itemInput = document.getElementById("item_name");
    const qtyInput = document.getElementById("item_qty");

    const item = itemInput.value.trim();
    const qty = qtyInput.value.trim();

    if (item === "" || qty === "" || Number(qty) <= 0) {
        alert("Please enter both item details!");
        return;
    }

    const items = getGroceryItems();
    items.push({
        name: item,
        qty: Number(qty)
    });

    saveGroceryItems(items);
    renderList();

    // Clear input fields after adding
    itemInput.value = "";
    qtyInput.value = "";
}

// Clear all saved grocery items from localStorage and refresh display
function clearList() {
    localStorage.removeItem(GROCERY_KEY);
    renderList();
}

// Display saved items automatically when page loads
document.addEventListener("DOMContentLoaded", renderList);