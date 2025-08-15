const flowerImages = [
    'images/pink.png',
    'images/yeeloe.png',      
    'images/red.png',
    'images/orange.png',
    'images/white.png',
    'images/blue.png'
];



function createFlower() {
    const flower = document.createElement('div');
    flower.classList.add('flower');

    // Random horizontal position
    flower.style.left = Math.random() * window.innerWidth + 'px';

    // Random size
    const size = Math.random() * 20 + 20;
    flower.style.width = size + 'px';
    flower.style.height = size + 'px';

    // Random animation duration
    flower.style.animationDuration = (Math.random() * 3 + 3) + 's';

    // Random flower image
    const randomIndex = Math.floor(Math.random() * flowerImages.length);
    flower.style.backgroundImage = `url(${flowerImages[randomIndex]})`;

    document.querySelector('.flowers').appendChild(flower);

    // Remove after animation
    setTimeout(() => {
        flower.remove();
    }, 6000);
}

// Create flowers continuously
setInterval(createFlower, 300);
