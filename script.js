const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const menuIsOpen = navLinks.classList.contains("show");
    menuToggle.setAttribute("aria-expanded", menuIsOpen);

    if (menuIsOpen) {
        menuToggle.innerHTML = 'Close <span>×</span>';
    } else {
        menuToggle.innerHTML = 'Menu <span>＋</span>';
    }
});

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = 'Menu <span>＋</span>';
    });
});

const menuPageButtons = document.querySelectorAll(".menu-page-button");

function closeLightbox() {
    const lightbox = document.querySelector(".menu-lightbox");

    if (lightbox) {
        lightbox.remove();
    }
}

menuPageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        closeLightbox();

        const lightbox = document.createElement("div");
        lightbox.classList.add("menu-lightbox");
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-label", "Menu page, enlarged");

        const bigImage = document.createElement("img");
        bigImage.setAttribute("src", button.getAttribute("data-full"));
        bigImage.setAttribute("alt", button.getAttribute("data-alt"));

        const closeButton = document.createElement("button");
        closeButton.classList.add("menu-lightbox-close");
        closeButton.setAttribute("type", "button");
        closeButton.setAttribute("aria-label", "Close");
        closeButton.textContent = "×";

        lightbox.append(bigImage, closeButton);
        lightbox.addEventListener("click", closeLightbox);
        document.body.append(lightbox);
    });
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        closeLightbox();
    }
});
