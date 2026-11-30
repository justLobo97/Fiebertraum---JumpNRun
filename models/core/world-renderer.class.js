class WorldRenderer {

    world;
    ctx;

    constructor(world) {
        this.world = world;
        this.ctx = world.ctx;
    }

    draw() {
        this.clearCanvas();

        this.drawWorld();
        this.world.endbossFight.draw(this.ctx);
        this.drawHUD();
        this.drawScenes();

        requestAnimationFrame(() => this.draw());
    }

    clearCanvas() {
        this.ctx.clearRect(
            0,
            0,
            this.world.canvas.width,
            this.world.canvas.height
        );
    }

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

    drawCollectables() {
        this.drawObjects(
            this.world.eggs.filter(egg => !egg.collected)
        );

        this.drawObjects(
            this.world.schnitzels.filter(schnitzel => !schnitzel.collected)
        );
    }

    drawScenes() {
        this.world.introScene.draw(this.ctx);
        this.world.ikkimelScene.draw(this.ctx);
        this.world.bossScene.draw(this.ctx);
    }

    drawHUD() {
        this.drawObject(this.world.statusBar);
        this.drawEggCounter();
    }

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

    drawObjects(objects) {
        objects.forEach(object => {
            this.drawObject(object);
        });
    }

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

    flipImage(object) {
        this.ctx.translate(object.width, 0);
        this.ctx.scale(-1, 1);

        object.x = -object.x;
    }

    flipImageBack(object) {
        object.x = -object.x;
    }
}