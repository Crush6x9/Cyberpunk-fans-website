let score = 0;
let isGameOver = false;
let isGameStarted = false;
let gameloop;
let scoreloop;
let currentIndex = 0;

const player = document.querySelector('#player');
const enemy = document.querySelector('#enemy');
const enemys = document.querySelector('#enemys');
const scoreEle = document.getElementById('score');
const reset = document.getElementById('reset');
const gameContainer = document.getElementById('game');
const navLinks = document.querySelectorAll('.nav-link');
const slider = document.getElementById('image-slider');
const images = slider.querySelectorAll('img');
const totalImages = images.length;
const contact_button = document.getElementById('contact-button')

enemy.style.animation = 'none';
enemy.style.left = '700px';
scoreEle.textContent = `Score : ${score}`;

reset.addEventListener('click', () => {
    if (!isGameStarted || isGameOver) {
        resetGame();
        startGame();
    }
});

function startGame() {
    isGameStarted = true;
    isGameOver = false;

    enemy.style.animation = 'block 1.4s linear infinite';
    gameContainer.classList.add('game-running');

    gameloop = setInterval(() => {
        const playerBottom = parseFloat(getComputedStyle(player).getPropertyValue('bottom'));
        const enemyLeft = parseFloat(getComputedStyle(enemy).getPropertyValue('left'));

        if (enemyLeft < 45 && enemyLeft > 0 && playerBottom <= 25) {
            endGame();
        }
    }, 50);

    scoreloop = setInterval(() => {
        if (!isGameOver) {
            score++;
            scoreEle.textContent = `Score : ${score}`;
        }
    }, 100);
}

function resetGame() {
    enemy.style.animation = 'none';
    enemy.style.left = '700px';

    clearInterval(gameloop);
    clearInterval(scoreloop);

    score = 0;
    isGameOver = false;
    
    scoreEle.textContent = `Score : ${score}`;
}

function endGame() {
    isGameOver = true;

    enemy.style.animation = 'none';
    enemy.style.left = `${enemy.offsetLeft}px`;

    clearInterval(gameloop);
    clearInterval(scoreloop);

    alert(`Game Over!\n\nYour score: ${score}`);
}

window.addEventListener('keydown', (event) => {
    if (event.code === 'Space' && isGameStarted && !isGameOver) {
        if (!player.classList.contains('jumpclass1')) {
            player.classList.add('jumpclass1');

            setTimeout(() => {
                player.classList.remove('jumpclass1');
            }, 300);
        }
    }
    
    if (event.code === 'Space') {
        if (!enemys.classList.contains("jumpclass2")) {
            enemys.classList.add("jumpclass2");

            setTimeout(() => {
                enemys.classList.remove('jumpclass2');
            }, 300);
        }
    }
});

document.getElementById("buy").onclick = function(){
    window.location.href = "https://www.cyberpunk.net/us/zh-cn/buy";
}

navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        if (this.id === 'go-bottom') {
            event.preventDefault();
            document.getElementById('bottom').scrollIntoView({ behavior: 'smooth' });
        }

        navLinks.forEach(link => link.style.backgroundColor = '');

        this.style.backgroundColor = '#04f4fc';
    });
});

function prevImage() {
    currentIndex = (currentIndex - 1 + totalImages) % totalImages;
    updateSlider();
}

function nextImage() {
    currentIndex = (currentIndex + 1) % totalImages;
    updateSlider();
}

function updateSlider() {
    const slideWidth = images[0].clientWidth;
    slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}

window.addEventListener('resize', updateSlider);

document.getElementById("art").onclick = function() {
    window.location.href = "https://www.cyberpunk.net/artbook/zh-cn/";
}

contact_button.addEventListener('click', function(event) {
        event.preventDefault();
        document.getElementById('top-img').scrollIntoView({ behavior: 'smooth' });
});