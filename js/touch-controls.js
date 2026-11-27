function initTouchControls() {
    bindTouchButton("touch-left", "LEFT");
    bindTouchButton("touch-right", "RIGHT");
    bindTouchButton("touch-jump", "SPACE");
    bindTouchButton("touch-throw", "D");
}

function bindTouchButton(id, key) {
    let button = document.getElementById(id);

    button.addEventListener("pointerdown", event => {
        event.preventDefault();

        button.setPointerCapture(event.pointerId);

        keyboard[key] = true;
        button.classList.add("pressed");

        if (key === "D" && world && !world.gameOver) {
            world.checkThrowObjects();
        }
    });

    button.addEventListener("pointerup", () => {
        releaseTouchButton(button, key);
    });

    button.addEventListener("pointercancel", () => {
        releaseTouchButton(button, key);
    });

    button.addEventListener("lostpointercapture", () => {
        releaseTouchButton(button, key);
    });
}

function releaseTouchButton(button, key) {
    keyboard[key] = false;
    button.classList.remove("pressed");
}