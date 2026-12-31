class Character extends MovableObject {

    height = 100;
    y = 80;
    speed = 10;
    images_walk = [
        'img/character.png'
    ];

    images_jump = [
        'img/character_jump.png'
    ];
    world;

    constructor() {
        super().loadImage('img/character.png');
        this.loadImages(this.images_walk);
        this.loadImages(this.images_jump);
        this.applyGravity();

        this.animate();
    }

    animate() {


        setInterval(() => {

            if (this.isAboveGround()) {
                this.playAnimation(this.images_jump);
            } else {

            if (this.world.keyboard.RIGHT && this.x < this.world.level.level_end_x) {
                this.moveRight();
                this.walking_sound.play();
                 this.otherDirection = false;
            }
            }

            if (this.world.keyboard.LEFT && this.x > 0) {
                this.moveLeft();
                this.otherDirection = true;
            }

            if (this.world.keyboard.Space && !this.isAboveGround()) {
                this.jump();
            }

            this.world.camera_x = -this.x + 100;

        }, 1000 / 60);



        setInterval(() => {

            if (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) {  
            this.playAnimation(this.images_walk);
            }
        }, 50);
    }

    jump() {
        this.speedY = 15;
    }

}
