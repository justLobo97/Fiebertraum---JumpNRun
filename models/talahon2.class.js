class Talahon2 extends MovableObject {

    IMAGES_WALKING = [
        "./assets/talahon2/idle/idle_00.png",
        "./assets/talahon2/idle/idle_01.png",
        "./assets/talahon2/idle/idle_02.png",
        "./assets/talahon2/idle/idle_03.png"
    ];

    constructor() {
        super().loadImage("./assets/talahon2/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);

        this.x = 500 //+ Math.random() * 500;
        this.animate();
    }

    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
            this.otherDirection = true;
        }, 200);
    }
}

