class Linke extends MovableObject {

    IMAGES_WALKING = [
        "./assets/linke/idle/idle_00.png",
        "./assets/linke/idle/idle_01.png",
        "./assets/linke/idle/idle_02.png",
        "./assets/linke/idle/idle_03.png"
    ];

    constructor() {
        super().loadImage("./assets/linke/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);

        this.x = 700 //+ Math.random() * 500;
        this.animate();
    }

    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
            this.otherDirection = true;
        }, 200);
    }
}