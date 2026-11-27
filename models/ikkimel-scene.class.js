class IkkimelScene {

    world;
    started = false;
    active = false;
    finished = false;
    bossMusicStarted = false;
    dialogueBox = new DialogueBox("IKKIMEL");
    dialogue = [
        "DIE PERSON, DIE JETZT AM LAUTESTEN SCHREIT",
        "EINER VON EUCH DARF DANN VOR MIR ANGEPISST WERDEN!"
    ];

    constructor(world) {
        this.world = world;
    }

    checkTrigger() {
        if (this.started) return;
        if (!this.world.introScene?.finished) return;

        let character = this.world.character;
        let ikkimel = this.world.enemies.find(
            enemy => enemy instanceof Ikkimel
        );

        if (!ikkimel || ikkimel.isDead()) return;

        if (character.x >= ikkimel.x - 150) {
            this.start();
        }
    }

    start() {
        this.started = true;
        this.active = true;

        this.world.backgroundMusic.pause();

        let speech = soundManager.sounds.ikkimelSpeech;

        if (!soundEnabled || !speech) {
            setTimeout(() => this.endDialogue(), 6000);
            return;
        }

        speech.currentTime = 0;

        speech.onended = () => {
            this.endDialogue();
        };

        speech.onerror = () => {
            this.endDialogue();
        };

        speech.play().catch(() => {
            setTimeout(() => this.endDialogue(), 6000);
        });
    }

    endDialogue() {
        if (this.finished) return;

        this.active = false;
        this.finished = true;

        let ikkimel = this.world.enemies.find(
            enemy => enemy instanceof Ikkimel
        );

        if (ikkimel) {
            ikkimel.isEnraged = true;
            ikkimel.isPausing = false;
        }

        this.startBossMusic();
    }

    startBossMusic() {
        this.bossMusicStarted = true;
        soundManager.playLoop("ikkimelBoss");
    }

    checkBossDefeated() {
        if (!this.bossMusicStarted) return;

        let ikkimel = this.world.enemies.find(
            enemy => enemy instanceof Ikkimel
        );

        if (ikkimel && ikkimel.isDead()) {
            this.bossMusicStarted = false;

            soundManager.stop("ikkimelBoss");


            if (soundEnabled) {
                this.world.backgroundMusic.play().catch(() => { });
            }
        }
    }

    draw(ctx) {
        this.drawBossHealthBar(ctx);

        if (!this.active) return;

        this.dialogueBox.draw(ctx, this.dialogue);
    }

    drawBossHealthBar(ctx) {
        if (!this.finished) return;
        if (this.world.currentLevel !== 1) return;

        let ikkimel = this.world.enemies.find(
            enemy => enemy instanceof Ikkimel
        );

        if (!ikkimel || ikkimel.isDead()) return;

        ikkimel.drawHealthBar(ctx);
    }
}