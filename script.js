let audio = new Audio("Assassin's Creed 2 OST _ Jesper Kyd - Ezio's Family (Track 03) [FSVHx23ByhM].mp3");
let play = document.getElementById("play");
function playMusic() {
    audio.play(); 
}
play.addEventListener("click", playMusic);

let pause = document.getElementById("pause"); 
function pauseMusic() {
    audio.pause(); 
}
pause.addEventListener("click", pauseMusic);
const Planets = document.querySelectorAll(".btnn");
const display = document.getElementById("count");
let count = 0;
Planets.forEach((planet) => {
    planet.addEventListener("click", () => {
        count++;
        display.innerText = count;
        display.style.color = "#00d2ff";
        planet.style.transform = "scale(0.9)";
    });
});