/**
 * Initializes the touch controls and assigns their corresponding keyboard keys.
 */
function initTouchControls() {
    bindTouchButton("touch-left", "LEFT");
    bindTouchButton("touch-right", "RIGHT");
    bindTouchButton("touch-jump", "SPACE");
    bindTouchButton("touch-throw", "D");
}

/**
 * Registers pointer events for pressing and releasing a touch button.
 */
function bindTouchButton(id, key) {
    let button = document.getElementById(id);

    button.addEventListener("pointerdown", event => {
        pressTouchButton(event, button, key);
    });

    let releaseEvents = [
        "pointerup",
        "pointercancel",
        "lostpointercapture"
    ];

    releaseEvents.forEach(eventName => {
        button.addEventListener(eventName, () => {
            releaseTouchButton(button, key);
        });
    });
}

/**
 * Activates the corresponding keyboard state and handles egg throwing.
 */
function pressTouchButton(event, button, key) {
    event.preventDefault();

    button.setPointerCapture(event.pointerId);

    keyboard[key] = true;
    button.classList.add("pressed");

    if (key === "D" && world && !world.gameOver) {
        world.checkThrowObjects();
    }
}

/**
 * Resets the keyboard state and removes the button's pressed appearance.
 */
function releaseTouchButton(button, key) {
    keyboard[key] = false;
    button.classList.remove("pressed");
}