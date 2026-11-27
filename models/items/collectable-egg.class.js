class CollectableEgg extends DrawableObject {

    width = 50;
    height = 40;
    collected = false;
    respawnsLeft = 1;

    constructor(x, y) {
        super();

        this.loadImage("./assets/egg.png");

        this.x = x;
        this.y = y;
    }
}