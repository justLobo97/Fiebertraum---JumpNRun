/**
 * Manages Friedrich's dialogue scene and escape sequence.
 */
class BossScene extends Scene {

    triggerDistance = 150;
    dialogueDuration = 7500;

    dialogue = [
        "Wenn wir den Wohlstand erhalten wollen, den wir heute haben.",
        "DANN WIRD DAS MIT WORK-LIFE-BALANCE UND 4-TAGE-WOCHE NICHT GEHEN!"
    ];

    /**
     * Initializes the boss scene with Friedrich as the speaker.
     */
    constructor(world) {
        super(world, "FRIEDRICH");
    }

    /**
     * Starts the scene when the character approaches Friedrich.
     */
    checkTrigger() {
        if (this.started) return;

        let friedrich = this.getFriedrich();

        if (!friedrich) return;

        if (this.world.character.x >= friedrich.x - this.triggerDistance) {
            this.start();
        }
    }

    /**
     * Starts the dialogue, plays the speech and schedules the scene ending.
     */
    start() {
        super.start();

        soundManager.play("speech");

        setTimeout(() => {
            this.end();
        }, this.dialogueDuration);
    }

    /**
     * Ends the dialogue, stops the speech and starts Friedrich's escape.
     */
    end() {
        super.end();

        this.dialogue = [];

        soundManager.stop("speech");
        this.startEscape();
    }

    /**
     * Plays the escape sound and makes Friedrich run to the right.
     */
    startEscape() {
        let friedrich = this.getFriedrich();

        if (!friedrich) return;

        soundManager.play("swoosh");
        friedrich.escapeRight();
    }

    /**
     * Finds Friedrich in the enemy array.
     */
    getFriedrich() {
        return this.world.enemies.find(
            enemy => enemy instanceof Friedrich
        );
    }
}