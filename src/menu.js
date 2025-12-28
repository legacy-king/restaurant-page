function createMenuPage() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const menuDiv = document.createElement('div');
    menuDiv.classList.add('menu-page');

    const headline = document.createElement('h1');
    headline.textContent = 'Our Menu';

    menuDiv.appendChild(headline);

    // Create menu items
    const menuItems = [
        { name: 'Grilled Salmon', price: '$24.99', description: 'Fresh Atlantic salmon with herbs' },
        { name: 'Pasta Carbonara', price: '$18.99', description: 'Classic Italian pasta with bacon and cream' },
        { name: 'Caesar Salad', price: '$12.99', description: 'Crisp romaine with homemade dressing' },
        { name: 'Chocolate Lava Cake', price: '$8.99', description: 'Warm chocolate cake with vanilla ice cream' }
    ];

    menuItems.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('menu-item');

        const itemName = document.createElement('h3');
        itemName.textContent = item.name;

        const itemPrice = document.createElement('p');
        itemPrice.textContent = item.price;
        itemPrice.classList.add('price');

        const itemDesc = document.createElement('p');
        itemDesc.textContent = item.description;

        itemDiv.appendChild(itemName);
        itemDiv.appendChild(itemPrice);
        itemDiv.appendChild(itemDesc);

        menuDiv.appendChild(itemDiv);
    });

    content.appendChild(menuDiv);
}

export default createMenuPage;