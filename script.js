// Find the theme button
const themeToggle = document.getElementById("themeToggle");

// Change website theme when clicked
themeToggle.addEventListener("click", function() {

    // Switch between dark and light mode
    document.body.classList.toggle("light-mode");

    // Update button text
    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "Dark Mode";
    } else {
        themeToggle.textContent = "Light Mode";
    }

});



// Find contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const formMessage = document.getElementById("formMessage");

    const nameInput = document.getElementById("name");

    const emailInput = document.getElementById("email");

    const messageInput = document.getElementById("message");

    // Listen for form submission
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get input values
        const name = nameInput.value.trim();

        const email = emailInput.value.trim();

        const message = messageInput.value.trim();

        // Reset previous message
        formMessage.textContent = "";
        formMessage.className = "";

        // Check name
        if (name.length < 2) {

            formMessage.textContent =
                "Please enter a name with at least 2 characters.";

            formMessage.className = "error";

            nameInput.focus();

            return;

        }

        // Check email
        if (!emailInput.checkValidity()) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.className = "error";

            emailInput.focus();

            return;

        }

        // Check message
        if (message.length < 10) {

            formMessage.textContent =
                "Message must contain at least 10 characters.";

            formMessage.className = "error";

            messageInput.focus();

            return;

        }

        // Validation successful
        formMessage.textContent =
            "Thank you, " + name +
            "! Your message passed validation. This demo does not send it yet.";

        formMessage.className = "success";

        // Clear form
        contactForm.reset();

    });

}


// Find hamburger menu button
const menuToggle = document.getElementById("menuToggle");

// Find navigation menu
const headerMenu = document.getElementById("headerMenu");

// Open or close navigation menu
menuToggle.addEventListener("click", function() {

    // Toggle menu visibility
    headerMenu.classList.toggle("active");

    // Check whether menu is open
    const isOpen = headerMenu.classList.contains("active");

    // Change hamburger icon
    if (isOpen) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

    // Update accessibility status
    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link
const menuLinks = headerMenu.querySelectorAll("nav a");

menuLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        headerMenu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Find all filter buttons
const filterButtons = document.querySelectorAll(".filter-button");

// Find all project cards
const projectCards = document.querySelectorAll(".project-card");

// Listen for filter button clicks
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected category
        const selectedFilter = button.dataset.filter;

        // Check every project card
        projectCards.forEach(function(card) {

            const category = card.dataset.category;

            // Check whether the project matches
            const matches =
                selectedFilter === "all" ||
                category === selectedFilter;

            // Hide projects that do not match
            card.classList.toggle("is-hidden", !matches);

        });

        // Update active filter button
        filterButtons.forEach(function(item) {

            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

    });

});


// Enable JavaScript animation styles
document.body.classList.add("js-enabled");

// Find all reveal elements
const revealElements = document.querySelectorAll(".reveal");

// Check whether browser supports IntersectionObserver
if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function(entries, observer) {

            entries.forEach(function(entry) {

                // Check whether element is visible
                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    // Stop observing after animation
                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    // Observe every reveal element
    revealElements.forEach(function(element) {

        revealObserver.observe(element);

    });

} else {

    // Show all elements if browser does not support it
    revealElements.forEach(function(element) {

        element.classList.add("is-visible");

    });

}


// Find Back to Top button
const backToTop = document.getElementById("backToTop");

if (backToTop) {

    // Monitor page scrolling
    window.addEventListener("scroll", function() {

        // Show button after scrolling 300 pixels
        if (window.scrollY > 300) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }, { passive: true });

    // Return to page top
    backToTop.addEventListener("click", function() {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}




