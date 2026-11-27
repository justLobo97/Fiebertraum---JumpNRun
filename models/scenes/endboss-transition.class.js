class EndbossTransition {

    fight;

    nextPhase = 0;
    targetX = 0;
    fallbackTime = 4000;

    active = false;
    dialogueFinished = false;

    previousMusicVolume = 0;
    previousRainVolume = 0;

    dialogue = [];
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

        this.clearAttacks();
        this.playSpeech(soundName);
    }

    endDialogue() {
        this.restoreBackgroundSounds();

        this.dialogue = [];
        this.dialogueFinished = true;
    }

    finish() {
        this.active = false;
        this.fight.phase = this.nextPhase;

        if (this.nextPhase === 4) {
            this.fight.boss.startDeath();
            this.fight.finished = true;
            return;
        }

        this.fight.boss.eggDamageable = !this.isIntroPending();
        this.fight.lastAttack = 0;
    }

    update() {
        if (!this.active) return;
        if (!this.dialogueFinished) return;

        let arrived = this.fight.boss.walkTo(this.targetX);

        if (arrived) {
            this.finish();
        }
    }

    clearAttacks() {
        this.fight.projectiles = [];
        this.fight.fallingAttacks = [];
        this.fight.world.throwableObjects = [];
    }

    isIntroPending() {
        return (
            (this.nextPhase === 2 && !this.fight.phaseTwoIntroStarted) ||
            (this.nextPhase === 3 && !this.fight.phaseThreeIntroStarted)
        );
    }

    playSpeech(soundName) {
        this.previousMusicVolume = soundManager.sounds.endbossMusic.volume;
        this.previousRainVolume = soundManager.sounds.rain.volume;

        if (!soundName) {
            this.endDialogue();
            return;
        }

        this.lowerBackgroundSounds();

        soundManager.playSpeech(
            soundName,
            () => this.endDialogue(),
            this.fallbackTime
        );
    }

    lowerBackgroundSounds() {
        soundManager.sounds.endbossMusic.volume = 0.08;
        soundManager.sounds.rain.volume = 0.1;
    }

    restoreBackgroundSounds() {
        soundManager.sounds.endbossMusic.volume = this.previousMusicVolume;
        soundManager.sounds.rain.volume = this.previousRainVolume;
    }

    draw(ctx) {
        if (!this.active || this.dialogueFinished) return;

        this.dialogueBox.draw(ctx, this.dialogue);
    }
}