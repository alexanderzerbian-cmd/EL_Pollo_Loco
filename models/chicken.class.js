class Chicken extends MovableObject {

    y = 280;
    height = 100;
    width = 100;
    images_walk = [
        'img/chicken.png'
    ];

    constructor() {
        super().loadImage('img/chicken.png');
        this.loadImages([this.images_walk]);


        this.x = 200 + Math.random() * 500;
        this.speed = 0.15+ Math.random() * 0.25;
        
        this.animate();

    }

    animate() {
        this.moveLeft();

        setInterval(() => {
            let i = this.currentImage % this.images_walk.length;
            let path = this.images_walk[i];
            this.img = this.imageCache[path];
            this.currentImage++;
        }, 200); 
    }


}