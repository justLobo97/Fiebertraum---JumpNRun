class Character extends MovableObject {

    speed = 10;
    IMAGES_WALKING = [
        "./assets/alice/run/run_04.png",
        "./assets/alice/run/run_03.png",
        "./assets/alice/run/run_02.png",
    ];

    IMAGES_JUMPING = [
        "./assets/alice/jump/jump_00.png",
        "./assets/alice/jump/jump_01.png",
        "./assets/alice/jump/jump_02.png",
        "./assets/alice/jump/jump_03.png",
        "./assets/alice/jump/jump_04.png",
        "./assets/alice/jump/jump_05.png"
    ];

    world;

    constructor() {
        super().loadImage("./assets/alice/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.applyGravity();
        this.animate();
    }

    animate() {

        setInterval(() => {

            if (this.isAboveGround()) {
                this.playAnimation(this.IMAGES_JUMPING);
            }
            else {
                if (this.world.keyboard.RIGHT && this.x < this.world.level_end_x - this.width) {
                    this.x += this.speed;
                    this.otherDirection = false;
                }
                if (this.world.keyboard.LEFT && this.x > 0) {
                    this.x -= this.speed;
                    this.otherDirection = true;
                }
            }

            if(this.world.keyboard.SPACE) {
                this.speedY = 20;
            }

            this.updateCamera();
        }, 1000 / 60);


        setInterval(() => {

            if (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) {
                this.playAnimation(this.IMAGES_WALKING);
            } else {
                this.loadImage("./assets/alice/idle/idle_00.png");
            }

        }, 50);
    }


    updateCamera() {
        let screenX = this.x + this.world.camera_x;

        let rightBorder = this.world.canvas.width - this.width - 200;
        let leftBorder = 0;

        if (screenX > rightBorder) {
            this.world.camera_x = rightBorder - this.x;
        }

        if (screenX < leftBorder) {
            this.world.camera_x = leftBorder - this.x;
        }

        this.world.camera_x = Math.max(
            this.world.canvas.width - this.world.level_end_x,
            Math.min(0, this.world.camera_x)
        );
    }

    jump() {

    }
}