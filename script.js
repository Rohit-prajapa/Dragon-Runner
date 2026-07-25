// =====================================
// GAME VARIABLES
// =====================================

let score = 0;
let cross = true;
let gameEnded = false;


// =====================================
// ELEMENTS
// =====================================

const dino = document.querySelector(".dino");
const obstacle = document.querySelector(".obstacle");
const gameOver = document.querySelector(".gameOver");
const scoreCont = document.querySelector("#scoreCont");


// =====================================
// AUDIO
// =====================================

const audio = new Audio("music.mp3");
const audioGo = new Audio("gameover.mp3");

audio.loop = true;
audio.volume = 0.5;

audioGo.volume = 0.7;


// =====================================
// START MUSIC
// =====================================

function startMusic() {

    if (audio.paused && !gameEnded) {

        audio.play().catch(() => {
            // Browser may block autoplay
        });
    }
}


// =====================================
// KEYBOARD CONTROLS
// =====================================

document.addEventListener("keydown", function (e) {

    // Prevent browser scrolling with arrow keys
    if (
        e.key === "ArrowUp" ||
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight"
    ) {
        e.preventDefault();
    }


    // Start music after user interaction
    startMusic();


    // Restart game
    if (gameEnded && e.key.toLowerCase() === "r") {
        location.reload();
        return;
    }


    // No movement after game over
    if (gameEnded) {
        return;
    }


    // =====================================
    // UP ARROW - JUMP
    // =====================================

    if (e.key === "ArrowUp") {

        if (!dino.classList.contains("animateDino")) {

            dino.classList.add("animateDino");

            setTimeout(() => {

                dino.classList.remove("animateDino");

            }, 600);
        }
    }


    // =====================================
    // RIGHT ARROW
    // =====================================

    if (e.key === "ArrowRight") {

        const dinoX = dino.offsetLeft;

        const maximumX =
            window.innerWidth - dino.offsetWidth;

        const newX =
            Math.min(dinoX + 40, maximumX);

        dino.style.left = newX + "px";
    }


    // =====================================
    // LEFT ARROW
    // =====================================

    if (e.key === "ArrowLeft") {

        const dinoX = dino.offsetLeft;

        const newX =
            Math.max(dinoX - 40, 0);

        dino.style.left = newX + "px";
    }

});


// =====================================
// GAME LOOP
// =====================================

const gameLoop = setInterval(function () {

    if (gameEnded) {
        return;
    }


    // Get actual positions
    const dinoRect =
        dino.getBoundingClientRect();

    const obstacleRect =
        obstacle.getBoundingClientRect();


    // =====================================
    // COLLISION DETECTION
    // =====================================

    /*
       Small margins are added because
       JPG/PNG images may contain empty
       transparent/background space.
    */

    const collision =

        dinoRect.right - 40 >
        obstacleRect.left + 20 &&

        dinoRect.left + 40 <
        obstacleRect.right - 20 &&

        dinoRect.bottom - 20 >
        obstacleRect.top + 20 &&

        dinoRect.top + 20 <
        obstacleRect.bottom - 10;


    // =====================================
    // GAME OVER
    // =====================================

    if (collision) {

        endGame();

        return;
    }


    // =====================================
    // SCORE
    // =====================================

    /*
       Dino gets one point when the
       obstacle completely passes it.
    */

    if (
        obstacleRect.right < dinoRect.left &&
        cross
    ) {

        score++;

        updateScore();

        cross = false;


        // Increase obstacle speed
        increaseSpeed();
    }


    /*
       Reset cross when obstacle goes
       back to the right side.
    */

    if (
        obstacleRect.left >
        dinoRect.right + 200
    ) {

        cross = true;
    }

}, 30);


// =====================================
// END GAME
// =====================================

function endGame() {

    gameEnded = true;

    // Show Game Over
    gameOver.style.visibility = "visible";


    // Stop obstacle exactly where it collided
    const obstaclePosition =
        obstacle.getBoundingClientRect();

    obstacle.classList.remove("obstacleAni");

    obstacle.style.left =
        obstaclePosition.left + "px";


    // Stop background music
    audio.pause();
    audio.currentTime = 0;


    // Game Over sound
    audioGo.currentTime = 0;

    audioGo.play().catch(() => {});


    // Stop game loop
    clearInterval(gameLoop);
}


// =====================================
// UPDATE SCORE
// =====================================

function updateScore() {

    scoreCont.innerText =
        "Your Score: " + score;
}


// =====================================
// INCREASE SPEED
// =====================================

function increaseSpeed() {

    const currentStyle =
        window.getComputedStyle(obstacle);

    const currentDuration =
        parseFloat(
            currentStyle.animationDuration
        );


    // Make obstacle faster
    const newDuration =
        Math.max(currentDuration - 0.04, 1);


    obstacle.style.animationDuration =
        newDuration + "s";
}