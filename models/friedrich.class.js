class Friedrich extends MovableObject {

    constructor() {
        super().loadImage("./assets/merz/idle/idle_00.png");

        this.x = 200 + Math.random() * 500;
    }
}