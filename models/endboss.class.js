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

    hurtUntil = 0;

    constructor() {
        super().loadImage(this.IMAGES_IDLE[0]);
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_THROWING);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_HURT);
        this.animate();
    }

    animate() {
        const animationInterval = setInterval(() => {
            if (this.isDead()) {
                clearInterval(animationInterval);
                return;
            }

            if (this.isHurt()) {
                this.playAnimation(this.IMAGES_HURT);
                return;
            }

            if (this.isThrowing) return;

            if (this.isWalking) {
                this.playAnimation(this.IMAGES_WALKING);
            } else {
                this.playAnimation(this.IMAGES_IDLE);
            }

        }, 120);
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

    takeEggHit() {
        this.energy = Math.max(0, this.energy - 1);
        this.hurtUntil = Date.now() + 150;
        this.img = this.imageCache[this.IMAGES_HURT[0]];
    }

    isHurt() {
        return Date.now() < this.hurtUntil;
    }

    startRage() {
        this.isEnraged = true;
        this.isWalking = true;
        this.otherDirection = true;
    }

    rageMovement() {
        if (!this.isEnraged || this.isDead()) return;

        this.x = Math.max(0, this.x - this.rageSpeed);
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