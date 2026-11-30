/**
 * Represents the player's health bar displayed in the game HUD.
 */
class StatusBar extends UnitFrame {

    x = 15;
    y = 10;

    /**
     * Initializes Alice's health bar with her name, maximum health, color and portrait.
     */
    constructor() {
        super(
            "Alice",
            100,
            "green",
            "./assets/hud/alice_portrait.png"
        );
    }
}