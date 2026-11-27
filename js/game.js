let canvas;
let world;
let keyboard = new Keyboard();
let soundManager = new SoundManager();

const keyMapping = {
    ArrowRight: "RIGHT",
    ArrowLeft: "LEFT",
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    Space: "SPACE",
    KeyD: "D"
};

function init() {
    canvas = document.getElementById("canvas");
    world = new World(canvas, keyboard);
}

window.addEventListener("keydown", handleKeyDown);
window.addEventListener("keyup", handleKeyUp);

function handleKeyDown(event) {
    let key = keyMapping[event.code];

    if (!key || !world || world.gameOver) return;

    event.preventDefault();

    keyboard[key] = true;

    if (key === "D" && !event.repeat) {
        world.checkThrowObjects();
    }
}

function handleKeyUp(event) {
    let key = keyMapping[event.code];

    if (key) {
        keyboard[key] = false;
    }
}