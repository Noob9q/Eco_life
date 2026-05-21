// ========== Данные центров переработки в Алматы ==========
const recyclingLocations = [
    {
        name: "EcoService Almaty",
        address: "ул. Сейфуллина, 409, Алматы",
        phone: "+7 727 333-9595",
        types: "ПЭТ, ПЭНД, ПВХ"
    },
    {
        name: "Green Planet",
        address: "ул. Турусбекова, 125/1, Алматы",
        phone: "+7 705 123-4567",
        types: "Все виды пластика"
    },
    {
        name: "PlasticRecycle.kz",
        address: "пр. Абая, 156, Алматы",
        phone: "+7 708 555-0000",
        types: "ПЭТ, ПЭНД, ПВХ, ПП"
    },
    {
        name: "Recycling Center Almaty",
        address: "ул. Ауэзова, 42/1, Алматы",
        phone: "+7 727 444-7777",
        types: "Пластик, металл, стекло"
    },
    {
        name: "ЭкоПереработка",
        address: "ул. Жарокова, 227, Алматы",
        phone: "+7 700 888-2222",
        types: "ПЭТ, полиэтилен"
    },
    {
        name: "Green Solutions",
        address: "пр. Казыбек Би, 185, Алматы",
        phone: "+7 707 999-1111",
        types: "Все виды пластика"
    },
    {
        name: "Alt University Recycling",
        address: "Шевченко 97, Alt University, Алматы",
        phone: "+7 777 590 1276",
        types: "ПЭТ, ПЭНД, ПВХ, пленки - 1400тг/кг"
    }
];

// ========== Информация о пластике для модального окна ==========
const plasticInfo = {
    pet: {
        title: "ПЭТ-пластик (Полиэтилентерефталат)",
        content: "ПЭТ - самый распространенный пластик. Используется в бутылках для воды, сока, лимонадов. Также в упаковке пищевых продуктов.\n\nКак узнать: На дне видна цифра 1 или PET/PETE.\n\nПроцесс переработки: Пластик моется, сортируется, измельчается на хлопья, плавится и переходит в гранулы для производства новых изделий.\n\nЦена: 1400 тг за 1 кг"
    },
    pend: {
        title: "ПЭНД-пластик (Полиэтилен низкого давления)",
        content: "ПЭНД плотнее и используется в молочных кувшинах, сумках для покупок, контейнерах для пищи.\n\nКак узнать: Цифра 2 или HDPE/PEHD на изделии.\n\nПреимущества: Прочнее чем ПЭТ, выдерживает повторное использование и переработку.\n\nЦена: 1400 тг за 1 кг"
    },
    pvh: {
        title: "ПВХ-пластик (Поливинилхлорид)",
        content: "ПВХ - жесткий и долговечный пластик. Используется в строительстве (трубы, окна), электротехнике, виниловых изделиях, бутылках с маслом.\n\nКак узнать: Цифра 3 или PVC на изделии.\n\nВНИМАНИЕ: При сжигании ПВХ выделяет вредные вещества, поэтому переработка особенно важна!\n\nЦена: 1400 тг за 1 кг"
    },
    film: {
        title: "Полиэтиленовые пленки (тип 4)",
        content: "Тонкий и гибкий пластик в полиэтиленовых пакетах, пищевой упаковке, пленке для защиты товаров.\n\nКак узнать: Цифра 4 или LDPE на изделии.\n\nПроблема: Одна из самых загрязняющих окружающую среду пластмасс. Легко попадает в природу и попадает в животных.\n\nЦена: 1400 тг за 1 кг"
    }
};

