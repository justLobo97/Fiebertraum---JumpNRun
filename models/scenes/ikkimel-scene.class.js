/**
 * Manages Ikkimel's introductory dialogue, boss music and health bar.
 */
class IkkimelScene extends Scene {

    triggerDistance = 150;
    fallbackTime = 6000;

    bossMusicStarted = false;

    dialogue = [
        "DIE PERSON, DIE JETZT AM LAUTESTEN SCHREIT",
        "EINER VON EUCH DARF DANN VOR MIR ANGEPISST WERDEN!"
    ];

    /**
     * Initializes the boss scene with Ikkimel as the speaker.
     */
    constructor(world) {
        super(world, "IKKIMEL");
    }

    /**
     * Starts the scene when the character approaches Ikkimel after the intro scene.
     */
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

    /**
     * Starts the scene, pauses the background music and plays Ikkimel's speech.
     */
    start() {
        super.start();

        soundManager.pause("backgroundMusic");

        soundManager.playSpeech(
            "ikkimelSpeech",
            () => this.endDialogue(),
            this.fallbackTime
        );
    }

    /**
     * Ends the dialogue, activates Ikkimel's rage mode and starts the boss music.
     */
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

    /**
     * Checks if Ikkimel is defeated and restores the background music.
     */
    checkBossDefeated() {
        if (!this.bossMusicStarted) return;

        let ikkimel = this.getIkkimel();

        if (ikkimel && ikkimel.isDead()) {
            this.bossMusicStarted = false;

            soundManager.stop("ikkimelBoss");
            soundManager.playLoop("backgroundMusic");
        }
    }

    /**
     * Starts Ikkimel's looping boss music.
     */
    startBossMusic() {
        this.bossMusicStarted = true;
        soundManager.playLoop("ikkimelBoss");
    }

    /**
     * Finds Ikkimel in the enemy array.
     */
    getIkkimel() {
        return this.world.enemies.find(
            enemy => enemy instanceof Ikkimel
        );
    }

    /**
     * Draws the boss health bar and the scene dialogue.
     */
    draw(ctx) {
        this.drawBossHealthBar(ctx);

        super.draw(ctx);
    }

    /**
     * Draws Ikkimel's health bar during the active boss fight in the first level.
     */
    drawBossHealthBar(ctx) {
        if (!this.finished) return;
        if (this.world.currentLevel !== 1) return;

        let ikkimel = this.getIkkimel();

        if (!ikkimel || ikkimel.isDead()) return;

        ikkimel.drawHealthBar(ctx);
    }
}