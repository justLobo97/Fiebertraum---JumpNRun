class Ikkimel extends MovableObject {

    constructor() {
        super().loadImage("./assets/ikkimel/idle/idle_00.png");

        this.x = 200 + Math.random() * 500;
    }

}