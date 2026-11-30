let soundEnabled = true;
let gameStarted = false;

/**
 * Starts the game, initializes the controls and plays the background music.
 */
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

/**
 * Reloads the page to return to the main menu.
 */
function returnToMenu() {
    location.reload();
}

/**
 * Hides the main menu buttons and displays the selected menu page.
 */
function showMenuPage(page) {
    document.getElementById("menu-buttons").classList.add("hidden");
    document.getElementById(page).classList.remove("hidden");
}

/**
 * Hides all menu pages and displays the main menu buttons.
 */
function backToMenu() {
    document.getElementById("controls").classList.add("hidden");
    document.getElementById("about").classList.add("hidden");
    document.getElementById("impressum").classList.add("hidden");
    document.getElementById("menu-buttons").classList.remove("hidden");
}

/**
 * Toggles all game sounds and updates both sound buttons.
 */
function toggleSound() {
    soundEnabled = !soundEnabled;

    soundManager.setMuted(!soundEnabled);

    document.getElementById("sound-button").innerText =
        soundEnabled ? "SOUND: ON" : "SOUND: OFF";

    document.getElementById("ingame-sound-button").innerText =
        soundEnabled ? "🔊" : "🔇";
}

/**
 * Shows or hides the touch controls based on the visibility state.
 */
function toggleTouchControls(visible) {
    document.getElementById("touch-controls")
        .classList.toggle("hidden", !visible);
}