// ========== AI Ответы ассистента ==========
const aiResponses = {
    "привет": "Привет! Я AI ассистент по переработке пластика. Я помогу тебе узнать про виды пластика, адреса центров в Алматы и как правильно сортировать отходы. Что хочешь узнать?",
    "что такое пластик": "Пластик - синтетический материал из нефти и газа. Разлагается 400+ лет! Вот почему переработка критична. Есть 7 типов пластика (цифры 1-7). Спроси про ПЭТ, ПЭНД или ПВХ!",
    "как переработать": "Просто! 1) Собери пластик, 2) Посмотри цифру на дне (1-7), 3) Помой, 4) Отнеси в центр. В Алматы 7+ центров! Alt University платит 1400 тг за 1 кг!",
    "где сдать": "Нажми кнопку 'Показать адреса' и увидишь все! Лучший вариант: Alt University (Шевченко 97, тел +7 777 590 1276) - 1400 тг за кг!",
    "виды пластика": "7 типов: 1-ПЭТ (бутылки), 2-ПЭНД (кувшины), 3-ПВХ (трубы), 4-Пленки, 5-ПП, 6-ПС, 7-Прочее. Нажми 📖 рядом с типом чтобы узнать детали!",
    "помочь планете": "1) Сортируй правильно, 2) Многоразовые сумки, 3) Многоразовые бутылки, 4) Избегай одноразовых, 5) Расскажи друзьям!",
    "сколько пластика": "400 млн тонн в год в мире! Только 9% переработано. Катастрофа! Твоя помощь спасает планету!",
    "сколько стоит": "Большинство центров берут бесплатно. Alt University платит 1400 тг/кг - выгодно!",
    "что можно сделать": "Из переработанного: ткани для одежды, мебель, горшки, оборудование, изоляция, новые бутылки и еще много!",
    "алматы": "7+ центров в Алматы! Лучший: Alt University (Шевченко 97, +7 777 590 1276, 1400тг/кг)",
    "экология": "Переработка спасает! Каждый кг: экономит энергию, спасает природу, снижает загрязнение!",
    "альт": "Alt University отличное место! Шевченко 97. Телефон +7 777 590 1276. 1400 тг за кг пластика! Рекомендую!",
    "калькулятор": "Используй калькулятор выше! Введи вес в кг и узнай сумму. 1 кг = 1400 тг!",
    "алматы адрес": "Alt University, Шевченко 97, Алматы. Телефон: +7 777 590 1276. Работают каждый день! Цена: 1400тг за килограмм пластика!",
    "default": "Спроси про: виды пластика (ПЭТ, ПЭНД, ПВХ), адреса в Алматы, цены, калькулятор, как помочь планете, процесс переработки!"
};

// ========== Состояние приложения ==========
let audioEnabled = false;
let textSizeMultiplier = 1;
let darkMode = localStorage.getItem('darkMode') === 'true';

// ========== Text-to-Speech функция ==========
function speakText(text, lang = 'ru-RU', force = false) {
    // force=true позволяет озвучивать даже если audioEnabled=false
    if (!force && !audioEnabled) return;
    
    try {
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;
        
        window.speechSynthesis.speak(utterance);
    } catch (e) {
        console.error('Ошибка синтеза речи:', e);
    }
}

// ========== Инициализация ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    setupAccessibilityControls();
    setupLocationButtons();
    setupChatbot();
    setupAudioButtons();
    setupKeyboardNavigation();
    setupCalculator();
    setupModalWindow();
    setupPlasticButtons();
});

// ========== Управление темой ==========
function initializeTheme() {
    applyTheme();
}

function applyTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    if (darkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️ День';
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.textContent = '🌙 Ночь';
    }
}

// ========== Контролы доступности ==========
function setupAccessibilityControls() {
    const audioToggle = document.getElementById('audio-toggle');
    const textSizeIncrease = document.getElementById('text-size-increase');
    const textSizeDecrease = document.getElementById('text-size-decrease');
    const themeToggle = document.getElementById('theme-toggle');
    
    audioToggle.addEventListener('click', () => {
        audioEnabled = !audioEnabled;
        audioToggle.setAttribute('aria-pressed', audioEnabled);
        audioToggle.textContent = audioEnabled ? '🔊 Аудио (ВКЛ)' : '🔊 Аудио (ВЫКЛ)';
        try {
            speakText(audioEnabled ? 'Аудио описания включены' : 'Аудио описания выключены');
        } catch (e) {
            console.error('Ошибка при озвучке:', e);
        }
    });
    
    textSizeIncrease.addEventListener('click', () => {
        textSizeMultiplier += 0.1;
        document.body.style.fontSize = (16 * textSizeMultiplier) + 'px';
        try {
            speakText('Размер текста увеличен');
        } catch (e) {
            console.error('Ошибка при озвучке:', e);
        }
    });
    
    textSizeDecrease.addEventListener('click', () => {
        if (textSizeMultiplier > 0.8) {
            textSizeMultiplier -= 0.1;
            document.body.style.fontSize = (16 * textSizeMultiplier) + 'px';
            try {
                speakText('Размер текста уменьшен');
            } catch (e) {
                console.error('Ошибка при озвучке:', e);
            }
        }
    });
    
    themeToggle.addEventListener('click', () => {
        darkMode = !darkMode;
        applyTheme();
        localStorage.setItem('darkMode', darkMode);
        try {
            speakText(darkMode ? 'Темная тема включена' : 'Светлая тема включена');
        } catch (e) {
            console.error('Ошибка при озвучке:', e);
        }
    });
}

