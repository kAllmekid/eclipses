const transition = document.getElementById("transition");
const content = document.getElementById("content");
const clickSound = new Audio("weird-route-jingle.mp3");

let transitioning = false;

document.addEventListener("keydown", () => {

    if (transitioning) return;
    transitioning = true;

    clickSound.play();

    // Fade page out
    content.classList.add("fade-out");

    // Start eclipse
    transition.classList.add("active");

    // Change page after animation
    setTimeout(() => {
        window.location.href = "history.html";
    }, 1500);

});