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

    rageMovement() {
        if (!this.isEnraged || this.isDead()) return;

        this.x = Math.max(0, this.x - this.rageSpeed);
    }

    takeEggHit() {
        super.takeEggHit();

        this.hurtUntil = Date.now() + 150;
        this.img = this.imageCache[this.IMAGES_HURT[0]];
    }

    startDeath() {
        this.deathStarted = true;
        this.isWalking = false;
        this.isEnraged = false;
        this.eggDamageable = false;
    }

    startRage() {
        this.isEnraged = true;
        this.isWalking = true;
        this.otherDirection = true;
    }

    isHurt() {
        return Date.now() < this.hurtUntil;
    }

    isDead() {
        return this.energy <= 0 && this.deathStarted;
    }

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