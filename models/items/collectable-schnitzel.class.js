class CollectableSchnitzel extends DrawableObject {

    width = 65;
    height = 45;
    collected = false;

    constructor(x, y) {
        super();

        this.loadImage("./assets/schnitzel.png");

        this.x = x;
        this.y = y;
    }
}