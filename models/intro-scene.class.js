class IntroScene {

    world;
    started = false;
    active = false;
    finished = false;

    dialogue = [
        "WAS LOS, YA WISIKH, YA NIJIS?",
        "DENKST DU ICH HAB ANGST VOR DIR?"
    ];

    constructor(world) {
        this.world = world;
    }

    checkTrigger() {
        if (this.started) return;

        if (this.world.character.x >= 200) {
            this.start();
        }
    }

    start() {
        this.started = true;
        this.active = true;

        let sound = soundManager.sounds.talahonIntro;

        if (!soundEnabled || !sound) {
            setTimeout(() => this.end(), 5000);
            return;
        }

        sound.currentTime = 0;

        sound.onended = () => {
            this.end();
        };

        sound.onerror = () => {
            this.end();
        };

        sound.play().catch(() => {
            setTimeout(() => this.end(), 5000);
        });
    }

    end() {
        this.active = false;
        this.finished = true;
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
        ctx.fillText("TALAHON", ctx.canvas.width / 2, y + 25);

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