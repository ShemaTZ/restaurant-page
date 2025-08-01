function contact() {
    const contentDiv = document.getElementById("content");
    contentDiv.textContent = "";  // Clear existing content

    const headLine = document.createElement("h1");
    headLine.textContent = "Contact Us";
    const description = document.createElement("p");
    description.textContent = "We would love to hear from you!";
    const contactInfo = document.createElement("ul");
    const infoItems = [ "Phone NO: +251912121212", "Email: siket@tzgmail.com"]
    infoItems.forEach(item => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        contactInfo.appendChild(listItem);
    });

    contentDiv.appendChild(headLine);
    contentDiv.appendChild(description);
    contentDiv.appendChild(contactInfo);

}

export default contact;