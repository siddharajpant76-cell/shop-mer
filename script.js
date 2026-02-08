document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('itemForm');
    const tableBody = document.querySelector('#itemsTable tbody');
    let items = JSON.parse(localStorage.getItem('shopItems')) || [];
    let editIndex = -1;

    // Render table
    function renderTable() {
        tableBody.innerHTML = '';
        items.forEach((item, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-2" onclick="editItem(${index})"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteItem(${index})"><i class="fas fa-trash"></i> Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
        localStorage.setItem('shopItems', JSON.stringify(items));
    }

    // Add or update item
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('itemName').value;
        const price = parseFloat(document.getElementById('itemPrice').value);
        const quantity = parseInt(document.getElementById('itemQuantity').value);

        if (editIndex === -1) {
            items.push({ name, price, quantity });
        } else {
            items[editIndex] = { name, price, quantity };
            editIndex = -1;
        }

        form.reset();
        renderTable();
    });

    // Edit item
    window.editItem = (index) => {
        const item = items[index];
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemPrice').value = item.price;
        document.getElementById('itemQuantity').value = item.quantity;
        editIndex = index;
    };

    // Delete item
    window.deleteItem = (index) => {
        if (confirm('Are you sure you want to delete this item?')) {
            items.splice(index, 1);
            renderTable();
        }
    };

    renderTable();
});