/* =================================
   ELEMENTS
================================= */

const progress = document.querySelector(".timeline-progress");

const sections = document.querySelectorAll(".history-section");

const currentYear = document.getElementById("currentYear");



/* =================================
   YEARS
================================= */

const years = [
    1800,
    1868,
    1919,
    1947,
    1991,
    2017,
    2024,
    2026
];



/* =================================
   SCROLL FUNCTION
================================= */

function updateTimeline() {

    /*
        How far has the user scrolled?

        0 = top
        1 = bottom
    */

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight
        - window.innerHeight;

    let scrollProgress =
        scrollTop / documentHeight;


    /*
        Prevent values outside
        0 - 1
    */

    scrollProgress =
        Math.max(
            0,
            Math.min(
                1,
                scrollProgress
            )
        );


    /* =================================
       MOVE TIMELINE CIRCLE
    ================================= */

    const timelineHeight =
        document.querySelector(".timeline").clientHeight;


    const circleHeight =
        progress.clientHeight;


    const movement =
        scrollProgress *
        (timelineHeight - circleHeight);


    progress.style.transform =
        `translateY(${movement}px)`;



    /* =================================
       FIND CURRENT SECTION
    ================================= */

    let currentSection = 0;

    sections.forEach((section, index) => {

        const rect =
            section.getBoundingClientRect();

        /*
            If the center of the section
            is above the middle of the screen,
            we've reached that section.
        */

        if (
            rect.top <
            window.innerHeight * 0.5
        ) {

            currentSection = index;

        }

    });


    /* =================================
       UPDATE YEAR
    ================================= */

    currentYear.textContent =
        years[currentSection];



    /* =================================
       FADE HISTORY SECTIONS
    ================================= */

    sections.forEach(section => {

        const rect =
            section.getBoundingClientRect();


        const sectionMiddle =
            rect.top +
            rect.height / 2;


        const screenMiddle =
            window.innerHeight / 2;


        const distance =
            Math.abs(
                sectionMiddle -
                screenMiddle
            );


        /*
            Show sections when
            they are near the center.
        */

        if (
            distance <
            window.innerHeight * 0.65
        ) {

            section.classList.add(
                "visible"
            );

        }

    });

}



/* =================================
   LISTEN FOR SCROLL
================================= */

window.addEventListener(
    "scroll",
    updateTimeline
);



/* =================================
   INITIALIZE
================================= */

updateTimeline();

const transition = document.getElementById("transition");
const content = document.getElementById("content");
const clickSound = new Audio("gaster-vanish.mp3");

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
        window.location.href = "second.html";
    }, 3000); 

});