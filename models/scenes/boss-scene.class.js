class BossScene extends Scene {

    triggerDistance = 150;
    dialogueDuration = 7500;

    dialogue = [
        "Wenn wir den Wohlstand erhalten wollen, den wir heute haben.",
        "DANN WIRD DAS MIT WORK-LIFE-BALANCE UND 4-TAGE-WOCHE NICHT GEHEN!"
    ];

    constructor(world) {
        super(world, "FRIEDRICH");
    }

    checkTrigger() {
        if (this.started) return;

        let friedrich = this.getFriedrich();

        if (!friedrich) return;

        if (this.world.character.x >= friedrich.x - this.triggerDistance) {
            this.start();
        }
    }

    start() {
        super.start();

        soundManager.play("speech");

        setTimeout(() => {
            this.end();
        }, this.dialogueDuration);
    }

    end() {
        super.end();

        this.dialogue = [];

        soundManager.stop("speech");
        this.startEscape();
    }

    startEscape() {
        let friedrich = this.getFriedrich();

        if (!friedrich) return;

        soundManager.play("swoosh");
        friedrich.escapeRight();
    }

    getFriedrich() {
        return this.world.enemies.find(
            enemy => enemy instanceof Friedrich
        );
    }
}