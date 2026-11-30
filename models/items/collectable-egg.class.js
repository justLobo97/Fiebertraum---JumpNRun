/**
 * Represents a collectable egg that can respawn after collection.
 */
class CollectableEgg extends DrawableObject {

    width = 50;
    height = 40;
    collected = false;
    respawnsLeft = 1;

    /**
     * Initializes the egg, loads its image and sets its position.
     */
    constructor(x, y) {
        super();

        this.loadImage("./assets/egg.png");

        this.x = x;
        this.y = y;
    }
}