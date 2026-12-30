class Endboss extends MovableObject {
    height = 500;
    width = 300;
    y =10;

    images_walk = [
        'img/endboss.png'
    ];
    world;

    constructor() {
        super().loadImage(this.images_walk[0]);
        this.loadImages(this.images_walk);
        this.x = 700;
        this.animate();
    }
    
    animate() {
        setInterval(() => {
            this.playAnimation(this.images_walk);
        }, 200); 
    }
}