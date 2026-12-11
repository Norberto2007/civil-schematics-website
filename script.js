// CREATE THE IMAGE LIGHTBOX

const lightbox = document.createElement("div");

lightbox.classList.add("lightbox");

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close image">
        &times;
    </button>

    <img class="lightbox-image" src="" alt="">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const closeButton = lightbox.querySelector(".lightbox-close");

// FIND ALL PORTFOLIO IMAGES

const portfolioImages = document.querySelectorAll(".portfolio-image");

// MAKE IMAGES CLICKABLE

portfolioImages.forEach((image) => {

    image.style.cursor = "zoom-in";
    image.setAttribute("tabindex", "0");
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", "Expand " + image.alt);

    function openImage() {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";

        closeButton.focus();
    }

    image.addEventListener("click", openImage);

    image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openImage();
        }
    });

});

// CLOSE THE IMAGE

function closeImage() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

closeButton.addEventListener("click", closeImage);

// CLOSE WHEN CLICKING OUTSIDE THE IMAGE

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeImage();
    }

});

// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && lightbox.classList.contains("active")) {
        closeImage();
    }

});