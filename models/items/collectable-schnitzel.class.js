class CollectableSchnitzel extends DrawableObject {

    collected = false;

    constructor(x, y) {
        super();

        this.loadImage("./assets/schnitzel.png");

        this.x = x;
        this.y = y;
        this.width = 65;
        this.height = 45;
    }
}