// ========== Функции локаций ==========
function setupLocationButtons() {
    const showBtn = document.getElementById('show-locations');
    const clearBtn = document.getElementById('clear-locations');
    const locationsList = document.getElementById('locations-list');
    const mapContainer = document.getElementById('map-container');
    
    showBtn.addEventListener('click', () => {
        displayLocations();
        showBtn.hidden = true;
        clearBtn.hidden = false;
        mapContainer.hidden = false;
        try {
            speakText('Загрузка адресов мест переработки пластика в Алматы');
        } catch (e) {
            console.error('Ошибка при озвучке:', e);
        }
    });
    
    clearBtn.addEventListener('click', () => {
        locationsList.hidden = true;
        mapContainer.hidden = true;
        showBtn.hidden = false;
        clearBtn.hidden = true;
        try {
            speakText('Адреса скрыты');
        } catch (e) {
            console.error('Ошибка при озвучке:', e);
        }
    });
}

function displayLocations() {
    const locationsList = document.getElementById('locations-list');
    locationsList.innerHTML = '';
    
    recyclingLocations.forEach((location, index) => {
        const item = document.createElement('div');
        item.className = 'location-item';
        item.setAttribute('role', 'article');
        
        item.innerHTML = `
            <h3>${index + 1}. ${location.name}</h3>
            <p><strong>📍 Адрес:</strong> ${location.address}</p>
            <p><strong>📞 Телефон:</strong> <a href="tel:${location.phone}">${location.phone}</a></p>
            <p><strong>♻️ Типы пластика:</strong> ${location.types}</p>
            <button class="play-audio-btn" aria-label="Прослушать адрес ${location.name}" data-text="${location.name}, ${location.address}">🔊</button>
        `;
        
        locationsList.appendChild(item);
    });
    
    locationsList.hidden = false;
    setupAudioButtons();
}

// ========== Калькулятор ==========
function setupCalculator() {
    const weightInput = document.getElementById('plastic-weight');
    const totalPriceSpan = document.getElementById('total-price');
    const PRICE_PER_KG = 1400;
    
    if (weightInput) {
        weightInput.addEventListener('input', () => {
            const weight = parseFloat(weightInput.value) || 0;
            const total = weight * PRICE_PER_KG;
            totalPriceSpan.textContent = total.toLocaleString('ru-RU');
        });
        
        // Инициализация
        const initialWeight = parseFloat(weightInput.value) || 0;
        const initialTotal = initialWeight * PRICE_PER_KG;
        totalPriceSpan.textContent = initialTotal.toLocaleString('ru-RU');
    }
}

// ========== Модальное окно ==========
function setupModalWindow() {
    const modal = document.getElementById('plastic-modal');
    const closeBtn = document.getElementById('modal-close');
    const readBtn = document.getElementById('modal-read-btn');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.setAttribute('hidden', '');
            window.speechSynthesis.cancel();
        });
    }
    
    if (readBtn) {
        readBtn.addEventListener('click', () => {
            const bodyText = document.getElementById('modal-body').innerText;
            speakText(bodyText);
        });
    }
    
    // Закрыть при клике вне окна
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.setAttribute('hidden', '');
                window.speechSynthesis.cancel();
            }
        });
    }
}

