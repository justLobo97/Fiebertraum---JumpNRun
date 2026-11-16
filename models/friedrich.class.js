class Friedrich extends MovableObject {

    height = 200;
    width = 200;
    y = 270;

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
}