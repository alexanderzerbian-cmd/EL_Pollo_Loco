class Cloud extends MovableObject {
    y = 20;
    height = 250;
    width = 500;

    constructor() {
        super().loadImage('img/cloud.png');

        this.x =  Math.random() * 500;
    }

    animate() {
       this.moveLeft();
    }

}