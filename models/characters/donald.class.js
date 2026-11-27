class Trump extends MovableObject {

    width = 200;
    height = 200;
    y = 270;
    speed = 18;

    otherDirection = true;
    isWalking = true;

    IMAGES_WALKING = [
        "./assets/trump/run/run_00.png",
        "./assets/trump/run/run_01.png",
        "./assets/trump/run/run_02.png",
        "./assets/trump/run/run_03.png"
    ];

    IMAGES_IDLE = [
        "./assets/trump/idle/idle_00.png"
    ];

    constructor(x) {
        super();

        this.x = x;

        this.loadImage(this.IMAGES_IDLE[0]);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_IDLE);

        this.animate();
    }

    animate() {
        setInterval(() => {
            if (this.isWalking) {
                this.playAnimation(this.IMAGES_WALKING);
            } else {
                this.playAnimation(this.IMAGES_IDLE);
            }
        }, 80);
    }

    walkTo(targetX) {
        if (this.x - this.speed <= targetX) {
            this.x = targetX;
            this.isWalking = false;
            return true;
        }

        this.x -= this.speed;
        return false;
    }
}