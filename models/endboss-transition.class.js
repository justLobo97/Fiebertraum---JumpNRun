class EndbossTransition {

    fight;
    active = false;
    nextPhase = 0;
    targetX = 0;
    dialogue = [];
    dialogueFinished = false;

    constructor(fight) {
        this.fight = fight;
    }

    start(nextPhase, targetX, dialogue, soundName) {
        if (this.active) return;

        this.active = true;
        this.nextPhase = nextPhase;
        this.targetX = targetX;
        this.dialogue = dialogue;
        this.dialogueFinished = false;

        this.fight.boss.eggDamageable = false;
        this.fight.projectiles = [];
        this.fight.fallingAttacks = [];
        this.fight.world.throwableObjects = [];

        this.playSpeech(soundName);
    }

    playSpeech(soundName) {
        let speech = soundManager.sounds[soundName];

        if (!soundEnabled || !speech) {
            setTimeout(() => this.endDialogue(), 4000);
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
            setTimeout(() => this.endDialogue(), 4000);
        });
    }

    endDialogue() {
        this.dialogue = [];
        this.dialogueFinished = true;
    }

    update() {
        if (!this.active) return;
        if (!this.dialogueFinished) return;

        let arrived = this.fight.boss.walkTo(this.targetX);

        if (arrived) {
            this.finish();
        }
    }

    finish() {
        this.active = false;

        this.fight.phase = this.nextPhase;
        this.fight.boss.eggDamageable = true;
        this.fight.lastAttack = Date.now();
    }

    draw(ctx) {
        if (!this.active || this.dialogueFinished) return;

        ctx.save();

        let width = 700;
        let height = 110;
        let x = (ctx.canvas.width - width) / 2;
        let y = 390;

        ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
        ctx.fillRect(x, y, width, height);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillStyle = "red";
        ctx.font = "bold 22px Arial";

        ctx.fillText(
            "FRIEDRICH",
            ctx.canvas.width / 2,
            y + 25
        );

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