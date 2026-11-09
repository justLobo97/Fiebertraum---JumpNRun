class Talahon2 extends MovableObject {

    IMAGES_WALKING = [
        "./assets/talahon2/run/run_01.png",
        "./assets/talahon2/run/run_02.png",
        "./assets/talahon2/run/run_03.png"
    ];

    constructor() {
        super().loadImage("./assets/talahon2/idle/idle_00.png");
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

