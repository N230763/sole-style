// 1. WELCOME ALERT

alert("Welcome to SOLE STYLE! Step Into Your Style.");

// 2. TIME BASED GREETING

let hour = new Date().getHours();

let greeting = document.getElementById("greeting");

if (hour < 12) {
    greeting.textContent = "Good Morning! Welcome to SOLE STYLE.";
}
else if (hour < 17) {
    greeting.textContent = "Good Afternoon! Explore Our Shoes.";
}
else {
    greeting.textContent = "Good Evening! Find Your Perfect Shoes.";
}


// 3. AUTOMATIC FOOTER YEAR

let year = new Date().getFullYear();

document.getElementById("year").textContent = year;


// 4. PRODUCTS ARRAY

let products = [
    {
        name: "Classic White Sneakers",
        price: 1299,
        description: "Stylish and comfortable daily wear shoes.",
        image: "images/shoe1.jpg"
    },
    {
        name: "Power Run Shoes",
        price: 1499,
        description: "Perfect shoes for running and sports.",
        image: "images/shoe2.jpg"
    },
    {
        name: "Office Formal Shoes",
        price: 1799,
        description: "Elegant shoes for office and meetings.",
        image: "images/shoe3.jpg"
    },
    {
        name: "Street Style Shoes",
        price: 1599,
        description: "Trendy shoes for everyday fashion.",
        image: "images/shoe4.jpg"
    },
    {
        name: "Active Joggers",
        price: 1199,
        description: "Lightweight shoes for jogging.",
        image: "images/shoe5.jpg"
    },
    {
        name: "Comfort Loafers",
        price: 1699,
        description: "Comfortable shoes for casual occasions.",
        image: "images/shoe6.jpg"
    }
];


// 5. DISPLAY PRODUCTS USING LOOP

let productList = document.getElementById("product-list");

let cartCount = 0;

products.forEach(function(product) {

    let card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <h3>₹${product.price}</h3>
        <button class="add-btn">Add to Cart</button>
    `;

    productList.appendChild(card);

});


// 6. ADD TO CART

let cart = document.getElementById("cart");

let message = document.getElementById("cart-message");

let addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        cartCount++;

        cart.textContent = "Cart (" + cartCount + ")";

        message.textContent =
            products[index].name + " added to cart successfully!";

    });

});


// 7. DARK AND LIGHT THEME

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    }
    else {
        themeBtn.textContent = "Dark Mode";
    }

});


// 8. CONTACT FORM VALIDATION

let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let msg = document.getElementById("message").value.trim();

    let formMessage = document.getElementById("form-message");

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {

        formMessage.textContent =
            "Please enter at least 3 characters in your name.";

        formMessage.style.color = "red";

    }

    else if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        formMessage.style.color = "red";

    }

    else if (msg.length < 10) {

        formMessage.textContent =
            "Message must contain at least 10 characters.";

        formMessage.style.color = "red";

    }

    else {

        formMessage.textContent =
            "Thank you! Your enquiry has been submitted successfully.";

        formMessage.style.color = "green";

        form.reset();

    }

});


// 9. BACK TO TOP BUTTON

let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 10. EXTERNAL LINK CONFIRMATION

let externalLinks = document.querySelectorAll(".external-link");

externalLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        let answer = confirm("Do you want to visit this external website?");

        if (!answer) {
            event.preventDefault();
        }

    });

});