class Character extends MovableObject {

    speed = 10;
    IMAGES_WALKING = [
        "./assets/alice/run/run_04.png",
        "./assets/alice/run/run_03.png",
        "./assets/alice/run/run_02.png",
    ];

    world;

    constructor() {
        super().loadImage("./assets/alice/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);

        this.animate();
    }

    animate() {

        setInterval(() => {
            if (this.world.keyboard.RIGHT) {
                this.x += this.speed;
                this.otherDirection = false;
            }
            if (this.world.keyboard.LEFT) {
                this.x -= this.speed;
                this.otherDirection = true;
            }
        }, 1000 / 60);


        setInterval(() => {

            if (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) {
                let i = this.currentImage % this.IMAGES_WALKING.length;
                let path = this.IMAGES_WALKING[i];
                this.img = this.imageCache[path];
                this.currentImage++;
            }
        }, 50)
    }


    jump() {

    }
}