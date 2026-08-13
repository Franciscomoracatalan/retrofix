// =====================================================
// RETROFIX - JAVASCRIPT
// =====================================================


// ================================
// MENÚ MOBILE
// ================================

const menuButton = document.getElementById("menuButton");
const navbar = document.getElementById("navbar");

if (menuButton) {

    menuButton.addEventListener("click", () => {

        navbar.classList.toggle("active");

        const icon = menuButton.querySelector("i");

        if (navbar.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

}


// ================================
// CERRAR MENÚ AL HACER CLICK
// ================================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuButton.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


// ================================
// FAQ
// ================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        const isActive = item.classList.contains("active");

        faqItems.forEach(otherItem => {
            otherItem.classList.remove("active");

            const answer =
                otherItem.querySelector(".faq-answer");

            answer.style.maxHeight = null;
        });


        if (!isActive) {

            item.classList.add("active");

            const answer =
                item.querySelector(".faq-answer");

            answer.style.maxHeight =
                answer.scrollHeight + "px";
        }

    });

});


// ================================
// AÑO AUTOMÁTICO
// ================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ================================
// WHATSAPP
// ================================

const whatsappButton =
    document.getElementById("whatsappButton");

if (whatsappButton) {

    whatsappButton.addEventListener("click", (event) => {

        event.preventDefault();

        /*
         * CAMBIA ESTE NÚMERO POR EL TUYO.
         *
         * Chile:
         * 569XXXXXXXX
         */

        const phone = "56996589799";

        const message =
            "Hola RetroFix 👋🎮 Quiero consultar por el mantenimiento de mi consola.";

        const url =
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank");

    });

}


// ================================
// FORMULARIO
// ================================

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const consoleType =
            document.getElementById("console").value;

        const message =
            document.getElementById("message").value.trim();


        if (!name || !consoleType || !message) {

            alert(
                "Por favor completa todos los campos."
            );

            return;
        }


        /*
         * CAMBIA ESTE NÚMERO POR EL TUYO.
         */

        const phone = "56996589799";


        const whatsappMessage =
            `Hola RetroFix 👋🎮

Nombre: ${name}

Consola: ${consoleType}

Problema:
${message}`;


        const url =
            `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;


        window.open(url, "_blank");

    });

}


// ================================
// ANIMACIÓN AL HACER SCROLL
// ================================

const animatedElements =
    document.querySelectorAll(
        ".service-card, .console-item, .price-card, .process-step"
    );


const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.12
    }
);


animatedElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(element);

});
// =====================================================
// GALERÍA / LIGHTBOX
// =====================================================

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const lightboxClose =
    document.getElementById("lightboxClose");

const galleryButtons =
    document.querySelectorAll(".gallery-open");


galleryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const image =
            button.getAttribute("data-image");

        const title =
            button.getAttribute("data-title");

        lightboxImage.src = image;

        lightboxImage.alt = title;

        lightboxTitle.textContent = title;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


lightboxClose.addEventListener(
    "click",
    closeLightbox
);


lightbox.addEventListener(
    "click",
    (event) => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    }
);


document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            lightbox.classList.contains("active")
        ) {

            closeLightbox();

        }

    }
);