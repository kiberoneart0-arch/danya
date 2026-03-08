// Ждём полной загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    // Элементы игры
    const flowerContainer = document.getElementById('flower-container');
    const scoreSpan = document.getElementById('score');
    const resetButton = document.getElementById('reset-game');
    
    // Переменные состояния игры
    let collectedCount = 0; // Сколько цветов уже в вазе (собрано)
    const totalFlowers = 5;  // Сколько нужно собрать
    
    // Типы цветов для разнообразия
    const flowerTypes = ['flower', 'tulip', 'rose', 'daisy', 'sunflower'];
    
    // --- Функция для создания одного цветка ---
    function createFlower() {
        const flower = document.createElement('div');
        // Добавляем основной класс и случайный дополнительный тип
        flower.classList.add('flower');
        const randomType = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
        if (randomType !== 'flower') { // 'flower' у нас базовый с эмодзи 🌸, если не добавляем лишний класс
            flower.classList.add(randomType);
        }
        
        // Добавляем обработчик клика
        flower.addEventListener('click', collectFlower);
        return flower;
    }
    
    // --- Функция сбора цветка ---
    function collectFlower(event) {
        const flower = event.currentTarget;
        
        // Если цветок уже исчезает или игра завершена, ничего не делаем
        if (flower.style.opacity === '0' || collectedCount >= totalFlowers) return;
        
        // "Срываем" цветок (делаем его невидимым и убираем возможность клика)
        flower.style.opacity = '0';
        flower.style.pointerEvents = 'none';
        
        // Увеличиваем счёт
        collectedCount++;
        scoreSpan.textContent = collectedCount;
        
        // Анимация сбора (дополнительная)
        flower.style.transform = 'scale(1.5)';
        setTimeout(() => {
            flower.style.transform = 'scale(0)';
        }, 100);
        
        // Проверка победы
        if (collectedCount === totalFlowers) {
            setTimeout(winGame, 300); // Небольшая задержка для последнего цветка
        }
    }
    
    // --- Функция, вызываемая при победе ---
    function winGame() {
        // Показываем сообщение и кнопку сброса
        alert('🌸 Букет собран! С праздником, мамочка! 🌸');
        
        // Меняем заголовок игры
        document.querySelector('.game-title').textContent = '🎉 Букет готов! С 8 Марта! 🎉';
        
        // Показываем кнопку рестарта
        resetButton.style.display = 'block';
        
        // Можно добавить конфетти (простую имитацию)
        createConfetti();
    }
    
    // --- Простая имитация конфетти (для радости) ---
    function createConfetti() {
        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            confetti.textContent = '🌸';
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10%';
            confetti.style.fontSize = (Math.random() * 20 + 20) + 'px';
            confetti.style.opacity = Math.random();
            confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear`;
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';
            document.body.appendChild(confetti);
            
            // Удаляем конфетти через анимацию
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
        
        // Добавляем ключевые кадры для анимации падения, если их ещё нет
        if (!document.querySelector('#confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes fall {
                    0% { transform: translateY(0) rotate(0deg); }
                    100% { transform: translateY(100vh) rotate(720deg); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // --- Функция сброса игры (новая игра) ---
    function resetGame() {
        // Очищаем контейнер с цветами
        flowerContainer.innerHTML = '';
        
        // Сбрасываем счёт
        collectedCount = 0;
        scoreSpan.textContent = collectedCount;
        
        // Возвращаем заголовок
        document.querySelector('.game-title').textContent = '🎮 Собери для мамы весенний букет 🎮';
        
        // Прячем кнопку сброса
        resetButton.style.display = 'none';
        
        // Создаём новые цветы
        for (let i = 0; i < totalFlowers; i++) {
            const flower = createFlower();
            flowerContainer.appendChild(flower);
        }
    }
    
    // --- Начальная инициализация ---
    function initGame() {
        resetGame(); // Просто используем сброс для первичной загрузки
    }
    
    // Добавляем обработчик на кнопку сброса
    resetButton.addEventListener('click', resetGame);
    
    // Запускаем игру
    initGame();
    
    // Небольшой интерактив: приветственное сообщение при загрузке (можно убрать, если надо)
    setTimeout(() => {
        alert('🌷 Нажми на цветы, чтобы собрать букет для мамы! 🌷');
    }, 500);
});