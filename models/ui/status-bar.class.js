class StatusBar extends UnitFrame {

    constructor() {
        super(
            "Alice",
            100,
            "green",
            "./assets/hud/alice_portrait.png"
        );

        this.x = 15;
        this.y = 10;
    }

    setPercentage(percentage) {
        this.setEnergy(percentage);
    }
}