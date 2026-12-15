
/* =========================================
   NEXORA — INTERACTIVE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. Select Elements

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");

    const currentYear = document.getElementById("currentYear");


    // 2. Current Year

    currentYear.textContent = new Date().getFullYear();


    // 3. Mobile Menu

    function closeMenu() {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        document.body.classList.remove("menu-open");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        document.body.classList.toggle("menu-open", isOpen);

    });


    // Close Menu After Clicking a Link

    navItems.forEach(link => {

        link.addEventListener("click", () => {
            closeMenu();
        });

    });


    // Close Menu With Escape

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // Close Menu When Clicking Outside

    document.addEventListener("click", event => {

        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (
            navLinks.classList.contains("active") &&
            !clickedInsideMenu &&
            !clickedToggle
        ) {
            closeMenu();
        }

    });


    // 4. Header Scroll Effect

    function handleHeader() {

        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", handleHeader, {
        passive: true
    });

    handleHeader();


    // 5. Scroll Reveal Animation

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // 6. Active Navigation Link

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navItems.forEach(link => {

                            link.classList.remove("active");

                            if (
                                link.getAttribute("href") ===
                                `#${currentId}`
                            ) {
                                link.classList.add("active");
                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    // 7. Toast Notification

    let toastTimeout;

    function showToast(message) {

        toastMessage.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {

            toast.classList.remove("show");

        }, 3500);

    }


    // 8. Contact Form Validation

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        formStatus.textContent = "";
        formStatus.classList.remove("error");

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value;

        const message = document.getElementById("message").value.trim();


        // Check Name

        if (name.length < 2) {

            showFormError("Please enter a valid name.");

            return;

        }


        // Check Email

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showFormError("Please enter a valid email address.");

            return;

        }


        // Check Subject

        if (!subject) {

            showFormError("Please select a project type.");

            return;

        }


        // Check Message

        if (message.length < 10) {

            showFormError(
                "Your message must contain at least 10 characters."
            );

            return;

        }


        // Demo Submission

        console.log("NEXORA Contact Form Submission:");

        console.log({
            name: name,
            email: email,
            subject: subject,
            message: message
        });


        formStatus.textContent =
            "Demo successful! Your information passed validation.";

        formStatus.classList.remove("error");

        showToast("Your demo message is ready!");

        contactForm.reset();

    });


    // 9. Form Error Handler

    function showFormError(message) {

        formStatus.textContent = message;

        formStatus.classList.add("error");

        showToast(message);

    }


    // 10. Back To Top

    const backToTop = document.querySelector(".back-to-top");

    backToTop.addEventListener("click", event => {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 11. Welcome Message

    console.log(
        "%c NEXORA ",
        "background: linear-gradient(90deg,#9b6dff,#5d8dff); color:white; padding:10px; font-size:20px; font-weight:bold; border-radius:5px;"
    );

    console.log(
        "%c Welcome to our digital world.",
        "color:#a98bff; font-size:14px;"
    );

});
