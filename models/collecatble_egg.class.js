class CollectableEgg extends DrawableObject {

    offset = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    };

    constructor(x, y) {
        super();
        this.loadImage("./assets/egg.png");

        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 40;
    }
}