/**
 * Handles collisions, item collection and damage in the game world.
 */
class WorldCollisions {

    world;

    eggRespawnTime = 10000;
    stompTolerance = 50;
    stompBounceSpeed = 12;

    /**
     * Initializes the collision handler with the game world.
     */
    constructor(world) {
        this.world = world;
    }

    /**
     * Checks for collisions between the character and enemies.
     */
    checkCollisions() {
        if (this.world.endbossFight?.transition?.active) return;

        this.world.enemies.forEach(enemy => {
            if (enemy.isDead()) return;
            if (!this.world.character.isColliding(enemy)) return;

            this.handleEnemyCollision(enemy);
        });
    }

    /**
     * Handles enemy collisions and applies damage or a stomp hit.
     */
    handleEnemyCollision(enemy) {
        if (this.isStompHit(enemy)) {
            enemy.energy = 0;
            this.world.character.speedY = this.stompBounceSpeed;
        } else {
            this.world.character.hit();
            this.updateHealthBar();
        }
    }

    /**
     * Checks if the character lands on a patrol enemy from above.
     */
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

    /**
     * Checks if the character touches a collectable egg.
     */
    checkEggCollection() {
        this.world.eggs.forEach(egg => {
            if (egg.collected) return;
            if (!this.world.character.isColliding(egg)) return;

            this.collectEgg(egg);
        });
    }

    /**
     * Collects an egg, increases the egg count and plays the collection sound.
     */
    collectEgg(egg) {
        this.world.eggCount++;
        egg.collected = true;

        soundManager.play("eggCollect");

        this.respawnEgg(egg);
    }

    /**
     * Respawns an egg after a delay if respawns are still available.
     */
    respawnEgg(egg) {
        if (egg.respawnsLeft <= 0) return;

        egg.respawnsLeft--;

        setTimeout(() => {
            egg.collected = false;
        }, this.eggRespawnTime);
    }

    /**
     * Checks if thrown eggs hit enemies that can take egg damage.
     */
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

    /**
     * Damages the enemy, plays the hit sound and removes the thrown egg.
     */
    handleEggHit(egg, enemy) {
        egg.hasHit = true;

        enemy.takeEggHit();

        soundManager.play("eggHit");

        this.world.removeEgg(egg);
    }

    /**
     * Checks if the character touches a collectable schnitzel.
     */
    checkSchnitzelCollection() {
        this.world.schnitzels.forEach(schnitzel => {
            if (schnitzel.collected) return;
            if (!this.world.character.isColliding(schnitzel)) return;

            this.collectSchnitzel(schnitzel);
        });
    }

    /**
     * Collects a schnitzel and fully restores the character's energy.
     */
    collectSchnitzel(schnitzel) {
        schnitzel.collected = true;

        this.world.character.energy = 100;

        soundManager.play("schnitzelCollect");

        this.updateHealthBar();
    }

    /**
     * Updates the health bar with the character's current energy.
     */
    updateHealthBar() {
        this.world.statusBar.setEnergy(this.world.character.energy);
    }
}