class CollectableEgg extends DrawableObject {

    collected = false;
    respawnsLeft = 1;

    constructor(x, y) {
        super();
        this.loadImage("./assets/egg.png");

        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 40;
    }
}