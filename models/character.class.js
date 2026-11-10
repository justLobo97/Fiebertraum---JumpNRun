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
            if (this.world.keyboard.RIGHT && this.x < this.world.level_end_x - this.width) {
                this.x += this.speed;
                this.otherDirection = false;
            }
            if (this.world.keyboard.LEFT && this.x > 0) {
                this.x -= this.speed;
                this.otherDirection = true;
            }
            this.updateCamera();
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


    updateCamera() {
        let screenX = this.x + this.world.camera_x;

        let rightBorder = this.world.canvas.width - this.width;
        let leftBorder = 0;

        if (screenX > rightBorder) {
            this.world.camera_x = rightBorder - this.x;
        }

        if (screenX < leftBorder) {
            this.world.camera_x = leftBorder - this.x;
        }
    }

    jump() {

    }
}