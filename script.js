// DOM Elements
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const backToTopBtn = document.getElementById("backToTop");
const contactForm = document.getElementById("contactForm");
const videoPlaceholder = document.getElementById("highschoolVideo");

// Mobile Menu Toggle
mobileMenuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  mobileMenuBtn.innerHTML = navMenu.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Page Navigation System
function showPage(pageId) {
  // Hide all pages
  pages.forEach((page) => {
    page.classList.remove("active");
  });

  // Show selected page
  const activePage = document.getElementById(pageId);
  if (activePage) {
    activePage.classList.add("active");

    // Update active nav link
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${pageId}`) {
        link.classList.add("active");
      }
    });

    // Scroll to top of page
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Animate skill bars when skills page is shown
    if (pageId === "skills") {
      setTimeout(animateSkillBars, 300);
    }
  }
}

// Initialize page navigation
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const pageId = link.getAttribute("href").substring(1);
    showPage(pageId);
  });
});

// Animate Skill Bars
function animateSkillBars() {
  const skillLevels = document.querySelectorAll(".skill-level");
  skillLevels.forEach((level) => {
    const width = level.getAttribute("data-level") + "%";
    level.style.width = width;
  });
}

// Back to Top Button
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});

backToTopBtn.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// High School Video Simulation
if (videoPlaceholder) {
  videoPlaceholder.addEventListener("click", () => {
    videoPlaceholder.innerHTML = `
            <div class="video-playing">
                <i class="fas fa-play-circle"></i>
                <p>Playing High School Memories Video...</p>
                <p><small>(This would be an actual video in a real implementation)</small></p>
            </div>
        `;

    // Simulate video playing for 5 seconds
    setTimeout(() => {
      videoPlaceholder.innerHTML = `
                <i class="fas fa-graduation-cap"></i>
                <p>High School Memories Video</p>
                <p><small>(Click to play simulation)</small></p>
            `;
    }, 5000);
  });
}

// Contact Form Validation
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Reset error messages
    document.getElementById("nameError").style.display = "none";
    document.getElementById("emailError").style.display = "none";
    document.getElementById("messageError").style.display = "none";

    let isValid = true;

    // Validate name
    if (!name) {
      document.getElementById("nameError").textContent = "Name is required";
      document.getElementById("nameError").style.display = "block";
      isValid = false;
    }

    // Validate email
    if (!email) {
      document.getElementById("emailError").textContent = "Email is required";
      document.getElementById("emailError").style.display = "block";
      isValid = false;
    } else if (!isValidEmail(email)) {
      document.getElementById("emailError").textContent =
        "Please enter a valid email address";
      document.getElementById("emailError").style.display = "block";
      isValid = false;
    }

    // Validate message
    if (!message) {
      document.getElementById("messageError").textContent =
        "Message is required";
      document.getElementById("messageError").style.display = "block";
      isValid = false;
    } else if (message.length < 10) {
      document.getElementById("messageError").textContent =
        "Message must be at least 10 characters long";
      document.getElementById("messageError").style.display = "block";
      isValid = false;
    }

    // If form is valid, show success message
    if (isValid) {
      document.getElementById("successMessage").style.display = "flex";

      // Reset form
      contactForm.reset();

      // Hide success message after 5 seconds
      setTimeout(() => {
        document.getElementById("successMessage").style.display = "none";
      }, 5000);
    }
  });
}

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Only handle internal page links (not the page navigation)
    if (
      href !== "#home" &&
      href !== "#childhood" &&
      href !== "#education" &&
      href !== "#skills" &&
      href !== "#future" &&
      href !== "#contact"
    ) {
      e.preventDefault();

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    }
  });
});

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  // Show homepage by default
  showPage("home");

  // Check URL hash on page load
  const hash = window.location.hash.substring(1);
  if (hash && document.getElementById(hash)) {
    showPage(hash);
  }
});

// GitHub Repository Link
const githubLink = document.querySelector(".github-link");
if (githubLink) {
  githubLink.addEventListener("click", function (e) {
    e.preventDefault();
    alert(
      "GitHub Repository: github.com/hannahwanja/portfolio\n\nThis is where all the code for this portfolio website is hosted.",
    );
    window.open("https://github.com/hannahwanja/portfolio", "_blank");
  });
}
// Dynamic Text Animation for Hero Section
function createDynamicText() {
  const dynamicText = document.getElementById("dynamic-text");
  const nameSpan = document.querySelector(".dynamic-name");

  if (!dynamicText || !nameSpan) return;

  // Original text
  const originalName = "Hannah Waiyego Wanja";

  // Text variations for animation
  const textVariations = [
    "Hannah Waiyego Wanja",
    "a Software Engineer",
    "a Cybersecurity Student",
    "a Problem Solver",
    "an Entrepreneur",
    "a Dream Chaser",
  ];

  let currentIndex = 0;
  let isDeleting = false;
  let charIndex = 0;
  let typingSpeed = 100;

  function typeWriter() {
    const currentText = textVariations[currentIndex];

    if (!isDeleting) {
      // Typing effect
      nameSpan.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;

      if (charIndex === currentText.length) {
        // Pause at the end of typing
        isDeleting = true;
        typingSpeed = 1500; // Pause for 1.5 seconds
      }
    } else {
      // Deleting effect
      nameSpan.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;

      if (charIndex === 0) {
        // Move to next text variation
        isDeleting = false;
        currentIndex = (currentIndex + 1) % textVariations.length;
      }
    }

    setTimeout(typeWriter, typingSpeed);
  }

  // Start animation after 1 second
  setTimeout(typeWriter, 1000);
}

// Initialize dynamic text when page loads
document.addEventListener("DOMContentLoaded", function () {
  createDynamicText();
});
