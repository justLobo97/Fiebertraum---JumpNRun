
let soundEnabled = true;
let gameStarted = false;

function startGame() {
    if (gameStarted) return;

    gameStarted = true;

    document.getElementById("main-menu").classList.add("hidden");

    init();

    initTouchControls();

    document.getElementById("touch-controls")
        .classList.remove("hidden");

    
    world.backgroundMusic.loop = true;
    world.backgroundMusic.volume = 0.4;
    world.backgroundMusic.muted = !soundEnabled;

    world.backgroundMusic.play().catch(error => {
        console.log("Musik konnte nicht gestartet werden:", error);
    });
}

function showMenuPage(page) {
    document.getElementById("menu-buttons").classList.add("hidden");
    document.getElementById(page).classList.remove("hidden");
}

function backToMenu() {
    document.getElementById("controls").classList.add("hidden");
    document.getElementById("about").classList.add("hidden");
    document.getElementById("menu-buttons").classList.remove("hidden");
}

function toggleSound() {
    soundEnabled = !soundEnabled;

    document.getElementById("sound-button").innerText =
        soundEnabled ? "SOUND: ON" : "SOUND: OFF";

    if (typeof world !== "undefined" && world) {
        world.backgroundMusic.muted = !soundEnabled;
    }
}

function returnToMenu() {
    location.reload();
}