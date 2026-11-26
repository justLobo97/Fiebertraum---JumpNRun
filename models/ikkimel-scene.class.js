class IkkimelScene {

    world;
    started = false;
    active = false;
    finished = false;
    bossMusicStarted = false;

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

        ctx.save();

        let width = 620;
        let height = 100;
        let x = (ctx.canvas.width - width) / 2;
        let y = 390;

        ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
        ctx.fillRect(x, y, width, height);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillStyle = "red";
        ctx.font = "bold 22px Arial";
        ctx.fillText("IKKIMEL", ctx.canvas.width / 2, y + 25);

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