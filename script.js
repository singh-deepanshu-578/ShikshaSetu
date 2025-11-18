const screens = {
    splash: document.getElementById('splash-screen'),
    welcome: document.getElementById('welcome-screen'),
    chat: document.getElementById('chat-screen'),
    test: document.getElementById('test-screen'),
    results: document.getElementById('results-screen')
};
const welcomeForm = document.getElementById('welcome-form');
const userDetailsDiv = document.getElementById('user-details');
const studentNameInput = document.getElementById('studentName');
const languagePrefSelect = document.getElementById('languagePref');
const skillLevelSelect = document.getElementById('skillLevel');
// Labels for translation
const nameLabel = document.getElementById('nameLabel');
const langLabel = document.getElementById('langLabel');
const skillLabel = document.getElementById('skillLabel');
const skillBeginner = document.getElementById('skillBeginner');
const skillIntermediate = document.getElementById('skillIntermediate');
const startBtn = document.getElementById('startBtn');

const chatContainer = document.querySelector('.chat-messages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const micButton = document.getElementById('micButton');
const mockTestBtn = document.getElementById('mockTestBtn');
const testForm = document.getElementById('test-form');
const continueLearningBtn = document.getElementById('continue-learning-btn');
const resultsTitle = document.getElementById('results-title');
const resultsText = document.getElementById('results-text');

let userPreferences = {};

// --- Translations Object ---
const translations = {
    en: {
        nameLabel: 'Your Name:',
        studentNamePlaceholder: 'e.g., Priya',
        langLabel: 'Language Preference:',
        skillLabel: 'Your Skill Level:',
        skillBeginner: 'Beginner',
        skillIntermediate: 'Intermediate',
        startBtn: 'Start Learning'
    },
    hi: {
        nameLabel: 'आपका नाम:',
        studentNamePlaceholder: 'जैसे, प्रिया',
        langLabel: 'अपनी भाषा चुनें:',
        skillLabel: 'आपका पढ़ाई का लेवल क्या है?',
        skillBeginner: 'शुरुआती (Beginner)',
        skillIntermediate: 'मध्यम (Intermediate)',
        startBtn: 'पढ़ाई शुरू करें'
    },
    kumaoni: {
        nameLabel: 'तुमहार नाम:',
        studentNamePlaceholder: 'जांन, प्रिया',
        langLabel: 'अपणि भाषा चुना:',
        skillLabel: 'तुमहार पढ़णक स्तर क्या छ?',
        skillBeginner: 'शुरुआती (Beginner)',
        skillIntermediate: 'मध्यम (Intermediate)',
        startBtn: 'पढ़ाई शुरू करा'
    },
    pa: {
        nameLabel: 'ਤੁਹਾਡਾ ਨਾਮ:',
        studentNamePlaceholder: 'ਜਿਵੇਂ, ਪ੍ਰਿਆ',
        langLabel: 'ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ:',
        skillLabel: 'ਤੁਹਾਡਾ ਪੜ੍ਹਾਈ ਦਾ ਪੱਧਰ ਕੀ ਹੈ?',
        skillBeginner: 'ਸ਼ੁਰੂਆਤੀ (Beginner)',
        skillIntermediate: 'ਮੱਧਮ (Intermediate)',
        startBtn: 'ਪੜ੍ਹਾਈ ਸ਼ੁਰੂ ਕਰੋ'
    }
};

const testTranslations = {
    en: {
        title: 'Mock Test',
        submitBtn: 'Submit Test',
        q1: '1. What is the capital of India?',
        q1_opts: { a: 'Mumbai', b: 'New Delhi', c: 'Kolkata' },
        q2: '2. Which planet is known as the Red Planet?',
        q2_opts: { a: 'Mars', b: 'Jupiter', c: 'Venus' },
        answers: { q1: 'b', q2: 'a' },
        results: {
            pass_100: 'Congratulations! You scored 100% marks.',
            pass_50: 'Congratulations! You scored 50% marks.',
            fail: "OOOhhhooo, you couldn't clear the exam."
        }
    },
    hi: {
        title: 'मॉक टेस्ट',
        submitBtn: 'टेस्ट जमा करें',
        q1: '१. भारत की राजधानी क्या है?',
        q1_opts: { a: 'मुंबई', b: 'नई दिल्ली', c: 'कोलकाता' },
        q2: '२. किस ग्रह को लाल ग्रह के नाम से जाना जाता है?',
        q2_opts: { a: 'मंगल', b: 'बृहस्पति', c: 'शुक्र' },
        answers: { q1: 'b', q2: 'a' },
        results: {
            pass_100: 'मुबारक हो! आपने 100% अंक प्राप्त किए।',
            pass_50: 'मुबारक हो! आपने 50% अंक प्राप्त किए।',
            fail: 'ओह्ह्हो, आप परीक्षा पास नहीं कर सके।'
        }
    },
    kumaoni: {
        title: 'मॉक टेस्ट',
        submitBtn: 'टेस्ट जमा करा',
        q1: '१. भारतै राजधानी क्या छ?',
        q1_opts: { a: 'मुंबई', b: 'नई दिल्ली', c: 'कोलकाता' },
        q2: '२. कौन ग्रह लाल ग्रह नाम से जाणूंछ?',
        q2_opts: { a: 'मंगल', b: 'बृहस्पति', c: 'शुक्र' },
        answers: { q1: 'b', q2: 'a' },
        results: {
            pass_100: 'बधाई! तुमल 100% अंक हासिल करी।',
            pass_50: 'बधाई! तुमल 50% अंक हासिल करी।',
            fail: 'ओह्ह्हो, तुम परीक्षा पास नि कर सक्या।'
        }
    },
    pa: {
        title: 'ਮੌਕ ਟੈਸਟ',
        submitBtn: 'ਟੈਸਟ ਜਮ੍ਹਾਂ ਕਰੋ',
        q1: '੧. ਭਾਰਤ ਦੀ ਰਾਜਧਾਨੀ ਕੀ ਹੈ?',
        q1_opts: { a: 'ਮੁੰਬਈ', b: 'ਨਵੀਂ ਦਿੱਲੀ', c: 'ਕੋਲਕਾਤਾ' },
        q2: '੨. ਕਿਹੜੇ ਗ੍ਰਹਿ ਨੂੰ ਲਾਲ ਗ੍ਰਹਿ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?',
        q2_opts: { a: 'ਮੰਗਲ', b: 'ਬ੍ਰਹਿਸਪਤੀ', c: 'ਸ਼ੁੱਕਰ' },
        answers: { q1: 'b', q2: 'a' },
        results: {
            pass_100: 'ਮੁਬਾਰਕਾਂ! ਤੁਸੀਂ 100% ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ।',
            pass_50: 'ਮੁਬਾਰਕਾਂ! ਤੁਸੀਂ 50% ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ।',
            fail: 'ਓਹ੍ਹੋ, ਤੁਸੀਂ ਪ੍ਰੀਖਿਆ ਪਾਸ ਨਹੀਂ ਕਰ ਸਕੇ।'
        }
    }
};

// --- SVG Icons and Logo ---
const playIcon = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.683 2.929 11 3.146 11 3.586v16.828c0 .44-.317.657-.707.354L5.586 15z"></path></svg>`;
const stopIcon = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;
const appLogoBase64 = "data:image/png;base64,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";


// --- Speech Recognition Setup ---
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let isRecording = false;
if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'hi-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => { isRecording = true; micButton.classList.add('recording'); };
    recognition.onend = () => { isRecording = false; micButton.classList.remove('recording'); };
    recognition.onresult = (event) => { userInput.value = event.results[0][0].transcript; handleUserQuery(); };
    recognition.onerror = (event) => { console.error("Speech recognition error:", event.error); addMessage('ai', "Sorry, I couldn't understand your voice."); };
} else {
    micButton.style.display = 'none';
}

