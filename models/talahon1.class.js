class Talahon1 extends MovableObject {

    IMAGES_WALKING = [
        "./assets/talahon1/idle/idle_00.png",
        "./assets/talahon1/idle/idle_01.png",
        "./assets/talahon1/idle/idle_02.png",
        "./assets/talahon1/idle/idle_03.png"
    ];

    constructor() {
        super().loadImage("./assets/talahon1/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);

        this.x = 300 //+ Math.random() * 500;
        //this.speed = 0.15 + Math.random() * 0.25;
        this.animate();
    }

    animate() {
        //this.moveLeft();
        setInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
            this.otherDirection = true;
        }, 200);
    }
}