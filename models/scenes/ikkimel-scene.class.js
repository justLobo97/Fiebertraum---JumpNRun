class IkkimelScene extends Scene {

    triggerDistance = 150;
    fallbackTime = 6000;

    bossMusicStarted = false;

    dialogue = [
        "DIE PERSON, DIE JETZT AM LAUTESTEN SCHREIT",
        "EINER VON EUCH DARF DANN VOR MIR ANGEPISST WERDEN!"
    ];

    constructor(world) {
        super(world, "IKKIMEL");
    }


    checkTrigger() {
        if (this.started) return;
        if (!this.world.introScene?.finished) return;

        let character = this.world.character;
        let ikkimel = this.getIkkimel();

        if (!ikkimel || ikkimel.isDead()) return;

        if (character.x >= ikkimel.x - this.triggerDistance) {
            this.start();
        }
    }

    start() {
        super.start();

        soundManager.pause("backgroundMusic");

        soundManager.playSpeech(
            "ikkimelSpeech",
            () => this.endDialogue(),
            this.fallbackTime
        );
    }

    endDialogue() {
        if (this.finished) return;

        super.end();

        let ikkimel = this.getIkkimel();

        if (ikkimel) {
            ikkimel.isEnraged = true;
            ikkimel.isPausing = false;
        }

        this.startBossMusic();
    }

    checkBossDefeated() {
        if (!this.bossMusicStarted) return;

        let ikkimel = this.getIkkimel();

        if (ikkimel && ikkimel.isDead()) {
            this.bossMusicStarted = false;

            soundManager.stop("ikkimelBoss");
            soundManager.playLoop("backgroundMusic");
        }
    }

    startBossMusic() {
        this.bossMusicStarted = true;
        soundManager.playLoop("ikkimelBoss");
    }

    getIkkimel() {
        return this.world.enemies.find(
            enemy => enemy instanceof Ikkimel
        );
    }

    draw(ctx) {
        this.drawBossHealthBar(ctx);

        super.draw(ctx);
    }

    drawBossHealthBar(ctx) {
        if (!this.finished) return;
        if (this.world.currentLevel !== 1) return;

        let ikkimel = this.getIkkimel();

        if (!ikkimel || ikkimel.isDead()) return;

        ikkimel.drawHealthBar(ctx);
    }
}