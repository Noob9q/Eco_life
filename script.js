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

// ========== AI Ответы ассистента ==========
const aiResponses = {
    "привет": "Привет! Я AI ассистент по переработке пластика. Спроси меня про виды пластика, как его перерабатывают или где его сдать в Алматы!",
    "что такое пластик": "Пластик - это синтетический материал, созданный из нефти и природного газа. Он очень долго разлагается (400+ лет), поэтому переработка критически важна для окружающей среды.",
    "как переработать пластик": "Переработка пластика: 1) Отсортируй пластик по типам (смотри номер на дне), 2) Помой его, 3) Отнеси в центр переработки, 4) Он будет переработан во вторичное сырье!",
    "где сдать пластик": "Нажми кнопку 'Показать адреса переработки' чтобы увидеть все центры в Алматы. Там есть полная информация с телефонами!",
    "виды пластика": "Основные виды: 1) ПЭТ (бутылки), 2) ПЭНД (кувшины), 3) ПВХ (трубы), 4) ПЭ (пленки), 5) ПП (контейнеры), 6) ПС (посуда), 7) Прочий пластик.",
    "как помочь планете": "Можешь: 1) Сортировать пластик, 2) Использовать многоразовые сумки, 3) Выбирать товары без пластика, 4) Поделиться информацией с друзьями!",
    "сколько пластика в мире": "Каждый год производится около 400 миллионов тонн пластика, но только 9% переработано. Это огромная проблема!",
    "сколько стоит сдать пластик": "В большинстве центров в Алматы можешь сдать пластик бесплатно. Позвони в ближайший центр чтобы узнать точно!",
    "что из пластика можно сделать": "Из переработанного пластика делают: ткани для одежды, мебель, уличное оборудование, цветочные горшки, изоляцию и многое другое!",
    "алматы": "В Алматы есть более 15 центров переработки пластика! Нажми кнопку 'Показать адреса' чтобы найти ближайший к тебе.",
    "экология": "Переработка пластика - это часть спасения экологии! Каждая тонна переработанного пластика - это меньше загрязнения окружающей среды.",
    "default": "Интересный вопрос! Я знаю много о пластике и переработке. Спроси про конкретный тип пластика, адреса в Алматы или как помочь планете!"
};

// ========== Состояние приложения ==========
let audioEnabled = false;
let textSizeMultiplier = 1;
let darkMode = localStorage.getItem('darkMode') === 'true';

// ========== Text-to-Speech функция ==========
function speakText(text, lang = 'ru-RU') {
    if (!audioEnabled) return;
    
    // Отмена предыдущего синтеза если есть
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 0.9;
    
    window.speechSynthesis.speak(utterance);
}

// ========== Инициализация ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    setupAccessibilityControls();
    setupLocationButtons();
    setupChatbot();
    setupAudioButtons();
    setupKeyboardNavigation();
});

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
        speakText(audioEnabled ? 'Аудио описания включены' : 'Аудио описания выключены');
    });
    
    textSizeIncrease.addEventListener('click', () => {
        textSizeMultiplier += 0.1;
        document.body.style.fontSize = (16 * textSizeMultiplier) + 'px';
        speakText('Размер текста увеличен');
    });
    
    textSizeDecrease.addEventListener('click', () => {
        if (textSizeMultiplier > 0.8) {
            textSizeMultiplier -= 0.1;
            document.body.style.fontSize = (16 * textSizeMultiplier) + 'px';
            speakText('Размер текста уменьшен');
        }
    });
    
    // Переключение темы
    themeToggle.addEventListener('click', () => {
        darkMode = !darkMode;
        applyTheme();
        localStorage.setItem('darkMode', darkMode);
        speakText(darkMode ? 'Темная тема включена' : 'Светлая тема включена');
    });
}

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
        speakText('Загрузка адресов мест переработки пластика в Алматы');
    });
    
    clearBtn.addEventListener('click', () => {
        locationsList.hidden = true;
        mapContainer.hidden = true;
        showBtn.hidden = false;
        clearBtn.hidden = true;
        speakText('Адреса скрыты');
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
    
    // Добавить слушатель к кнопкам аудио в локациях
    setupAudioButtons();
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
        <button class="play-audio-btn" aria-label="Прослушать твой вопрос" data-text="${message}">🔊</button>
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
        
        // Прослушивание ответа если аудио включено
        speakText(response);
        
        // Добавить слушатель к новой кнопке
        setupAudioButtons();
    }, 500);
    
    userInput.value = '';
    userInput.focus();
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAiResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Поиск в словаре ответов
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
        button.removeEventListener('click', handleAudioButtonClick);
        // Добавить новый слушатель
        button.addEventListener('click', handleAudioButtonClick);
    });
}

function handleAudioButtonClick(e) {
    e.preventDefault();
    const text = this.dataset.text;
    if (text) {
        speakText(text);
    }
}

// ========== Аудио для главного введения ==========
function setupIntroAudio() {
    const playIntroBtn = document.getElementById('play-intro');
    const introText = document.getElementById('intro-text').textContent;
    
    if (playIntroBtn) {
        playIntroBtn.addEventListener('click', () => {
            speakText(introText);
        });
    }
}

// ========== Навигация клавиатурой ==========
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Alt + Q для фокуса на поле ввода чата
        if (e.altKey && e.key === 'q') {
            e.preventDefault();
            document.getElementById('user-input').focus();
            speakText('Поле для ввода вопроса активно');
        }
        
        // Alt + L для показа локаций
        if (e.altKey && e.key === 'l') {
            e.preventDefault();
            document.getElementById('show-locations').click();
        }
        
        // Alt + A для переключения аудио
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

// ========== Запустить после загрузки ==========
window.addEventListener('load', () => {
    setupIntroAudio();
    // Автоматический вывод приветствия при загрузке
    setTimeout(() => {
        speakText('Добро пожаловать на сайт о переработке пластика. Используй кнопки аудио для прослушивания описаний, и не забудь сортировать пластик!');
    }, 1000);
});

// ========== Поддержка темной темы ==========
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.style.background = '#1a1a1a';
    document.body.style.color = '#f0f0f0';
}

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (e.matches) {
        document.body.style.background = '#1a1a1a';
        document.body.style.color = '#f0f0f0';
    } else {
        document.body.style.background = '#f5f5f5';
        document.body.style.color = '#333';
    }
});
