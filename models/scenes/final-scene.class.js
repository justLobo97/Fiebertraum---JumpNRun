/**
 * Manages the final dialogue scene and displays the victory screen.
 */
class FinalScene extends Scene {

    trump;

    targetX = 0;
    spawnDistance = 200;
    stopDistance = 250;

    fallbackTime = 3000;
    dialogueDelay = 800;
    victoryDelay = 1000;

    dialogueActive = false;
    aliceSpeaking = false;
    trumpDialogueStarted = false;

    aliceDialogueBox = new DialogueBox("ALICE");

    dialogue = [
        "THAT WAS NOT A PLEASURE DAY FOR YOU!"
    ];

    aliceDialogue = [
        "ICH LASSE MIR NICHT MEIN SCHNITZEL WEGNEHMEN !",
        "NIEMAND GEHT AN MEIN SCHNITZEL"
    ];

    /**
     * Initializes the final scene with Donald as the first speaker.
     */
    constructor(world) {
        super(world, "DONALD");
    }

    /**
     * Starts the final scene and spawns Trump.
     */
    start() {
        if (this.started) return;

        super.start();

        this.spawnTrump();
    }

    /**
     * Ends the final scene and displays the victory screen after a delay.
     */
    finish() {
        if (this.finished) return;

        super.end();

        this.dialogueActive = false;
        this.restoreBackgroundSounds();

        setTimeout(() => {
            this.showVictoryScreen();
        }, this.victoryDelay);
    }

    /**
     * Spawns Trump outside the visible screen and sets his target position.
     */
    spawnTrump() {
        let screenRight =
            -this.world.camera_x + this.world.canvas.width;

        this.trump = new Trump(screenRight + this.spawnDistance);
        this.targetX = this.world.character.x + this.stopDistance;
    }

    /**
     * Updates Trump's movement and starts the dialogue when he reaches his target.
     */
    update() {
        if (!this.active || this.dialogueActive) return;
        if (this.trumpDialogueStarted) return;

        if (this.trump.walkTo(this.targetX)) {
            this.trumpDialogueStarted = true;
            this.startDialogue();
        }
    }

    /**
     * Starts Trump's dialogue and reduces the background sound volumes.
     */
    startDialogue() {
        this.dialogueActive = true;

        this.lowerBackgroundSounds();
        this.playSpeech();
    }

    /**
     * Starts Alice's dialogue after a short delay.
     */
    startAliceDialogue() {
        this.dialogueActive = false;

        setTimeout(() => {
            this.aliceSpeaking = true;
            this.dialogueActive = true;

            this.playAliceSpeech();
        }, this.dialogueDelay);
    }

    /**
     * Plays Trump's speech and starts Alice's dialogue when it finishes.
     */
    playSpeech() {
        soundManager.playSpeech(
            "trumpFinal",
            () => this.startAliceDialogue(),
            this.fallbackTime,
            1
        );
    }

    /**
     * Plays Alice's speech and finishes the scene when it ends.
     */
    playAliceSpeech() {
        soundManager.playSpeech(
            "aliceFinal",
            () => this.finish(),
            this.fallbackTime,
            1
        );
    }

    /**
     * Reduces the boss music and rain volume during dialogue.
     */
    lowerBackgroundSounds() {
        soundManager.sounds.endbossMusic.volume = 0.03;
        soundManager.sounds.rain.volume = 0.02;
    }

    /**
     * Restores the boss music volume and stops the rain sound.
     */
    restoreBackgroundSounds() {
        soundManager.sounds.endbossMusic.volume =
            soundManager.masterVolume;

        soundManager.stop("rain");
    }

    /**
     * Displays the victory screen and hides the touch controls and sound button.
     */
    showVictoryScreen() {
        document.getElementById("victory-screen")
            .classList.remove("hidden");

        document.getElementById("touch-controls")
            .classList.add("hidden");

        document.getElementById("ingame-sound-button")
            .classList.add("hidden");
    }

    /**
     * Draws Trump and the currently active dialogue.
     */
    draw(ctx) {
        if (!this.started || !this.trump) return;

        this.drawTrump(ctx);

        if (this.dialogueActive) {
            this.drawDialogue(ctx);
        }
    }

    /**
     * Draws Trump's mirrored image relative to the camera position.
     */
    drawTrump(ctx) {
        ctx.save();

        ctx.translate(this.world.camera_x, 0);
        ctx.translate(this.trump.x + this.trump.width, 0);
        ctx.scale(-1, 1);

        ctx.drawImage(
            this.trump.img,
            0,
            this.trump.y,
            this.trump.width,
            this.trump.height
        );

        ctx.restore();
    }

    /**
     * Draws the dialogue box of the currently speaking character.
     */
    drawDialogue(ctx) {
        if (this.aliceSpeaking) {
            this.aliceDialogueBox.draw(ctx, this.aliceDialogue);
        } else {
            this.dialogueBox.draw(ctx, this.dialogue);
        }
    }
}