/**
 * Manages transitions between boss phases, dialogue and boss movement.
 */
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

    /**
     * Initializes the transition handler with the boss fight.
     */
    constructor(fight) {
        this.fight = fight;
    }

    /**
     * Starts a phase transition, disables boss damage and clears active attacks.
     */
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

    /**
     * Ends the dialogue and restores the background sound volumes.
     */
    endDialogue() {
        this.restoreBackgroundSounds();

        this.dialogue = [];
        this.dialogueFinished = true;
    }

    /**
     * Completes the transition and activates the next boss phase or death animation.
     */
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

    /**
     * Moves the boss to the target position after the dialogue has finished.
     */
    update() {
        if (!this.active) return;
        if (!this.dialogueFinished) return;

        let arrived = this.fight.boss.walkTo(this.targetX);

        if (arrived) {
            this.finish();
        }
    }

    /**
     * Removes all active boss attacks and thrown eggs.
     */
    clearAttacks() {
        this.fight.projectiles = [];
        this.fight.fallingAttacks = [];
        this.fight.world.throwableObjects = [];
    }

    /**
     * Checks if the next boss phase still requires an introductory dialogue.
     */
    isIntroPending() {
        return (
            (this.nextPhase === 2 && !this.fight.phaseTwoIntroStarted) ||
            (this.nextPhase === 3 && !this.fight.phaseThreeIntroStarted)
        );
    }

    /**
     * Plays the transition speech while temporarily reducing background sound volumes.
     */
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

    /**
     * Reduces the boss music and rain volume during dialogue.
     */
    lowerBackgroundSounds() {
        soundManager.sounds.endbossMusic.volume = 0.08;
        soundManager.sounds.rain.volume = 0.1;
    }

    /**
     * Restores the previous boss music and rain volume.
     */
    restoreBackgroundSounds() {
        soundManager.sounds.endbossMusic.volume = this.previousMusicVolume;
        soundManager.sounds.rain.volume = this.previousRainVolume;
    }

    /**
     * Draws the dialogue box during an active transition.
     */
    draw(ctx) {
        if (!this.active || this.dialogueFinished) return;

        this.dialogueBox.draw(ctx, this.dialogue);
    }
}