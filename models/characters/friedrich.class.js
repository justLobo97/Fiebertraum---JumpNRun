class Friedrich extends MovableObject {

    world;
    height = 200;
    width = 200;
    y = 270;
    x = 2000;

    otherDirection = true;
    isEscaping = false;
    escapeSpeed = 15;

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

    constructor() {
        super();

        this.loadImage(this.IMAGES_IDLE[0]);
        this.loadImages(this.IMAGES_IDLE);

        this.animate();
    }

    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES_IDLE);
        }, 200);
    }

    escapeRight() {
        if (this.isEscaping) return;

        this.isEscaping = true;
        this.otherDirection = false;

        const escapeInterval = setInterval(() => {

            if (this.isDead() || this.world.currentLevel !== 1) {
                clearInterval(escapeInterval);
                return;
            }

            this.x += this.escapeSpeed;

            let screenRight = -this.world.camera_x + this.world.canvas.width;

            if (this.x > screenRight + this.width) {
                clearInterval(escapeInterval);
            }

        }, 1000 / 60);
    }
}