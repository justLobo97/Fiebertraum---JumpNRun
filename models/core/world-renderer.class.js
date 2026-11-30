/**
 * Handles the rendering of the game world, HUD and dialogue scenes.
 */
class WorldRenderer {

    world;
    ctx;

    /**
     * Initializes the renderer with the game world and canvas context.
     */
    constructor(world) {
        this.world = world;
        this.ctx = world.ctx;
    }

    /**
     * Draws the entire game and continuously updates the canvas.
     */
    draw() {
        this.clearCanvas();

        this.drawWorld();
        this.world.endbossFight.draw(this.ctx);
        this.drawHUD();
        this.drawScenes();

        requestAnimationFrame(() => this.draw());
    }

    /**
     * Clears the entire canvas before drawing the next frame.
     */
    clearCanvas() {
        this.ctx.clearRect(
            0,
            0,
            this.world.canvas.width,
            this.world.canvas.height
        );
    }

    /**
     * Draws all game objects based on the current camera position.
     */
    drawWorld() {
        this.ctx.save();
        this.ctx.translate(this.world.camera_x, 0);

        this.drawObjects(this.world.backgroundObjects);
        this.drawObjects(this.world.enemies);
        this.drawCollectables();
        this.drawObjects(this.world.throwableObjects);
        this.drawObjects(this.world.endbossFight.projectiles);
        this.drawObject(this.world.character);

        this.ctx.restore();
    }

    /**
     * Draws all eggs and schnitzels that have not been collected.
     */
    drawCollectables() {
        this.drawObjects(
            this.world.eggs.filter(egg => !egg.collected)
        );

        this.drawObjects(
            this.world.schnitzels.filter(schnitzel => !schnitzel.collected)
        );
    }

    /**
     * Draws the dialogue scenes.
     */
    drawScenes() {
        this.world.introScene.draw(this.ctx);
        this.world.ikkimelScene.draw(this.ctx);
        this.world.bossScene.draw(this.ctx);
    }

    /**
     * Draws the character's health bar and egg counter.
     */
    drawHUD() {
        this.drawObject(this.world.statusBar);
        this.drawEggCounter();
    }

    /**
     * Displays the current number of collected eggs below the health bar.
     */
    drawEggCounter() {
        let x = 63;
        let y = 94;

        this.ctx.save();

        this.ctx.shadowColor = "black";
        this.ctx.shadowBlur = 5;

        this.ctx.strokeStyle = "black";
        this.ctx.lineWidth = 3;
        this.ctx.lineJoin = "round";

        this.ctx.font = "24px Arial";
        this.ctx.strokeText("🥚", x, y);
        this.ctx.fillText("🥚", x, y);

        this.ctx.fillStyle = "white";
        this.ctx.font = "bold 22px monospace";

        this.ctx.strokeText("× " + this.world.eggCount, x + 32, y);
        this.ctx.fillText("× " + this.world.eggCount, x + 32, y);

        this.ctx.restore();
    }

    /**
     * Draws each object in the given array.
     */
    drawObjects(objects) {
        objects.forEach(object => {
            this.drawObject(object);
        });
    }

    /**
     * Draws an object with its correct direction and visual effects.
     */
    drawObject(object) {
        this.ctx.save();

        if (object.otherDirection) {
            this.flipImage(object);
        }

        if (object instanceof CollectableEgg) {
            this.ctx.shadowColor = "#FFD700";
            this.ctx.shadowBlur = 25;
        }

        object.draw(this.ctx);

        if (object.otherDirection) {
            this.flipImageBack(object);
        }

        this.ctx.restore();
    }

    /**
     * Flips the object's image horizontally.
     */
    flipImage(object) {
        this.ctx.translate(object.width, 0);
        this.ctx.scale(-1, 1);

        object.x = -object.x;
    }

    /**
     * Restores the object's original horizontal position after flipping.
     */
    flipImageBack(object) {
        object.x = -object.x;
    }
}