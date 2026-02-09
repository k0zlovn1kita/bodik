const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const valentineCard = document.getElementById('valentine-card');
const successMusic = document.getElementById('music');

// 1. Сразу ставим громкость на 50%
if (successMusic) {
    successMusic.volume = 0.5;
}

// 2. Глобальный "разблокировщик" звука для браузера
// Как только она кликнет хоть куда-то (даже в кнопку ДА), звук станет легальным
const unlockAudio = () => {
    successMusic.play().then(() => {
        successMusic.pause(); // Включаем и сразу на паузу (подготовка)
        successMusic.currentTime = 0;
    }).catch(e => console.log("Звук ждет клика"));
    document.removeEventListener('click', unlockAudio);
};
document.addEventListener('click', unlockAudio);

let yesSize = 18;
let noClickCount = 0;

const phrases = [
    "Ты уверена?",
    "Реально уверена??",
    "Подумай еще раз, коть",
    "Это твой последний шанс!",
    "А если я обижусь?",
    "Ну и ладно, пойду плакать...",
    "Ты разбиваешь мне сердце, злюка ;(",
    "Я сейчас вызову полицию!",
    "Нажми уже 'Да', не будь букой ❤️"
];


yesBtn.addEventListener('click', (e) => {
    // Чтобы музыка успела стартануть до смены HTML
    if (successMusic) {
        successMusic.play().catch(error => console.log("Ошибка:", error));
    }

    valentineCard.innerHTML = `
        <img src="101.gif" alt="Success" style="width: 450px; max-width: 90vw; height: auto;">
        <h1 style="font-size: 40px;">УРААА!</h1>
        <h1 style="font-size: 30px;">❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️</h1>
    `;
});

// 4. Логика кнопки "НЕТ"
noBtn.addEventListener('click', () => {
    noClickCount++;
    
    yesSize += 15;
    yesBtn.style.fontSize = `${yesSize}px`;
    yesBtn.style.padding = `${yesSize/2}px ${yesSize}px`;

    if (noClickCount < phrases.length) {
        noBtn.innerText = phrases[noClickCount];
    } else {
        noBtn.innerText = phrases[phrases.length - 1];
    }
});