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

    constructor() {
        super().loadImage(this.IMAGES_IDLE[0]);
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_THROWING);
        this.animate();
    }

    animate() {
        const animationInterval = setInterval(() => {
            if (this.isDead()) {
                clearInterval(animationInterval);
                return;
            }

            if (!this.isThrowing) {
                this.playAnimation(this.IMAGES_IDLE);
            }
        }, 200);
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

            this.img = this.imageCache[this.IMAGES_THROWING[frame]];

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
}