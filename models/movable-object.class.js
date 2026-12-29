class MovableObject {
    x = 120;
    y = 280;
    img;
    height = 100;
    width = 100;
    imageCache = {};
    currentImage = 0;
    speed = 0.15;
    otherDirection = false;

    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    loadImages(arr) {
        arr.forEach((path) => {
            let img = new Image();
            img.src = path;
            img.style = 'transform: scaleX(-1)';
            this.imageCache[path] = img;
        });
    }

    moveRight() {
    }

    moveLeft() {
       setInterval(() => {
            this.x -= 0.15;
        }, 1000 / 60);
    }
}