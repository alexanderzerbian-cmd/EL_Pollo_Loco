class Character extends MovableObject {

    height = 100;
    y = 280;
    speed = 10;
    images_walk = [
        'img/character.png'
    ];
    world;

    constructor() {
        super().loadImage('img/character.png');
        this.loadImages([this.images_walk]);

        this.animate();
    }

    animate() {


        setInterval(() => {
            if (this.world.keyboard.RIGHT && this.x < this.world.level.level_end_x) {
                this.x += this.speed;
                this.otherDirection = false;
            }

            if (this.world.keyboard.LEFT && this.x > 0) {
                this.x -= this.speed;
                this.otherDirection = true;
            }
            this.world.camera_x = -this.x + 100;

        }, 1000 / 60);



        setInterval(() => {

            if (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) {  

            let i = this.currentImage % this.images_walk.length;
            let path = this.images_walk[i];
            this.img = this.imageCache[path];
            this.currentImage++;
            }
        }, 50);
    }

    jump() {
        this.speedY = 15;
        this.applyGravity();
    }

}
