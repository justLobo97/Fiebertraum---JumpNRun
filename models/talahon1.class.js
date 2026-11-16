class Talahon1 extends MovableObject {

    IMAGES_WALKING = [
        "./assets/talahon1/idle/idle_00.png",
        "./assets/talahon1/idle/idle_01.png",
        "./assets/talahon1/idle/idle_02.png",
        "./assets/talahon1/idle/idle_03.png"
    ];

    offset = {
        top: 10,
        bottom: 5,
        left: 20,
        right: 20
    };

    constructor() {
        super().loadImage("./assets/talahon1/idle/idle_00.png");
        this.loadImages(this.IMAGES_WALKING);

        this.x = 300;

        this.startPatrol();
        this.animate();
    }

    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
        }, 200);
    }
}
