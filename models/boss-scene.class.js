class BossScene {

    world;
    started = false;
    active = false;
    dialogue = [];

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

        ctx.save();

        let width = 620;
        let height = 100;
        let x = (ctx.canvas.width - width) / 2;
        let y = 390;

        // Schwarzer Hintergrund
        ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
        ctx.fillRect(x, y, width, height);

        // Sprechername
        ctx.fillStyle = "red";
        ctx.font = "bold 22px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("FRIEDRICH", ctx.canvas.width / 2, y + 25);

        // Dialog
        ctx.fillStyle = "white";
        ctx.font = "18px Arial";

        this.dialogue.forEach((line, index) => {
            ctx.fillText(
                line,
                ctx.canvas.width / 2,
                y + 55 + index * 25,
                width - 30
            );
        });

        ctx.restore();
    }
}