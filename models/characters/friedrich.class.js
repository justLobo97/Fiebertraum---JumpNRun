class Friedrich extends MovableObject {

    height = 200;
    width = 200;
    y = 270;

    isEscaping = false;
    escapeSpeed = 15;

    offset = {
        top: 10,
        bottom: 5,
        left: 20,
        right: 20
    };

    IMAGES_WALKING = [
        "./assets/merz/idle/idle_00.png",
        "./assets/merz/idle/idle_01.png",
        "./assets/merz/idle/idle_02.png",
        "./assets/merz/idle/idle_03.png"
    ];

    constructor() {
        super().loadImage("./assets/merz/walk_frames/walk_01.png");
        this.loadImages(this.IMAGES_WALKING);

        this.x = 2000;
        this.animate();
    }

    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
            this.otherDirection = true;
        }, 200);
    }

    escapeRight() {
        if (this.isEscaping) return;

        this.isEscaping = true;
        this.otherDirection = false;
        this.isPausing = false;

        const escapeInterval = setInterval(() => {
            if (this.isDead() || this.world.currentLevel !== 1) {
                clearInterval(escapeInterval);
                return;
            }

            this.x += this.escapeSpeed;

            // Rechten Bildschirmrand in Weltkoordinaten berechnen
            let screenRight = -this.world.camera_x + this.world.canvas.width;

            if (this.x > screenRight + this.width) {
                clearInterval(escapeInterval);
            }

        }, 1000 / 60);
    }
}