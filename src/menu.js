function menu() {
    const contentDiv = document.getElementById("content");
    contentDiv.textContent = "";  // Clear existing content

    const headLine = document.createElement("h1");
    headLine.textContent = "Our Menu";
    const description = document.createElement("p");
    description.textContent = "Explore our delicious offerings!";
    const menuList = document.createElement("ul");
    const menuItems = [
        "Spaghetti Carbonara - $12.99",
        "Margherita Pizza - $10.99",
        "Caesar Salad - $8.99",
        "Grilled Salmon - $15.99"
    ];
    menuItems.forEach(item => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        menuList.appendChild(listItem);
    });
    contentDiv.appendChild(headLine);
    contentDiv.appendChild(description);
    contentDiv.appendChild(menuList);
}
export default menu;