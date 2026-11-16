class Linke2 extends MovableObject {

    IMAGES_WALKING = [
        "./assets/linke2/idle/idle_00.png",
        "./assets/linke2/idle/idle_01.png",
        "./assets/linke2/idle/idle_02.png",
        "./assets/linke2/idle/idle_03.png"
    ];

    offset = {
        top: 10,
        bottom: 5,
        left: 20,
        right: 20
    };

    constructor() {
        super().loadImage("./assets/linke2/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);

        this.x = 1000 //+ Math.random() * 500;
        this.animate();
    }

    animate() {

        //setInterval(() => {
        //    this.moveLeft();
        //}, 1000 / 60); is dann fürs nach links laufen

        
        setInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
            this.otherDirection = true;
        }, 200);
    }
}