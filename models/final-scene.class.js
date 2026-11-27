class FinalScene {

    world;
    trump;

    started = false;
    active = false;
    finished = false;
    dialogueActive = false;
    dialogueBox = new DialogueBox("DONALD");
    aliceDialogueBox = new DialogueBox("ALICE");
    aliceSpeaking = false;
    trumpDialogueStarted = false;

    targetX = 0;

    constructor(world) {
        this.world = world;
    }

    start() {
        if (this.started) return;

        this.started = true;
        this.active = true;

        this.spawnTrump();
    }

    spawnTrump() {
        let screenRight =
            -this.world.camera_x + this.world.canvas.width;

        this.trump = new Trump(screenRight + 200);
        this.targetX = this.world.character.x + 250;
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

    playSpeech() {
        let speech = soundManager.sounds.trumpFinal;

        if (!soundEnabled || !speech) {
            setTimeout(() => this.startAliceDialogue(), 3000);
            return;
        }

        speech.volume = 1;
        speech.loop = false;
        speech.currentTime = 0;

        speech.onended = () => this.startAliceDialogue();
        speech.onerror = () => this.startAliceDialogue();

        speech.play().catch(() => {
            setTimeout(() => this.startAliceDialogue(), 3000);
        });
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

    finish() {
        if (this.finished) return;

        this.active = false;
        this.finished = true;
        this.dialogueActive = false;

        this.restoreBackgroundSounds();

        setTimeout(() => {
            this.showVictoryScreen();
        }, 1000);
    }

    showVictoryScreen() {
        document.getElementById("victory-screen")
            .classList.remove("hidden");

        document.getElementById("touch-controls")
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
            this.aliceDialogueBox.draw(ctx, [
                "ICH LASSE MIR NICHT MEIN SCHNITZEL WEGNEHMEN !",
                "NIEMAND GEHT AN MEIN SCHNITZEL"
            ]);
        } else {
            this.dialogueBox.draw(ctx, [
                "THAT WAS NOT A PLEASURE DAY FOR YOU!"
            ]);
        }
    }

    startAliceDialogue() {
        this.dialogueActive = false;

        setTimeout(() => {
            this.aliceSpeaking = true;
            this.dialogueActive = true;

            this.playAliceSpeech();
        }, 800);
    }

    playAliceSpeech() {
        let speech = soundManager.sounds.aliceFinal;

        if (!soundEnabled || !speech) {
            setTimeout(() => this.finish(), 3000);
            return;
        }

        speech.volume = 1;
        speech.loop = false;
        speech.currentTime = 0;

        speech.onended = () => this.finish();
        speech.onerror = () => this.finish();

        speech.play().catch(() => {
            setTimeout(() => this.finish(), 3000);
        });
    }
}