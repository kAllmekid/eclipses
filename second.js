const cards = Array.from(document.querySelectorAll(".card"));
const dots = Array.from(document.querySelectorAll(".dot"));

const leftButton = document.getElementById("leftButton");
const rightButton = document.getElementById("rightButton");
const audioClick = new Audio("tf2-button-click.mp3");

let currentSlide = 0;

/* -----------------------
   Update Slider
----------------------- */

function updateSlider() {

    cards.forEach((card, index) => {

        card.classList.remove("left", "active", "right");

        if (index < currentSlide) {
            card.classList.add("left");
        }
        else if (index === currentSlide) {
            card.classList.add("active");
        }
        else {
            card.classList.add("right");
        }

    });

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });

}

/* -----------------------
   Right Button
----------------------- */

rightButton.addEventListener("click", () => {

    if (currentSlide < cards.length - 1) {

        currentSlide++;

        updateSlider();
        audioClick.play();

    }

});

/* -----------------------
   Left Button
----------------------- */

leftButton.addEventListener("click", () => {

    if (currentSlide > 0) {

        currentSlide--;

        updateSlider();
        audioClick.play();

    }

});

/* -----------------------
   Keyboard Support
----------------------- */

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        rightButton.click();
        audioClick.play();

    }

    if (event.key === "ArrowLeft") {

        leftButton.click();
        audioClick.play();

    }

});

/* -----------------------
   Initialize
----------------------- */

updateSlider();

const transition = document.getElementById("transition");
const content = document.getElementById("content");
const clickSound = new Audio("weird-route-chapter-4-jingle.mp3");

let transitioning = false;

document.addEventListener("keydown", (event) => {

    if (event.code !== "Space") return;
    if (transitioning) return;
    transitioning = true;

    clickSound.play();

    // Fade page out
    content.classList.add("fade-out");

    // Start eclipse
    transition.classList.add("active");

    // Change page after animation
    setTimeout(() => {
        window.location.href = "third.html";
    }, 7000); 

});