
// ===============================
// 1. ELEMENTS
// ===============================

const arrow = document.getElementById("arrow");
const heart = document.getElementById("heartTarget");

const mainPage = document.getElementById("mainPage");
const birthdayPage = document.getElementById("birthdayPage");
const treePage = document.getElementById("treePage");
const cakePage = document.getElementById("cakePage");

const candles = document.getElementById("candles");
const blowHint = document.getElementById("blowHint");
const cake = document.querySelector("#cakePage .cake");


// ===============================
// 2. ARROW ANIMATION
// ===============================

let startX = 0;
let pullX = 0;
let dragging = false;
let launched = false;

if (arrow && heart) {
    arrow.style.cursor = "grab";
    arrow.style.touchAction = "none";

    arrow.addEventListener("pointerdown", function(e) {
        if (launched) return;

        dragging = true;
        startX = e.clientX;
        pullX = 0;
        arrow.style.transition = "none";

        arrow.setPointerCapture(e.pointerId);
    });

    arrow.addEventListener("pointermove", function(e) {
        if (!dragging || launched) return;

        const movement = e.clientX - startX;
        pullX = Math.max(-110, Math.min(0, movement));
        arrow.style.transform = `translateX(${pullX}px)`;
    });

    function releaseArrow() {
        if (!dragging || launched) return;

        dragging = false;

        if (pullX <= -40) {
            launched = true;

            const arrowRect = arrow.getBoundingClientRect();
            const heartRect = heart.getBoundingClientRect();

            const distance =
                heartRect.left + heartRect.width / 2 - arrowRect.right;

            arrow.style.transition = "transform 0.45s ease-in";
            arrow.style.transform =
                `translateX(${pullX + distance + 10}px)`;

            setTimeout(() => heart.classList.add("open"), 450);

            setTimeout(() => {
                mainPage.style.display = "none";
                birthdayPage.style.display = "flex";
            }, 1400);
        } else {
            arrow.style.transition = "transform 0.3s ease";
            arrow.style.transform = "translateX(0)";
        }
    }

    arrow.addEventListener("pointerup", releaseArrow);
    arrow.addEventListener("pointercancel", releaseArrow);
}


// ===============================
// 3. BIRTHDAY PAGE TO TREE PAGE
// ===============================

function showTree() {
    birthdayPage.style.display = "none";
    treePage.style.display = "flex";

    const hint = document.getElementById("clickHint");

    if (hint) {
        hint.style.opacity = "0";
        setTimeout(() => {
            hint.style.opacity = "1";
        }, 4000);
    }

    setTimeout(() => {
        treePage.addEventListener("click", showCake, {
            once: true
        });
    }, 4000);
}


// ===============================
// 4. TREE PAGE TO CAKE PAGE
// ===============================

function showCake() {
    treePage.style.display = "none";
    cakePage.style.display = "flex";
}


// ===============================
// 5. CANDLE ANIMATION
// ===============================

if (candles && cakePage) {
    candles.addEventListener("click", function(e) {
        e.stopPropagation();

        if (cakePage.classList.contains("blown")) return;

        cakePage.classList.add("blown");

        if (blowHint) {
            blowHint.textContent =
                "Swipe from top to bottom to cut the cake! ❤️";
        }
    });
}


// ===============================
// 6. CAKE CUTTING BY VERTICAL SWIPE
// ===============================

if (cake && cakePage) {
    cake.style.touchAction = "none";

    let cutStartX = 0;
    let cutStartY = 0;
    let cutting = false;

    cake.addEventListener("pointerdown", function(e) {
        if (!cakePage.classList.contains("blown")) return;
        if (cakePage.classList.contains("cut")) return;

        const rect = cake.getBoundingClientRect();

        cutStartX = e.clientX - rect.left;
        cutStartY = e.clientY - rect.top;

        cutting = true;
        cake.setPointerCapture(e.pointerId);
    });

    cake.addEventListener("pointerup", function(e) {
        if (!cutting) return;
        cutting = false;

        if (!cakePage.classList.contains("blown")) return;
        if (cakePage.classList.contains("cut")) return;

        const rect = cake.getBoundingClientRect();

        const endX = e.clientX - rect.left;
        const endY = e.clientY - rect.top;

        const verticalDistance = endY - cutStartY;
        const horizontalDistance = Math.abs(endX - cutStartX);

        // Swipe must be downward and mostly vertical
        if (verticalDistance < 100 || horizontalDistance > 65) return;

        cakePage.classList.add("cut");
        setTimeout(() => {
    cakePage.style.display = "none";
    document.getElementById("balloonPage").style.display = "flex";
}, 2000);

        // Create vertical cutting line
        const line = document.createElement("div");
        line.className = "cut-line";

        line.style.left = ((cutStartX + endX) / 2) + "px";
        line.style.top = cutStartY + "px";
        line.style.height = verticalDistance + "px";

        cake.appendChild(line);

        // Split each cake layer into left and right pieces
        const layers = cake.querySelectorAll(
            ".cake-top, .cake-middle, .cake-bottom"
        );

        layers.forEach(layer => {
            const leftHalf = layer.cloneNode(true);
            const rightHalf = layer.cloneNode(true);

            leftHalf.classList.add("cut-left");
            rightHalf.classList.add("cut-right");

            leftHalf.style.clipPath = "inset(0 50% 0 0)";
            rightHalf.style.clipPath = "inset(0 0 0 50%)";

            cake.appendChild(leftHalf);
            cake.appendChild(rightHalf);

            layer.style.visibility = "hidden";
        });

        if (blowHint) {
            blowHint.textContent =
                "Cake Cut! Happy Birthday Divyanshi ❤️";
        }
    });

    cake.addEventListener("pointercancel", function() {
        cutting = false;
    });
}
// BALLOON POP FUNCTION

let poppedCount = 0;

function popBalloon(balloon) {

    if (balloon.classList.contains("popped")) return;

    balloon.classList.add("popped");
    poppedCount++;

    if (poppedCount === 4) {

        document.getElementById("balloonFinal").textContent =
            "Happy Birthday Divyanshi! ❤️🎂";

        document.querySelector(".keep-going").style.display = "block";
    }
}


// NEXT PAGE FUNCTION

function showNextPage() {

    const balloonPage = document.getElementById("balloonPage");
    const nextPage = document.getElementById("nextPage");

    if (!nextPage) {
        alert("Next page abhi create nahi hua!");
        return;
    }

    balloonPage.style.display = "none";
    nextPage.style.display = "flex";
}
function showFinalPage() {
    const nextPage = document.getElementById("nextPage");
    const finalPage = document.getElementById("finalPage");

    if (!finalPage) {
        alert("Final page abhi create nahi hua hai!");
        return;
    }

    nextPage.style.display = "none";
    finalPage.style.display = "flex";
}
// OPEN THE ENVELOPE
function openLetter(event) {
    event.stopPropagation();

    const envelope = document.getElementById("envelope");
    const hint = document.getElementById("finalClickHint");

    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    setTimeout(() => {
        hint.style.display = "block";
    }, 1200);
}


const finalPage = document.getElementById("finalPage");
const finalHint = document.getElementById("finalClickHint");
const videoPage = document.getElementById("videoPage");

if (finalHint && finalPage && videoPage) {
    finalHint.addEventListener("click", function () {
        finalPage.style.display = "none";
        videoPage.style.display = "flex";

        const video = document.getElementById("birthdayVideo");
        if (video) {
            video.play().catch(() => {});
        }
    });
}