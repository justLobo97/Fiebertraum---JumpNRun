class Friedrich extends MovableObject {

    IMAGES_WALKING = [
        "./assets/merz/run/run_00.png",
        "./assets/merz/run/run_01.png",
        "./assets/merz/run/run_02.png",
        "./assets/merz/run/run_03.png"
    ];

    constructor() {
        super().loadImage("./assets/linke/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);

        this.x = 200 + Math.random() * 500;
        this.animate();
    }

    animate() {
        setInterval(() => {
            let i = this.currentImage % this.IMAGES_WALKING.length;
            let path = this.IMAGES_WALKING[i];
            this.img = this.imageCache[path];
            this.currentImage++;
        }, 200);
    }
}