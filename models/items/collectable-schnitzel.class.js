/**
 * Represents a collectable schnitzel that restores the character's health.
 */
class CollectableSchnitzel extends DrawableObject {

    width = 65;
    height = 45;
    collected = false;

    /**
     * Initializes the schnitzel, loads its image and sets its position.
     */
    constructor(x, y) {
        super();

        this.loadImage("./assets/schnitzel.png");

        this.x = x;
        this.y = y;
    }
}