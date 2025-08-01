import resImage from "./res.jpeg"; // Importing the image
function loadHomePage() {
  const contentDiv = document.getElementById("content");

  contentDiv.textContent = "";

  const headLine = document.createElement("h1");
  headLine.textContent = "Welcome to SHEMA Restaurant!";

  const description = document.createElement("p");
  description.textContent = "Experience the best dining with us. Enjoy a variety of dishes made with love and care For Free.";

  const serviceList = document.createElement("ol");
  const services = ["Delicious Meals", "Great Service", "Free Wi-Fi", "Cozy Atmosphere"];

  services.forEach(item => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      serviceList.appendChild(listItem); 
  });

  const image = document.createElement("img");
  image.src = resImage; // Use the imported image
  image.alt = "Delicious food";

  contentDiv.appendChild(headLine);
  contentDiv.appendChild(description);
  contentDiv.appendChild(serviceList);
  contentDiv.appendChild(image);
}

export default loadHomePage;
