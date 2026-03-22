let fan = document.getElementById("img");

let angle = 0;
let speed = 0;
let animationFrame = null;
let isStopping = false;

// Main rotation loop
function rotateFan() {
    angle += speed;
    fan.style.transform = `rotate(${angle}deg)`;
    animationFrame = requestAnimationFrame(rotateFan);
}

// Stops any ongoing animation loop
function stopAnimation() {
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }
}

// Starts the fan at a specific speed
function startFan(newSpeed) {
    stopAnimation();      // stop previous animation
    isStopping = false;   // cancel smooth stop
    speed = newSpeed;
    rotateFan();
}

// Smoothly decelerate to stop
function stopSmoothly() {
    stopAnimation();      // stop any existing animation
    isStopping = true;

    function slowDown() {
        if (!isStopping) return; // if speed button clicked, cancel slow down

        if (speed > 0.01) {
            speed *= 0.95; // reduce speed
            angle += speed;
            fan.style.transform = `rotate(${angle}deg)`;
            animationFrame = requestAnimationFrame(slowDown);
        } else {
            speed = 0;
            isStopping = false;
        }
    }

    slowDown();
}

// Button handlers
function myfunoff() {
    stopSmoothly();
}

function myfun1() {
    startFan(2); // slower
}

function myfun2() {
    startFan(5); // medium
}

function myfun3() {
    startFan(15); // fast
}
