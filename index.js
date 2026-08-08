const chargeSound = new Audio("deltarune-intro-sound.mp3");

document.addEventListener("keydown", function(event) {
    chargeSound.currentTime = 0;
    chargeSound.play();

    console.log("Pressed:", event.key);
});

const transition = document.getElementById("transition");
const content = document.getElementById("content");
const clickSound = new Audio("click.mp3");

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
        window.location.href = "first.html";
    }, 3700);

});



