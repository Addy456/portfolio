/* ================= NAVBAR TOGGLE ================= */
const menuIcon = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });

    /* Close navbar on link click (mobile) */
    document.querySelectorAll(".navbar a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
        });
    });
}

/* ================= ACTIVE NAV LINK ON SCROLL ================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

/* ================= SCROLL UP BUTTON ================= */
const scrollUp = document.querySelector(".top");

if (scrollUp) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            scrollUp.classList.add("show");
        } else {
            scrollUp.classList.remove("show");
        }
    });
}

/* ================= SMOOTH SCROLL ================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({ 
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

/* ================= THEME TOGGLE ================= */
const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
    const themeIcon = themeToggle.querySelector("i");

    /* Load saved theme from localStorage */
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light");
        themeIcon.classList.replace("bx-moon", "bx-sun");
    }

    /* Toggle theme on button click */
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            themeIcon.classList.replace("bx-moon", "bx-sun");
            localStorage.setItem("theme", "light");
        } else {
            themeIcon.classList.replace("bx-sun", "bx-moon");
            localStorage.setItem("theme", "dark");
        }
    });
}

/* ================= TYPED JS (Animated Text) ================= */
if (document.querySelector(".text") && typeof Typed !== "undefined") {
    new Typed(".text", {
        strings: [
            'MERN Stack Developer',
        'React Developer',
        'Frontend Developer',
        'Full Stack Developer'
        ],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 1500,
        loop: true
    });
}

/* ================= SKILLS MARQUEE DIRECTION CONTROL ================= */
const skillsTrack = document.getElementById("skillsTrack");
let lastScrollY = window.scrollY;

if (skillsTrack) {
    window.addEventListener("scroll", () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY) {
            // Scrolling down → move right
            skillsTrack.style.animation = "moveRight 30s linear infinite";
        } else {
            // Scrolling up → move left
            skillsTrack.style.animation = "moveLeft 30s linear infinite";
        }

        lastScrollY = currentScrollY;
    });
}

/* ================= FORM SUBMISSION (Optional) ================= */
// const contactForm = document.querySelector(".contact-form form");

// if (contactForm) {
//     contactForm.addEventListener("submit", (e) => {
//         e.preventDefault();

//         // Get form data
//         const formData = new FormData(contactForm);
//         const name = contactForm.querySelector('input[type="text"]').value;
//         const email = contactForm.querySelector('input[type="email"]').value;
//         const message = contactForm.querySelector('textarea').value;

//         // Simple validation
//         if (name && email && message) {
//             alert(`Thank you ${name}! Your message has been sent successfully.`);
//             contactForm.reset();
//         } else {
//             alert("Please fill in all fields.");
//         }

//         // In production, you would send this data to your backend server
//         // Example: fetch('/api/contact', { method: 'POST', body: formData })
//     });
// }


/* ================= EMAILJS CONTACT FORM ================= */

emailjs.init("m4P66U2DH0yzVq00h");

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        emailjs.sendForm(
            "portfolio_contact _mail",
            "template_contact_mail",
            this
        )

        .then(() => {

            alert("Message Sent Successfully 😄🔥");

            contactForm.reset();

        })

        .catch((error) => {

            console.log(error);

            alert("Failed To Send Message 😭");

        });

    });

}

/* ================= SCROLL REVEAL ANIMATION (Optional Enhancement) ================= */
// Observe elements and add animations when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Observe service cards for scroll reveal
document.querySelectorAll(".service-card").forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(card);
});

// Observe project cards
document.querySelectorAll(".row").forEach(row => {
    row.style.opacity = "0";
    row.style.transform = "translateY(30px)";
    row.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(row);
});

console.log("Portfolio Website Loaded Successfully!");
console.log("Theme:", document.body.classList.contains("light") ? "Light Mode" : "Dark Mode");

/* ================= CV DROPDOWN FUNCTIONALITY ================= */

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.querySelector('.cv-dropdown');
    if (dropdown && !dropdown.contains(event.target)) {
        dropdown.classList.remove('active');
    }
});

// Optional: Track CV downloads in Google Analytics
document.querySelectorAll('.cv-dropdown-content a').forEach(link => {
    link.addEventListener('click', function() {
        const cvType = this.textContent.trim();
        console.log(`CV Downloaded: ${cvType}`);

        // If you have Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'cv_download', {
                'cv_type': cvType
            });
        }
    });
});

// Optional: Add keyboard navigation (Accessibility)
const cvButton = document.querySelector('.cv-btn');
const cvDropdown = document.querySelector('.cv-dropdown');

if (cvButton && cvDropdown) {
    cvButton.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            cvDropdown.classList.toggle('active');
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            cvDropdown.classList.remove('active');
        }
    });
}