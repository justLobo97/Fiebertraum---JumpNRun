class Ikkimel extends MovableObject {

    height = 150;
    width = 150;
    y = 320;
    energy = 3;
    eggDamageable = true;


    IMAGES_IDLE = [
        "./assets/ikkimel/idle/idle_00.png",
        "./assets/ikkimel/idle/idle_01.png",
        "./assets/ikkimel/idle/idle_02.png",
        "./assets/ikkimel/idle/idle_03.png"
    ];

    IMAGES_HURT = [
        "./assets/ikkimel/hurt/hurt_00.png"
    ];

    IMAGES_WALKING = [
        "./assets/ikkimel/walk/walk_00.png",
        "./assets/ikkimel/walk/walk_01.png",
        "./assets/ikkimel/walk/walk_02.png",
        "./assets/ikkimel/walk/walk_03.png",
    ];

    IMAGES_DEAD = [
        "./assets/ikkimel/hurt/hurt_00.png",
        "./assets/ikkimel/ko/ko_00.png",
        "./assets/ikkimel/ko/ko_01.png",
        "./assets/ikkimel/ko/ko_02.png",
        "./assets/ikkimel/ko/ko_03.png",
        "./assets/ikkimel/ko/ko_04.png",
        "./assets/ikkimel/ko/ko_05.png",

    ];

    deathAnimationIndex = 0;
    isHurt = false;

    offset = {
        top: 20,
        bottom: 10,
        left: 30,
        right: 30
    };

    constructor() {
        super().loadImage("./assets/ikkimel/idle/idle_00.png");
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);


        this.x = 1300;

        this.startPatrol();
        this.animate();
    }

    animate() {
        let animation = setInterval(() => {

            if (this.isDead()) {

                if (this.deathAnimationIndex < this.IMAGES_DEAD.length) {
                    this.loadImage(this.IMAGES_DEAD[this.deathAnimationIndex]);
                    this.deathAnimationIndex++;
                } else {
                    clearInterval(animation);
                }

            } else if (this.isHurt) {

                this.playAnimation(this.IMAGES_HURT);

            } else if (this.isPausing) {

                this.playAnimation(this.IMAGES_IDLE);

            } else {

                this.playAnimation(this.IMAGES_WALKING);

            }

        }, 200);
    }

    takeEggHit() {
        if (this.isDead()) return;

        this.energy--;

        if (!this.isDead()) {
            this.isHurt = true;

            setTimeout(() => {
                this.isHurt = false;
            }, 400);
        }
    }
}