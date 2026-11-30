/**
 * Represents the final boss and controls his animations,
 * attacks, movement and rage mode.
 */
class Endboss extends MovableObject {

    height = 200;
    width = 200;
    x = 750;
    y = 270;

    energy = 20;
    maxEnergy = 20;
    eggDamageable = true;
    otherDirection = true;
    isThrowing = false;
    isWalking = false;
    isEnraged = false;
    transitionSpeed = 4;
    rageSpeed = 5;
    deathStarted = false;
    hurtUntil = 0;

    offset = {
        top: 10,
        bottom: 5,
        left: 20,
        right: 20
    };

    IMAGES_IDLE = [
        "./assets/merz/idle/idle_00.png",
        "./assets/merz/idle/idle_01.png",
        "./assets/merz/idle/idle_02.png",
        "./assets/merz/idle/idle_03.png"
    ];

    IMAGES_THROWING = [
        "./assets/merz/throw/throw_00.png",
        "./assets/merz/throw/throw_01.png",
        "./assets/merz/throw/throw_03.png"
    ];

    IMAGES_WALKING = [
        "./assets/merz/run/run_00.png",
        "./assets/merz/run/run_01.png",
        "./assets/merz/run/run_02.png",
        "./assets/merz/run/run_03.png"
    ];

    IMAGES_HURT = [
        "./assets/merz/hurt/hurt_00.png"
    ];

    IMAGES_DEAD = [
        "./assets/merz/ko/ko_00.png",
        "./assets/merz/ko/ko_01.png",
        "./assets/merz/ko/ko_02.png",
        "./assets/merz/ko/ko_03.png",
        "./assets/merz/ko/ko_04.png",
        "./assets/merz/ko/ko_05.png"
    ];

    /**
     * Initializes the final boss and loads all animation images.
     */
    constructor() {
        super();

        this.loadImage(this.IMAGES_IDLE[0]);
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_THROWING);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);

        this.animate();
    }

    /**
     * Plays the appropriate animation based on the boss's state.
     */
    animate() {
        const animationInterval = setInterval(() => {

            if (this.isDead()) {
                this.playDeathAnimation();

                if (this.deathAnimationFinished) {
                    clearInterval(animationInterval);
                }

            } else if (this.isHurt()) {
                this.playAnimation(this.IMAGES_HURT);

            } else if (this.isThrowing) {
                return;

            } else if (this.isWalking) {
                this.playAnimation(this.IMAGES_WALKING);

            } else {
                this.playAnimation(this.IMAGES_IDLE);
            }

        }, 120);
    }

    /**
     * Plays the death animation and marks it as finished.
     */
    playDeathAnimation(animationInterval) {
        if (this.deathAnimationIndex < this.IMAGES_DEAD.length) {
            this.img = this.imageCache[
                this.IMAGES_DEAD[this.deathAnimationIndex]
            ];

            this.deathAnimationIndex++;
        } else {
            this.deathAnimationFinished = true;
            clearInterval(animationInterval);
        }
    }

    /**
     * Plays the throwing animation and triggers the throw.
     */
    throwAnimation(onThrow) {
        if (this.isThrowing || this.isDead()) return;

        this.isThrowing = true;

        let frame = 0;

        const throwInterval = setInterval(() => {

            if (this.isDead()) {
                clearInterval(throwInterval);
                this.isThrowing = false;
                return;
            }

            if (!this.isHurt()) {
                this.img = this.imageCache[this.IMAGES_THROWING[frame]];
            }

            if (frame === 2) {
                onThrow();
            }

            frame++;

            if (frame >= this.IMAGES_THROWING.length) {
                clearInterval(throwInterval);

                setTimeout(() => {
                    this.isThrowing = false;
                }, 150);
            }

        }, 150);
    }

    /**
     * Moves the boss towards the target position.
     */
    walkTo(targetX) {
        this.isWalking = true;

        if (Math.abs(targetX - this.x) <= this.transitionSpeed) {
            this.x = targetX;
            this.isWalking = false;
            this.otherDirection = true;
            return true;
        }

        this.otherDirection = targetX < this.x;

        if (targetX > this.x) {
            this.x += this.transitionSpeed;
        } else {
            this.x -= this.transitionSpeed;
        }

        return false;
    }

    /**
     * Moves the boss to the left during rage mode.
     */
    rageMovement() {
        if (!this.isEnraged || this.isDead()) return;

        this.x = Math.max(0, this.x - this.rageSpeed);
    }

    /**
     * Reduces energy and displays the hurt animation after an egg hit.
     */
    takeEggHit() {
        super.takeEggHit();

        this.hurtUntil = Date.now() + 150;
        this.img = this.imageCache[this.IMAGES_HURT[0]];
    }

    /**
     * Starts the death state and disables movement and egg damage.
     */
    startDeath() {
        this.deathStarted = true;
        this.isWalking = false;
        this.isEnraged = false;
        this.eggDamageable = false;
    }

    /**
     * Activates rage mode and starts walking to the left.
     */
    startRage() {
        this.isEnraged = true;
        this.isWalking = true;
        this.otherDirection = true;
    }

    /**
     * Checks if the boss is currently in the hurt state.
     */
    isHurt() {
        return Date.now() < this.hurtUntil;
    }

    /**
     * Checks if the boss has no energy left and the death state has started.
     */
    isDead() {
        return this.energy <= 0 && this.deathStarted;
    }

    /**
     * Draws the boss with a red glow during rage mode.
     */
    draw(ctx) {
        ctx.save();

        if (this.isEnraged && !this.isDead()) {
            ctx.shadowColor = "red";
            ctx.shadowBlur = 30;
        }

        super.draw(ctx);

        ctx.restore();
    }
}