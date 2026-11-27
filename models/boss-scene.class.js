class BossScene {

    world;
    started = false;
    active = false;
    dialogueBox = new DialogueBox("FRIEDRICH");

    constructor(world) {
        this.world = world;
    }

    checkTrigger() {
        if (this.started) return;

        let friedrich = this.world.enemies.find(
            enemy => enemy instanceof Friedrich
        );

        if (!friedrich) return;

        if (this.world.character.x >= friedrich.x - 150) {
            this.start();
        }
    }

    start() {
        this.started = true;
        this.active = true;

        soundManager.play("speech");

        this.dialogue = [
            "Wenn wir den Wohlstand erhalten wollen, den wir heute haben.",
            "DANN WIRD DAS MIT WORK-LIFE-BALANCE UND 4-TAGE-WOCHE NICHT GEHEN!"
        ];

        setTimeout(() => {
            this.dialogue = [];
            this.active = false;

            soundManager.stop("speech");

            // Friedrich flüchtet nach rechts
            let friedrich = this.world.enemies.find(
                enemy => enemy instanceof Friedrich
            );

            if (friedrich) {
                soundManager.play("swoosh");
                friedrich.escapeRight();
            }

        }, 7500);
    }

    draw(ctx) {
        if (!this.active) return;

        this.dialogueBox.draw(ctx, this.dialogue);
    }
}