// --- Initial App Logic ---
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        screens.splash.classList.add('hidden');
        updateWelcomeScreenLanguage(); // Set initial language
        showScreen('welcome');
    }, 3000);
});

languagePrefSelect.addEventListener('change', updateWelcomeScreenLanguage);

function showScreen(screenId) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    if (screens[screenId]) {
        screens[screenId].classList.add('active');
    }
}

function updateWelcomeScreenLanguage() {
    const selectedLang = languagePrefSelect.value;
    // Show the rest of the form only when a language is selected
    if (selectedLang) {
        userDetailsDiv.classList.add('visible');
    } else {
        userDetailsDiv.classList.remove('visible');
        return;
    }

    const content = translations[selectedLang];

    nameLabel.innerText = content.nameLabel;
    studentNameInput.placeholder = content.studentNamePlaceholder;
    langLabel.innerText = content.langLabel;
    skillLabel.innerText = content.skillLabel;
    skillBeginner.innerText = content.skillBeginner;
    skillIntermediate.innerText = content.skillIntermediate;
    startBtn.innerText = content.startBtn;
}

function getGreeting(langCode) {
    const hour = new Date().getHours();
    if (langCode === 'en') {
        if (hour >= 5 && hour < 12) return 'Good morning';
        if (hour >= 12 && hour < 17) return 'Good afternoon';
        return 'Good evening';
    }
    if (langCode === 'hi') return 'नमस्ते';
    if (langCode === 'pa') return 'Sat Sri Akal';
    if (langCode === 'kumaoni') return 'नमस्कार';
    return 'Hello'; // Fallback
}

welcomeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    userPreferences = {
        name: studentNameInput.value,
        language: languagePrefSelect.options[languagePrefSelect.selectedIndex].text,
        languageCode: languagePrefSelect.value,
        skillLevel: skillLevelSelect.value,
    };
    showScreen('chat');

    const greeting = getGreeting(userPreferences.languageCode);
    let welcomeMessage = '';

    switch (userPreferences.languageCode) {
        case 'en':
            welcomeMessage = `${greeting} ${userPreferences.name}! I am ShikshaSetu, your personal AI tutor. I see you want to learn in English at a ${userPreferences.skillLevel} level. How can I help you begin?`;
            break;
        case 'hi':
            welcomeMessage = `${greeting} ${userPreferences.name}! मैं शिक्षासेतु हूँ, आपका पर्सनल AI ट्यूटर। आप ${userPreferences.skillLevel} लेवल पर हिन्दी में सीखना चाहते हैं। मैं आपकी क्या मदद कर सकता हूँ?`;
            break;
        case 'pa':
            welcomeMessage = `${greeting} ${userPreferences.name}! ਮੈਂ ਸ਼ਿਕਸ਼ਾਸੇਤੁ ਹਾਂ, ਤੁਹਾਡਾ ਨਿੱਜੀ AI ਟਿਊਟਰ। ਤੁਸੀਂ ${userPreferences.skillLevel} ਪੱਧਰ 'ਤੇ ਪੰਜਾਬੀ ਵਿੱਚ ਸਿੱਖਣਾ ਚਾਹੁੰਦੇ ਹੋ। ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?`;
            break;
        case 'kumaoni':
            welcomeMessage = `${greeting} ${userPreferences.name}! मैं शिक्षासेतु छुं, तुम्हार व्यक्तिगत AI ट्यूटर। तुम ${userPreferences.skillLevel} स्तर पर कुमाऊँनी में শিখण चाणा छा। मैं तुम्हारि क्या मदद कर सकूं?`;
            break;
        default:
            welcomeMessage = `${greeting} ${userPreferences.name}! I am ShikshaSetu, your personal AI tutor. How can I help you begin?`;
    }

    addMessage('ai', welcomeMessage);
});

// --- Chat Functionality ---
sendButton.addEventListener('click', handleUserQuery);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleUserQuery(); });
micButton.addEventListener('click', () => {
    if (isRecording) { recognition.stop(); } else { try { recognition.start(); } catch (e) { console.error("Recognition start error:", e); } }
});

function handleUserQuery() {
    const query = userInput.value.trim();
    if (!query) return;
    addMessage('user', query);
    userInput.value = '';
    showTypingIndicator();
    getAiResponse(query);
}

async function getAiResponse(prompt) {
    const apiKey = "AIzaSyAfrpLNEZIvuftVCWSdy4O06ovDprC-Rb4";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
    const systemPrompt = `You are 'ShikshaSetu,' an AI tutor. The user's name is ${userPreferences.name}, their preferred language is ${userPreferences.language}, and their skill level is ${userPreferences.skillLevel}. Your primary task is to answer in the user's preferred language and dialect. Explain academic concepts simply. Do not use English words in parentheses.`;

    const payload = { contents: [{ parts: [{ text: prompt }] }], systemInstruction: { parts: [{ text: systemPrompt }] }, };
    try {
        const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) { throw new Error(`API Error: ${response.status}`); }
        const result = await response.json();
        removeTypingIndicator();
        const aiText = result.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) { addMessage('ai', aiText); } else { addMessage('ai', "Sorry, I couldn't find an answer."); }
    } catch (error) {
        console.error("Error fetching AI response:", error);
        removeTypingIndicator();
        addMessage('ai', "Oops! Something went wrong.");
    }
}

