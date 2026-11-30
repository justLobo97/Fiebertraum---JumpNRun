let soundEnabled = true;
let gameStarted = false;

function startGame() {
    if (gameStarted) return;

    gameStarted = true;

    document.getElementById("main-menu").classList.add("hidden");

    init();
    initTouchControls();
    document.getElementById("ingame-sound-button")
        .classList.remove("hidden");

    document.getElementById("touch-controls").classList.remove("hidden");

    soundManager.playLoop("backgroundMusic");
}

function returnToMenu() {
    location.reload();
}

function showMenuPage(page) {
    document.getElementById("menu-buttons").classList.add("hidden");
    document.getElementById(page).classList.remove("hidden");
}

function backToMenu() {
    document.getElementById("controls").classList.add("hidden");
    document.getElementById("about").classList.add("hidden");
    document.getElementById("impressum").classList.add("hidden");
    document.getElementById("menu-buttons").classList.remove("hidden");
}

function toggleSound() {
    soundEnabled = !soundEnabled;

    soundManager.setMuted(!soundEnabled);

    document.getElementById("sound-button").innerText =
        soundEnabled ? "SOUND: ON" : "SOUND: OFF";

    document.getElementById("ingame-sound-button").innerText =
        soundEnabled ? "🔊" : "🔇";
}

function toggleTouchControls(visible) {
    document.getElementById("touch-controls")
        .classList.toggle("hidden", !visible);
}