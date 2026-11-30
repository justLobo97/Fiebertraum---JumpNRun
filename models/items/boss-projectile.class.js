/**
 * Represents a projectile thrown by the final boss.
 */
class BossProjectile extends MovableObject {

    width = 100;
    height = 85;
    speed = 8;

    offset = {
        top: 5,
        bottom: 5,
        left: 5,
        right: 5
    };

    /**
     * Initializes the projectile, loads its image and adjusts its proportions.
     */
    constructor(x, y) {
        super();

        this.loadImage("./assets/merz/attacks/briefcase.png");

        this.img.onload = () => {
            this.height = this.width *
                (this.img.naturalHeight / this.img.naturalWidth);
        };

        this.x = x;
        this.y = y;
    }

    /**
     * Updates the projectile by moving it to the left.
     */
    update() {
        this.moveLeft();
    }
}