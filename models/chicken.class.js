class Chicken extends MovableObject {

    constructor() {
        super().loadImage('img/chicken.png');

        this.x = 200 + Math.random() * 500;
    }


}