class WorldCollisions {

    world;

    eggRespawnTime = 10000;
    stompTolerance = 50;
    stompBounceSpeed = 12;

    constructor(world) {
        this.world = world;
    }

    checkCollisions() {
        if (this.world.endbossFight?.transition?.active) return;

        this.world.enemies.forEach(enemy => {
            if (enemy.isDead()) return;
            if (!this.world.character.isColliding(enemy)) return;

            this.handleEnemyCollision(enemy);
        });
    }

    handleEnemyCollision(enemy) {
        if (this.isStompHit(enemy)) {
            enemy.energy = 0;
            this.world.character.speedY = this.stompBounceSpeed;
        } else {
            this.world.character.hit();
            this.updateHealthBar();
        }
    }

    isStompHit(enemy) {
        let character = this.world.character;

        let characterFeet = character.y
            + character.height
            - character.offset.bottom;

        let enemyHead = enemy.y + enemy.offset.top;

        return (
            enemy instanceof PatrolEnemy &&
            character.speedY < 0 &&
            characterFeet < enemyHead + this.stompTolerance
        );
    }

    checkEggCollection() {
        this.world.eggs.forEach(egg => {
            if (egg.collected) return;
            if (!this.world.character.isColliding(egg)) return;

            this.collectEgg(egg);
        });
    }

    collectEgg(egg) {
        this.world.eggCount++;
        egg.collected = true;

        soundManager.play("eggCollect");

        this.respawnEgg(egg);
    }

    respawnEgg(egg) {
        if (egg.respawnsLeft <= 0) return;

        egg.respawnsLeft--;

        setTimeout(() => {
            egg.collected = false;
        }, this.eggRespawnTime);
    }

    checkEggHits() {
        this.world.throwableObjects.forEach(egg => {
            this.world.enemies.forEach(enemy => {
                if (!enemy.eggDamageable) return;
                if (enemy.isDead()) return;
                if (egg.hasHit) return;
                if (!egg.isColliding(enemy)) return;

                this.handleEggHit(egg, enemy);
            });
        });
    }

    handleEggHit(egg, enemy) {
        egg.hasHit = true;

        enemy.takeEggHit();

        soundManager.play("eggHit");

        this.world.removeEgg(egg);
    }

    checkSchnitzelCollection() {
        this.world.schnitzels.forEach(schnitzel => {
            if (schnitzel.collected) return;
            if (!this.world.character.isColliding(schnitzel)) return;

            this.collectSchnitzel(schnitzel);
        });
    }

    collectSchnitzel(schnitzel) {
        schnitzel.collected = true;

        this.world.character.energy = 100;

        soundManager.play("schnitzelCollect");

        this.updateHealthBar();
    }

    updateHealthBar() {
        this.world.statusBar.setEnergy(this.world.character.energy);
    }
}