function addMessage(sender, text) {
    let messageWrapper = document.createElement('div');
    messageWrapper.className = `message-wrapper ${sender === 'user' ? 'user-message-wrapper' : 'ai-message-wrapper'}`;
    let messageHtml = '';
    if (sender === 'user') {
        messageHtml = `
                    <div class="message-bubble user-bubble"><p>${text}</p></div>
                    <div class="message-avatar user-avatar">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd" /></svg>
                    </div>`;
    } else {
        let formattedText = text.replace(/\n/g, '<br>');
        messageHtml = `
                    <img src="favicon_io/favicon-32x32.png" alt="ShikshaSetu Logo" class="message-avatar"/>
                    <div class="message-bubble ai-bubble">
                        <p>${formattedText}</p>
                        <button class="speak-btn" data-playing="false">${playIcon}</button>
                    </div>`;
    }
    messageWrapper.innerHTML = messageHtml;
    if (sender === 'ai') {
        const speakButton = messageWrapper.querySelector('.speak-btn');
        speakButton.addEventListener('click', () => {
            if (speakButton.dataset.playing === 'true') { window.speechSynthesis.cancel(); } else { speakText(text, speakButton); }
        });
    }
    chatContainer.appendChild(messageWrapper);
    chatContainer.parentElement.scrollTop = chatContainer.parentElement.scrollHeight;
}

function showTypingIndicator() {
    const typingHtml = `<div id="typing-indicator" class="message-wrapper ai-message-wrapper"><img src="favicon_io/favicon-32x32.png" alt="ShikshaSetu Logo" class="message-avatar"/><div class="message-bubble ai-bubble"><div class="flex items-center space-x-2"><div class="typing-indicator-dot"></div><div class="typing-indicator-dot"></div><div class="typing-indicator-dot"></div></div></div></div>`;
    chatContainer.insertAdjacentHTML('beforeend', typingHtml);
    chatContainer.parentElement.scrollTop = chatContainer.parentElement.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) { indicator.remove(); }
}

let availableVoices = [];
speechSynthesis.onvoiceschanged = () => { availableVoices = speechSynthesis.getVoices(); };
function speakText(text, button) {
    window.speechSynthesis.cancel();
    let cleanText = text.replace(/ShikshaSetu/g, 'Shiksha Setu');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    let languageCode = 'en-IN';
    if (/[\u0900-\u097F]/.test(text)) { languageCode = 'hi-IN'; }
    else if (/[\u0A00-\u0A7F]/.test(text)) { languageCode = 'pa-IN'; }
    utterance.lang = languageCode;
    const voice = availableVoices.find(v => v.lang === languageCode);
    if (voice) { utterance.voice = voice; }
    utterance.rate = 0.9;
    utterance.onstart = () => {
        document.querySelectorAll('.speak-btn').forEach(btn => { btn.innerHTML = playIcon; btn.dataset.playing = 'false'; });
        button.innerHTML = stopIcon; button.dataset.playing = 'true';
    };
    utterance.onend = () => { button.innerHTML = playIcon; button.dataset.playing = 'false'; };
    window.speechSynthesis.speak(utterance);
}

// --- Mock Test Functionality ---
function populateMockTest() {
    const lang = userPreferences.languageCode || 'en';
    const content = testTranslations[lang];

    document.getElementById('test-title').innerText = content.title;
    document.getElementById('q1-text').innerText = content.q1;
    document.getElementById('q1a-label').innerText = content.q1_opts.a;
    document.getElementById('q1b-label').innerText = content.q1_opts.b;
    document.getElementById('q1c-label').innerText = content.q1_opts.c;

    document.getElementById('q2-text').innerText = content.q2;
    document.getElementById('q2a-label').innerText = content.q2_opts.a;
    document.getElementById('q2b-label').innerText = content.q2_opts.b;
    document.getElementById('q2c-label').innerText = content.q2_opts.c;

    document.getElementById('submitTestBtn').innerText = content.submitBtn;
}

mockTestBtn.addEventListener('click', () => {
    populateMockTest();
    showScreen('test');
});

testForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let score = 0;
    const lang = userPreferences.languageCode || 'en';
    const answers = testTranslations[lang].answers;
    const resultsContent = testTranslations[lang].results;

    const formData = new FormData(testForm);
    if (formData.get('q1') === answers.q1) score++;
    if (formData.get('q2') === answers.q2) score++;

    let resultMessage = '';
    let resultTitle = 'Results';

    if (score === 2) { // 100%
        resultMessage = resultsContent.pass_100;
        resultTitle = "Congratulations!";
    } else if (score === 1) { // 50%
        resultMessage = resultsContent.pass_50;
        resultTitle = "Congratulations!";
    } else { // 0%
        resultMessage = resultsContent.fail;
        resultTitle = "Keep Trying!";
    }

    resultsTitle.innerText = resultTitle;
    resultsText.innerText = resultMessage;
    showScreen('results');
});

continueLearningBtn.addEventListener('click', () => showScreen('chat'));