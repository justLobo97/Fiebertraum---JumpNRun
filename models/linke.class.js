class Linke extends MovableObject{

    constructor() {
        super().loadImage("./assets/linke/idle/idle_00.png");

        this.x = 200 + Math.random() * 500;
    }

}