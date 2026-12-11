
/* ==========================================
   NEW LOOK SUITS & SAREES
   JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    const menuOverlay = document.getElementById("menuOverlay");

    const year = document.getElementById("year");

    /* ======================================
       MOBILE MENU
    ====================================== */

    if (menuToggle && navLinks && menuOverlay) {

        /* OPEN MENU */

        function openMenu() {

            menuToggle.classList.add("active");

            navLinks.classList.add("active");

            menuOverlay.classList.add("active");

            document.body.classList.add("menu-open");

            menuToggle.setAttribute(
                "aria-expanded",
                "true"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Close menu"
            );

        }

        /* CLOSE MENU */

        function closeMenu() {

            menuToggle.classList.remove("active");

            navLinks.classList.remove("active");

            menuOverlay.classList.remove("active");

            document.body.classList.remove("menu-open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open menu"
            );

        }

        /* TOGGLE HAMBURGER MENU */

        menuToggle.addEventListener("click", function (event) {

            event.preventDefault();

            event.stopPropagation();

            if (navLinks.classList.contains("active")) {

                closeMenu();

            } else {

                openMenu();

            }

        });

        /* CLOSE WHEN CLICKING OVERLAY */

        menuOverlay.addEventListener("click", function () {

            closeMenu();

        });

        /* CLOSE WHEN CLICKING NAVIGATION LINK */

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                closeMenu();

            });

        });

        /* CLOSE WHEN CLICKING OUTSIDE */

        document.addEventListener("click", function (event) {

            if (

                !menuToggle.contains(event.target) &&

                !navLinks.contains(event.target) &&

                navLinks.classList.contains("active")

            ) {

                closeMenu();

            }

        });

        /* CLOSE WITH ESCAPE KEY */

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape" &&
                navLinks.classList.contains("active")) {

                closeMenu();

                menuToggle.focus();

            }

        });

        /* RESET MENU ON DESKTOP */

        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {

                closeMenu();

            }

        });

    } else {

        console.error("Mobile menu elements not found.");

    }

    /* ======================================
       AUTOMATIC COPYRIGHT YEAR
    ====================================== */

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    /* ======================================
       COLLECTION CLICK EVENTS

       RESERVED FOR FUTURE META PIXEL
       INTEGRATION
    ====================================== */

    const collectionCards =
        document.querySelectorAll(".collection-card");

    collectionCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const collectionName = card.dataset.collection;

            console.log("Collection selected:", collectionName);

            /*
               Meta Pixel collection tracking
               will be added here after configuration.
            */

        });

    });

    /* ======================================
       WHATSAPP CLICK EVENTS

       RESERVED FOR FUTURE META PIXEL
    ====================================== */

    const whatsappButtons =
        document.querySelectorAll(".whatsapp-contact");

    whatsappButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            console.log("WhatsApp contact selected");

            /*
               Meta Pixel contact event
               will be added here after configuration.
            */

        });

    });

});
