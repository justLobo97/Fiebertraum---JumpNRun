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

    constructor(world) {
        super(world, "DONALD");
    }


    start() {
        if (this.started) return;

        super.start();

        this.spawnTrump();
    }

    finish() {
        if (this.finished) return;

        super.end();

        this.dialogueActive = false;
        this.restoreBackgroundSounds();

        setTimeout(() => {
            this.showVictoryScreen();
        }, this.victoryDelay);
    }

    spawnTrump() {
        let screenRight =
            -this.world.camera_x + this.world.canvas.width;

        this.trump = new Trump(screenRight + this.spawnDistance);
        this.targetX = this.world.character.x + this.stopDistance;
    }

    update() {
        if (!this.active || this.dialogueActive) return;
        if (this.trumpDialogueStarted) return;

        if (this.trump.walkTo(this.targetX)) {
            this.trumpDialogueStarted = true;
            this.startDialogue();
        }
    }

    startDialogue() {
        this.dialogueActive = true;

        this.lowerBackgroundSounds();
        this.playSpeech();
    }

    startAliceDialogue() {
        this.dialogueActive = false;

        setTimeout(() => {
            this.aliceSpeaking = true;
            this.dialogueActive = true;

            this.playAliceSpeech();
        }, this.dialogueDelay);
    }

    playSpeech() {
        soundManager.playSpeech(
            "trumpFinal",
            () => this.startAliceDialogue(),
            this.fallbackTime,
            1
        );
    }

    playAliceSpeech() {
        soundManager.playSpeech(
            "aliceFinal",
            () => this.finish(),
            this.fallbackTime,
            1
        );
    }

    lowerBackgroundSounds() {
        soundManager.sounds.endbossMusic.volume = 0.03;
        soundManager.sounds.rain.volume = 0.02;
    }

    restoreBackgroundSounds() {
        soundManager.sounds.endbossMusic.volume =
            soundManager.masterVolume;

        soundManager.stop("rain");
    }

    showVictoryScreen() {
        document.getElementById("victory-screen")
            .classList.remove("hidden");

        document.getElementById("touch-controls")
            .classList.add("hidden");

        document.getElementById("ingame-sound-button")
            .classList.add("hidden");
    }

    draw(ctx) {
        if (!this.started || !this.trump) return;

        this.drawTrump(ctx);

        if (this.dialogueActive) {
            this.drawDialogue(ctx);
        }
    }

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

    drawDialogue(ctx) {
        if (this.aliceSpeaking) {
            this.aliceDialogueBox.draw(ctx, this.aliceDialogue);
        } else {
            this.dialogueBox.draw(ctx, this.dialogue);
        }
    }
}