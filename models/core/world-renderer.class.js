class WorldRenderer {
    constructor(world) {
        this.world = world;
        this.ctx = world.ctx;
    }

    drawEggCounter() {
        let x = this.world.canvas.width / 2 - 55;
        let y = 32;

        // Ei-Symbol
        this.ctx.font = "30px Arial";
        this.ctx.fillText("🥚", x + 12, y + 30);

        // Eieranzahl
        this.ctx.fillStyle = "white";
        this.ctx.font = "bold 28px monospace";
        this.ctx.fillText("× " + this.world.eggCount, x + 55, y + 30);
    }

    draw() {
        this.ctx.clearRect(0, 0, this.world.canvas.width, this.world.canvas.height);

        this.ctx.translate(this.world.camera_x, 0);

        this.drawObjects(this.world.backgroundObjects);

        this.drawObjects(this.world.enemies);
        this.drawObjects(this.world.eggs.filter(egg => !egg.collected));
        this.drawObjects(
            this.world.schnitzels.filter(schnitzel => !schnitzel.collected));
        this.drawObjects(this.world.throwableObjects);
        this.drawObjects(this.world.endbossFight.projectiles);

        this.drawObject(this.world.character);

        this.ctx.translate(-this.world.camera_x, 0);
        this.world.endbossFight.draw(this.ctx);

        this.drawObject(this.world.statusBar);
        this.drawEggCounter();

        this.world.introScene.draw(this.ctx);
        this.world.ikkimelScene.draw(this.ctx);
        this.world.bossScene.draw(this.ctx);

        requestAnimationFrame(() => this.draw());
    }

    drawObjects(objects) {
        objects.forEach(o => {
            this.drawObject(o);
        });
    }

    drawObject(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }

        if (mo instanceof CollectableEgg) {
            this.ctx.shadowColor = "#FFD700";
            this.ctx.shadowBlur = 25;
        }

        mo.draw(this.ctx);

        this.ctx.shadowBlur = 0;

        if (mo.otherDirection) {
            this.flipImageBack(mo);
        }
    }

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }

    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }
}
