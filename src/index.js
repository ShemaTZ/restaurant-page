import loadHomePage from './home.js';
import menu  from './menu.js';
import contact from './contact.js';
import './style.css'; // Importing CSS for styling

// Create navigation bar
function createNav() {
  const header = document.querySelector("header");
  header.textContent = "";  // Clear any existing content in header

  const navBar = document.createElement("nav");
  const navList = document.createElement("ul");

  // Create buttons for nav
  const homeBtn = document.createElement("button");
  homeBtn.textContent = "Home";

  const menuBtn = document.createElement("button");
  menuBtn.textContent = "Menu";

  const contactBtn = document.createElement("button");
  contactBtn.textContent = "Contact";

  // Append buttons to navList
  navList.appendChild(homeBtn);
  navList.appendChild(menuBtn);
  navList.appendChild(contactBtn);

  navBar.appendChild(navList);
  header.appendChild(navBar);

  // Event listener for Home button as example
  homeBtn.addEventListener('click', () => {
    loadHomePage();
  });

  menuBtn.addEventListener('click', () => {
    menu();
  });
  contactBtn.addEventListener('click', () => {
    contact();
  });
}

// Initialize page
function init() {
  createNav();
  loadHomePage();  // Load home content on first load
}

init();
