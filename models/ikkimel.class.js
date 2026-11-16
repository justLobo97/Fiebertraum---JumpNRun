class Ikkimel extends MovableObject {

    height = 150;
    width = 150;
    y = 320;

    offset = {
        top: 10,
        bottom: 5,
        left: 20,
        right: 20
    };

    IMAGES_WALKING = [
        "./assets/ikkimel/idle/idle_00.png",
        "./assets/ikkimel/idle/idle_01.png",
        "./assets/ikkimel/idle/idle_02.png",
        "./assets/ikkimel/idle/idle_03.png"
    ];

    constructor() {
        super().loadImage("./assets/linke/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);

        this.x = 1300;
        this.animate();
    }

    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
            this.otherDirection = true;
        }, 200);
    }
}