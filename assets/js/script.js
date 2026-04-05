'use strict';



/**
 * navbar toggle
 */

const overlay = document.querySelector("[data-overlay]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");

const navElems = [overlay, navOpenBtn, navCloseBtn];

for (let i = 0; i < navElems.length; i++) {
  navElems[i].addEventListener("click", function () {
    navbar.classList.toggle("active");
    overlay.classList.toggle("active");
  });
}



/**
 * header & go top btn active on page scroll
 */

const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 80) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }
});



/*collection page*/






/*contact page*/

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const status = document.getElementById('formStatus');

    // Basic Validation check
    if (name === "" || email === "") {
        status.innerHTML = "Please fill in all fields.";
        status.style.color = "red";
        return;
    }

    // Simulate Form Submission
    status.innerHTML = "Sending...";
    status.style.color = "#be5c1a";

    setTimeout(() => {
        status.innerHTML = "Thank you! Your message has been sent.";
        status.style.color = "green";
        
        // Reset the form
        document.getElementById('contactForm').reset();
    }, 2000);
});





