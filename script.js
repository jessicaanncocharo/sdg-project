
function updateHeroContent() {
    const greetingElement = document.getElementById('greeting');
    const dateElement = document.getElementById('current-date');
    const timeElement = document.getElementById('current-time');
    
    const now = new Date();

  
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

   
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    if (dateElement) dateElement.innerText = now.toLocaleDateString(undefined, dateOptions);

    
    if (timeElement) timeElement.innerText = now.toLocaleTimeString();
}


setInterval(updateHeroContent, 1000);
updateHeroContent();


const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active"); 
        hamburger.classList.toggle("is-active");
    });


    document.querySelectorAll(".nav-links a").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("is-active");
        navMenu.classList.remove("active");
    }));
}



const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

   
        if (name === "" || email === "" || message === "") {
            formFeedback.innerText = "Please fill in all fields before submitting.";
            formFeedback.style.color = "red";
        } else if (!email.includes("@")) {
            formFeedback.innerText = "Please enter a valid email address.";
            formFeedback.style.color = "red";
        } else {
           
            formFeedback.innerText = "Thank you, " + name + "! Your application has been sent.";
            formFeedback.style.color = "green";
            contactForm.reset(); 
        }
    });
}


function showAlert() {
    alert("Thank you for your interest! Please scroll down to our volunteer form to join the movement.");
}

