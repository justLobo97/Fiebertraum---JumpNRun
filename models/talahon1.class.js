class Talahon1 extends MovableObject {

    IMAGES_WALKING = [
        "./assets/talahon1/run/run_01.png",
        "./assets/talahon1/run/run_02.png",
        "./assets/talahon1/run/run_03.png"
    ];

    constructor() {
        super().loadImage("./assets/talahon1/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);

        this.x = 200 + Math.random() * 500;
        this.speed = 0.15 + Math.random() * 0.25;
        this.animate();
    }

    animate() {
        this.moveLeft();
        setInterval(() => {
            let i = this.currentImage % this.IMAGES_WALKING.length;
            let path = this.IMAGES_WALKING[i];
            this.img = this.imageCache[path];
            this.currentImage++;
        }, 200);
    }
}