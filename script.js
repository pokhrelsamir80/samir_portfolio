/* ============================================================
   SCRIPT.JS  —  JavaScript for Samir Pokhrel's Portfolio
   Features included:
     1. Dark Mode Toggle
     2. Animated Counters
     3. Scroll To Top Button
     4. Contact Form Validation
     5. Mobile Navigation Toggle
     6. Active Navigation Highlight
     7. Animated Skill Progress Bars
   The code is kept simple and beginner-friendly.
   ============================================================ */

/* Wait until the whole page (HTML) is loaded before running JS */
document.addEventListener("DOMContentLoaded", function () {

  /* ==========================================================
     1. DARK MODE TOGGLE
     Clicking the moon/sun button adds or removes the
     "dark-mode" class on the <body>. We also save the choice
     in localStorage so it is remembered next time.
     ========================================================== */
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  // Load the saved theme when the page opens
  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    if (themeToggle) themeToggle.textContent = "☀️";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      body.classList.toggle("dark-mode");

      // Change the icon and save the choice
      if (body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
        localStorage.setItem("theme", "dark");
      } else {
        themeToggle.textContent = "🌙";
        localStorage.setItem("theme", "light");
      }
    });
  }


  /* ==========================================================
     2. MOBILE NAVIGATION TOGGLE
     The hamburger button opens/closes the menu on phones.
     ========================================================== */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });

    // Close the menu after clicking a link (nice on mobile)
    const links = navLinks.querySelectorAll("a");
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
      });
    });
  }


  /* ==========================================================
     3. ACTIVE NAVIGATION HIGHLIGHT
     Finds the current page name from the URL and adds the
     "active" class to the matching navigation link.
     ========================================================== */
  // Get the file name, e.g. "about.html". Default to index.html.
  let currentPage = window.location.pathname.split("/").pop();
  if (currentPage === "") currentPage = "index.html";

  const allNavLinks = document.querySelectorAll(".nav-links a");
  allNavLinks.forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });


  /* ==========================================================
     4. ANIMATED COUNTERS
     Counts numbers from 0 up to a target value.
     The target is stored in a "data-target" attribute.
     ========================================================== */
  const counters = document.querySelectorAll(".stat-number");

  function animateCounter(counter) {
    const target = Number(counter.getAttribute("data-target"));
    const suffix = counter.getAttribute("data-suffix") || ""; // e.g. "+"
    let count = 0;
    const steps = 60;                       // how many small steps
    const increment = target / steps;       // how much to add each step

    const timer = setInterval(function () {
      count += increment;
      if (count >= target) {
        counter.textContent = target + suffix;  // final exact value
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(count) + suffix;
      }
    }, 25);
  }

  /* Only start counting when the stats section is visible.
     IntersectionObserver tells us when an element scrolls
     into view. */
  if (counters.length > 0) {
    const statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statsObserver.unobserve(entry.target); // run only once
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
      statsObserver.observe(counter);
    });
  }


  /* ==========================================================
     5. ANIMATED SKILL PROGRESS BARS
     Each bar has a "data-percent" value. We set the width
     when the bar scrolls into view.
     ========================================================== */
  const progressFills = document.querySelectorAll(".progress-fill");

  if (progressFills.length > 0) {
    const barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const percent = entry.target.getAttribute("data-percent");
          entry.target.style.width = percent + "%";
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    progressFills.forEach(function (bar) {
      barObserver.observe(bar);
    });
  }


  /* ==========================================================
     6. SCROLL TO TOP BUTTON
     The button appears after scrolling down 300px.
     Clicking it scrolls smoothly back to the top.
     ========================================================== */
  const scrollBtn = document.getElementById("scrollTop");

  if (scrollBtn) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        scrollBtn.style.display = "block";
      } else {
        scrollBtn.style.display = "none";
      }
    });

    scrollBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }


  /* ==========================================================
     7. CONTACT FORM VALIDATION
     Checks that the name, email, subject and message are
     filled in correctly before "sending" the form.
     ========================================================== */
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();          // stop the page from reloading
      let isValid = true;

      // Helper function to show an error message
      function showError(id, message) {
        document.getElementById(id).textContent = message;
        isValid = false;
      }

      // Helper to clear an error message
      function clearError(id) {
        document.getElementById(id).textContent = "";
      }

      // Get the values typed by the user
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      // A simple pattern to check for a valid email address
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // --- Validate Full Name ---
      if (name === "") {
        showError("nameError", "Please enter your full name.");
      } else {
        clearError("nameError");
      }

      // --- Validate Email ---
      if (email === "") {
        showError("emailError", "Please enter your email.");
      } else if (!emailPattern.test(email)) {
        showError("emailError", "Please enter a valid email address.");
      } else {
        clearError("emailError");
      }

      // --- Validate Subject ---
      if (subject === "") {
        showError("subjectError", "Please enter a subject.");
      } else {
        clearError("subjectError");
      }

      // --- Validate Message ---
      if (message === "") {
        showError("messageError", "Please enter your message.");
      } else if (message.length < 10) {
        showError("messageError", "Message must be at least 10 characters.");
      } else {
        clearError("messageError");
      }

      // --- If everything is correct, show a success message ---
      if (isValid) {
        document.getElementById("formSuccess").style.display = "block";
        contactForm.reset();           // clear the form fields

        // Hide the success message after 4 seconds
        setTimeout(function () {
          document.getElementById("formSuccess").style.display = "none";
        }, 4000);
      }
    });
  }


  /* ==========================================================
     8. FOOTER YEAR
     Automatically shows the current year in the footer.
     ========================================================== */
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

});
