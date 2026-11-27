class WorldCollisions {
    constructor(world) {
        this.world = world;
    }

    checkCollisions() {
        if (this.world.endbossFight?.transition?.active) return;

        this.world.enemies.forEach((enemy) => {

            if (enemy.isDead()) {
                return;
            }

            if (this.world.character.isColliding(enemy)) {

                let characterFeet = this.world.character.y
                    + this.world.character.height
                    - this.world.character.offset.bottom;

                let enemyHead = enemy.y + enemy.offset.top;

                if (
                    enemy instanceof PatrolEnemy &&
                    this.world.character.speedY < 0 &&
                    characterFeet < enemyHead + 50
                ) {
                    enemy.energy = 0;
                    this.world.character.speedY = 12;
                } else {
                    this.world.character.hit();
                    this.world.statusBar.setPercentage(this.world.character.energy);
                }
            }
        });
    }

    checkEggCollection() {
        this.world.eggs.forEach((egg) => {

            if (egg.collected) return;

            if (this.world.character.isColliding(egg)) {
                this.world.eggCount++;
                soundManager.play("eggCollect");
                egg.collected = true;

                if (egg.respawnsLeft > 0) {
                    egg.respawnsLeft--;

                    setTimeout(() => {
                        egg.collected = false;
                    }, 15000);
                }
            }
        });
    }

    checkEggHits() {
        this.world.throwableObjects.forEach((egg) => {

            this.world.enemies.forEach((enemy) => {

                if (enemy.eggDamageable && !enemy.isDead()) {

                    if (egg.isColliding(enemy) && !egg.hasHit) {
                        egg.hasHit = true;
                        enemy.takeEggHit();
                        soundManager.play("eggHit");
                        this.world.removeEgg(egg);
                    }
                }
            });
        });
    }

    checkSchnitzelCollection() {
        this.world.schnitzels.forEach(schnitzel => {

            if (schnitzel.collected) return;

            if (this.world.character.isColliding(schnitzel)) {
                schnitzel.collected = true;

                this.world.character.energy = 100;
                soundManager.play("schnitzelCollect");
                this.world.statusBar.setPercentage(100);
            }
        });
    }
}
