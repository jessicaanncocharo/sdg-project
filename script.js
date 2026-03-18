/**
 * ECOACTION CONSOLIDATED SCRIPT
 * Features: Live Clock, Dynamic Greeting, Menu Toggle, and Form Validation
 */

// --- FEATURE 1: LIVE CLOCK & DYNAMIC GREETING ---
function updateHeroContent() {
    const greetingElement = document.getElementById('greeting');
    const dateElement = document.getElementById('current-date');
    const timeElement = document.getElementById('current-time');
    
    const now = new Date();

    // 1. Dynamic Greeting based on time of day
    const hour = now.getHours();
    let greetingText = "";
    if (hour < 12) {
        greetingText = "Good Morning!";
    } else if (hour < 18) {
        greetingText = "Good Afternoon!";
    } else {
        greetingText = "Good Evening!";
    }
    
    if (greetingElement) greetingElement.innerText = greetingText;

    // 2. Dynamic Date (e.g., Wednesday, March 18, 2026)
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    if (dateElement) dateElement.innerText = now.toLocaleDateString(undefined, dateOptions);

    // 3. Live Time (Updates every second)
    if (timeElement) timeElement.innerText = now.toLocaleTimeString();
}

// Run clock immediately and then every 1000ms (1 second)
setInterval(updateHeroContent, 1000);
updateHeroContent();


// --- FEATURE 2: MOBILE MENU TOGGLE ---
// --- FEATURE 2: MENU TOGGLE (Mobile) ---
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active"); // This triggers the CSS above
        hamburger.classList.toggle("is-active");
    });

    // Close menu when a link is clicked
    document.querySelectorAll(".nav-links a").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("is-active");
        navMenu.classList.remove("active");
    }));
}


// --- FEATURE 3: FORM VALIDATION ---
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent page reload

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Simple validation logic
        if (name === "" || email === "" || message === "") {
            formFeedback.innerText = "Please fill in all fields before submitting.";
            formFeedback.style.color = "red";
        } else if (!email.includes("@")) {
            formFeedback.innerText = "Please enter a valid email address.";
            formFeedback.style.color = "red";
        } else {
            // Success state
            formFeedback.innerText = "Thank you, " + name + "! Your application has been sent.";
            formFeedback.style.color = "green";
            contactForm.reset(); // Clear the form
        }
    });
}

// --- HELPER FUNCTION: HERO BUTTON ---
function showAlert() {
    alert("Thank you for your interest! Please scroll down to our volunteer form to join the movement.");
}