// ========== Кнопки для показа информации о пластике ==========
function setupPlasticButtons() {
    const showTextBtns = document.querySelectorAll('.show-text-btn');
    
    showTextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const plasticType = btn.getAttribute('data-type');
            const info = plasticInfo[plasticType];
            
            if (info) {
                const modal = document.getElementById('plastic-modal');
                const modalTitle = document.getElementById('modal-title');
                const modalBody = document.getElementById('modal-body');
                
                modalTitle.textContent = info.title;
                modalBody.innerHTML = `<p>${info.content.replace(/\n/g, '</p><p>')}</p>`;
                
                modal.removeAttribute('hidden');
                modal.focus();
            }
        });
    });
}

// ========== Чатбот ==========
function setupChatbot() {
    const sendBtn = document.getElementById('send-btn');
    const userInput = document.getElementById('user-input');
    
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

function sendMessage() {
    const userInput = document.getElementById('user-input');
    const chatMessages = document.getElementById('chat-messages');
    const message = userInput.value.trim();
    
    if (!message) return;
    
    // Добавить сообщение пользователя
    const userMessageDiv = document.createElement('div');
    userMessageDiv.className = 'message user-message';
    userMessageDiv.setAttribute('role', 'article');
    userMessageDiv.innerHTML = `
        <strong>Ты:</strong> ${escapeHtml(message)}
    `;
    chatMessages.appendChild(userMessageDiv);
    
    // Получить ответ AI
    const response = getAiResponse(message);
    
    // Добавить ответ ассистента
    setTimeout(() => {
        const botMessageDiv = document.createElement('div');
        botMessageDiv.className = 'message bot-message';
        botMessageDiv.setAttribute('role', 'article');
        botMessageDiv.innerHTML = `
            <strong>🤖 Ассистент:</strong> ${escapeHtml(response)}
            <button class="play-audio-btn" aria-label="Прослушать ответ ассистента" data-text="${response}">🔊</button>
        `;
        chatMessages.appendChild(botMessageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Прослушивание ответа
        try {
            speakText(response, 'ru-RU', true); // force=true
        } catch (e) {
            console.error('Ошибка при озвучке:', e);
        }
        
        setupAudioButtons();
    }, 500);
    
    userInput.value = '';
    userInput.focus();
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAiResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    for (const key in aiResponses) {
        if (message.includes(key)) {
            return aiResponses[key];
        }
    }
    
    return aiResponses['default'];
}

// ========== Аудио кнопки ==========
function setupAudioButtons() {
    const audioButtons = document.querySelectorAll('.play-audio-btn');
    
    audioButtons.forEach(button => {
        // Удалить старые слушатели
        button.onclick = null;
        // Добавить новый обработчик напрямую
        button.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            let textToSpeak = '';
            
            // Проверить data-text атрибут (для чата и динамических кнопок)
            if (this.dataset.text) {
                textToSpeak = this.dataset.text;
            } 
            // Проверить data-type атрибут (для карточек пластика)
            else if (this.dataset.type) {
                const type = this.dataset.type;
                const info = plasticInfo[type];
                if (info) {
                    textToSpeak = info.title + '. ' + info.content;
                }
            }
            // Проверить текст в ближайшем контейнере (для адресов)
            else {
                const container = this.closest('article') || this.closest('.location-item');
                if (container) {
                    textToSpeak = container.innerText;
                }
            }
            
            if (textToSpeak) {
                console.log('Озвучиваю:', textToSpeak); // Отладка
                speakText(textToSpeak, 'ru-RU', true); // force=true всегда озвучивает
            }
        };
    });
}

// ========== Навигация клавиатурой ==========
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key === 'q') {
            e.preventDefault();
            document.getElementById('user-input').focus();
            try {
                speakText('Поле для ввода вопроса активно');
            } catch (err) {
                console.error('Ошибка:', err);
            }
        }
        
        if (e.altKey && e.key === 'l') {
            e.preventDefault();
            document.getElementById('show-locations').click();
        }
        
        if (e.altKey && e.key === 'a') {
            e.preventDefault();
            document.getElementById('audio-toggle').click();
        }
    });
}

// ========== Утилиты ==========
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ========== Запустить при загрузке ==========
window.addEventListener('load', () => {
    try {
        speakText('Добро пожаловать на сайт о переработке пластика. Используй кнопки аудио для прослушивания, и не забудь сортировать пластик!');
    } catch (e) {
        console.error('Ошибка при озвучке приветствия:', e);
    }
});
