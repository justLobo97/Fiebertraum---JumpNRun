/**
 * Base class for dialogue scenes and scene state management.
 */
class Scene {

    world;

    started = false;
    active = false;
    finished = false;

    dialogueBox;
    dialogue = [];

    /**
     * Initializes the scene and creates a dialogue box for the speaker.
     */
    constructor(world, name) {
        this.world = world;
        this.dialogueBox = new DialogueBox(name);
    }

    /**
     * Activates the scene and hides the touch controls.
     */
    start() {
        this.started = true;
        this.active = true;
        toggleTouchControls(false);
    }

    /**
     * Ends the scene and restores the touch controls.
     */
    end() {
        this.active = false;
        this.finished = true;
        toggleTouchControls(true);
    }

    /**
     * Draws the dialogue box while the scene is active.
     */
    draw(ctx) {
        if (!this.active) return;

        this.dialogueBox.draw(ctx, this.dialogue);
    }
}