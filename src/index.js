import './styles.css';
import createHomePage from './home.js';
import createMenuPage from './menu.js';
import createContactPage from './contact.js';

// Load home page by default
createHomePage();

// Get buttons
const homeBtn = document.getElementById('home-btn');
const menuBtn = document.getElementById('menu-btn');
const contactBtn = document.getElementById('contact-btn');

// Add event listeners
homeBtn.addEventListener('click', () => {
    createHomePage();
});

menuBtn.addEventListener('click', () => {
    createMenuPage();
});

contactBtn.addEventListener('click', () => {
    createContactPage();
});