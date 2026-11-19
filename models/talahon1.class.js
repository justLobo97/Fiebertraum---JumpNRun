class Talahon1 extends MovableObject {

    IMAGES_IDLE = [
        "./assets/talahon1/idle/idle_00.png",
        "./assets/talahon1/idle/idle_01.png",
        "./assets/talahon1/idle/idle_02.png",
        "./assets/talahon1/idle/idle_03.png"
    ];

    IMAGES_WALKING = [
        "./assets/talahon1/walk/walk_00.png",
        "./assets/talahon1/walk/walk_01.png",
        "./assets/talahon1/walk/walk_02.png",
        "./assets/talahon1/walk/walk_03.png"
    ];

    IMAGES_DEAD = [
        "./assets/talahon1/hurt/hurt_00.png",
        "./assets/talahon1/ko/ko_00.png",
        "./assets/talahon1/ko/ko_01.png",
        "./assets/talahon1/ko/ko_02.png",
        "./assets/talahon1/ko/ko_03.png",
        "./assets/talahon1/ko/ko_04.png",
        "./assets/talahon1/ko/ko_05.png",

    ];

    deathAnimationIndex = 0;

    offset = {
        top: 10,
        bottom: 5,
        left: 20,
        right: 20
    };

    constructor() {
        super().loadImage("./assets/talahon1/idle/idle_00.png");
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_DEAD);

        this.x = 300;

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

            } else if (this.isPausing) {

                this.playAnimation(this.IMAGES_IDLE);

            } else {

                this.playAnimation(this.IMAGES_WALKING);

            }

        }, 200);
    }
}
