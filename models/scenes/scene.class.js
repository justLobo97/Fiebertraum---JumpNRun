class Scene {

    world;

    started = false;
    active = false;
    finished = false;

    dialogueBox;
    dialogue = [];

    constructor(world, name) {
        this.world = world;
        this.dialogueBox = new DialogueBox(name);
    }


    start() {
        this.started = true;
        this.active = true;
        toggleTouchControls(false);
    }

    end() {
        this.active = false;
        this.finished = true;
        toggleTouchControls(true);
    }

    draw(ctx) {
        if (!this.active) return;

        this.dialogueBox.draw(ctx, this.dialogue);
    }
}