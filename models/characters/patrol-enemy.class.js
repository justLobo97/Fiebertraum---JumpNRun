/**
 * Represents a patrol enemy with configurable animations and death sound.
 */
class PatrolEnemy extends Enemy {
    offset = { top: 10, bottom: 5, left: 20, right: 20 };

    /**
     * Initializes the enemy, loads animation images and starts the patrol.
     */
    constructor(folder, x, deathSoundName) {
        super();
        this.x = x;
        this.deathSoundName = deathSoundName;
        this.IMAGES_IDLE = this.createImagePaths(folder, "idle", 4);
        this.IMAGES_WALKING = this.createImagePaths(folder, "walk", 4);
        this.IMAGES_DEAD = [
            `./assets/${folder}/hurt/hurt_00.png`,
            ...this.createImagePaths(folder, "ko", 6)
        ];
        this.loadImage(this.IMAGES_IDLE[0]);
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_DEAD);
        this.startPatrol(folder === "talahon1");
        this.animateEnemy();
    }

    /**
     * Generates an array of image paths for an animation.
     */
    createImagePaths(folder, animation, count) {
        let paths = [];
        for (let i = 0; i < count; i++) {
            paths.push(`./assets/${folder}/${animation}/${animation}_0${i}.png`);
        }
        return paths;
    }
}