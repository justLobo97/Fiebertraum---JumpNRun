class Linke2 extends MovableObject{
    
    constructor() {
        super().loadImage("./assets/linke2/idle/idle_00.png");

        this.x = 200 + Math.random() * 500;
    }
}