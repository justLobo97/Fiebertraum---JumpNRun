class EndbossTransition {

    fight;
    active = false;
    nextPhase = 0;
    targetX = 0;
    dialogue = [];
    dialogueFinished = false;
    previousMusicVolume = 0;
    previousRainVolume = 0;
    dialogueBox = new DialogueBox("FRIEDRICH");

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

        if (!soundName) {
            this.endDialogue();
            return;
        }

        let speech = soundManager.sounds[soundName];

        if (!soundEnabled || !speech) {
            setTimeout(() => this.endDialogue(), 4000);
            return;
        }

        this.previousMusicVolume = soundManager.sounds.endbossMusic.volume;
        this.previousRainVolume = soundManager.sounds.rain.volume;

        soundManager.sounds.endbossMusic.volume = 0.08;
        soundManager.sounds.rain.volume = 0.1;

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
        soundManager.sounds.endbossMusic.volume = this.previousMusicVolume;
        soundManager.sounds.rain.volume = this.previousRainVolume;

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

        if (this.nextPhase === 4) {

            this.fight.phase = 4;
            this.fight.boss.startDeath();
            this.fight.finished = true;
            this.active = false;
            return;
        }

        if (
            (this.nextPhase === 2 && !this.fight.phaseTwoIntroStarted) ||
            (this.nextPhase === 3 && !this.fight.phaseThreeIntroStarted)
        ) {
            this.fight.boss.eggDamageable = false;
        } else {
            this.fight.boss.eggDamageable = true;
        }

        this.fight.lastAttack = 0;
    }

    draw(ctx) {
        if (!this.active || this.dialogueFinished) return;

        this.dialogueBox.draw(ctx, this.dialogue);
    }
}