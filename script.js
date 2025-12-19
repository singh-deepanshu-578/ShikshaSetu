// script.js — Restore other paths + "Explore other levels" + full viewer/TTS functionality
// Full file — replace your existing script.js with this.

const screens = {
    splash: document.getElementById('splash-screen'),
    welcome: document.getElementById('welcome-screen'),
    learning: document.getElementById('learning-screen'),
    moduleViewer: document.getElementById('module-viewer'),
    chat: document.getElementById('chat-screen'),
    test: document.getElementById('test-screen'),
    results: document.getElementById('results-screen')
};

// Welcome / form elements
const welcomeForm = document.getElementById('welcome-form');
const userDetailsDiv = document.getElementById('user-details');
const studentNameInput = document.getElementById('studentName');
const languagePrefSelect = document.getElementById('languagePref');
const skillLevelSelect = document.getElementById('skillLevel');
const nameLabel = document.getElementById('nameLabel');
const langLabel = document.getElementById('langLabel');
const skillLabel = document.getElementById('skillLabel');
const skillBeginner = document.getElementById('skillBeginner');
const skillIntermediate = document.getElementById('skillIntermediate');
const startBtn = document.getElementById('startBtn');
const backToHomeBtn = document.getElementById('backToHomeBtn');

// Learning screen elements
const lpTitle = document.getElementById('lp-title');
const lpSubtitle = document.getElementById('lp-subtitle');
const modulesList = document.getElementById('modules-list');
const editPrefBtn = document.getElementById('editPrefBtn');
const goToChatBtn = document.getElementById('goToChatBtn');

// Module viewer elements
const moduleViewer = document.getElementById('module-viewer');
const viewerModuleTitle = document.getElementById('viewer-module-title');
const viewerCloseBtn = document.getElementById('viewer-close-btn');
const viewerProgressBar = document.getElementById('viewer-progress-bar');
const lessonText = document.getElementById('lesson-text');
const ttsBtn = document.getElementById('ttsBtn');
const prevStepBtn = document.getElementById('prevStepBtn');
const nextStepBtn = document.getElementById('nextStepBtn');
const finishModuleBtn = document.getElementById('finishModuleBtn');

// Chat elements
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
let currentModule = null;
let currentLessonIndex = 0;
let currentLessons = [];

// small translations (only keys used here)
const translations = {
    en: { nameLabel: 'Your Name:', studentNamePlaceholder: 'e.g., Priya', langLabel: 'Language Preference:', skillLabel: 'Your Skill Level:', skillBeginner: 'Beginner', skillIntermediate: 'Intermediate', startBtn: 'Start Learning', lp_title: 'Your Learning Path', lp_subtitle: 'A customised set of short modules to begin.', module_start: 'Start Module', module_close: 'Close', open_chat: 'Open Chat', explore_other: 'Explore other levels', switch_to: 'Switch to this level' },
    hi: { nameLabel: 'आपका नाम:', studentNamePlaceholder: 'जैसे, प्रिया', langLabel: 'अपनी भाषा चुनें:', skillLabel: 'आपका पढ़ाई का लेवल क्या है?', skillBeginner: 'शुरुआती (Beginner)', skillIntermediate: 'मध्यम (Intermediate)', startBtn: 'पढ़ाई शुरू करें', lp_title: 'आपकी अध्ययन मार्ग', lp_subtitle: 'आपके स्तर के अनुसार छोटे मॉड्यूल।', module_start: 'मॉड्यूल शुरू करें', module_close: 'बन्द करें', open_chat: 'चैट खोलें', explore_other: 'अन्य स्तर देखें', switch_to: 'इस स्तर पर जाएँ' },
    kumaoni: { nameLabel: 'तुमहार नाम:', studentNamePlaceholder: 'जांन, प्रिया', langLabel: 'अपणि भाषा चुना:', skillLabel: 'तुमहार पढ़णक स्तर क्या छ?', skillBeginner: 'शुरुआती (Beginner)', skillIntermediate: 'मध्यम (Intermediate)', startBtn: 'पढ़ाई शुरू करा', lp_title: 'तुम्हारि पढ़ाई रस्ता', lp_subtitle: 'तुम्हारे स्तर के हिसाब स छोटी-छोटी पाठयाकरियाँ।', module_start: 'मॉड्यूल शुरू करा', module_close: 'बंद करा', open_chat: 'चैट खोलो', explore_other: 'दूसरे स्तर भी देखो', switch_to: 'इस स्तर पर जाओ' },
    pa: { nameLabel: 'ਤੁਹਾਡਾ ਨਾਮ:', studentNamePlaceholder: 'ਜਿਵੇਂ, ਪ੍ਰਿਆ', langLabel: 'ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ:', skillLabel: 'ਤੁਹਾਡਾ ਪੜ੍ਹਾਈ ਦਾ ਪੱਧਰ ਕੀ ਹੈ?', skillBeginner: 'ਸ਼ੁਰੂਆਤੀ (Beginner)', skillIntermediate: 'ਮੱਧਮ (Intermediate)', startBtn: 'ਪੜ੍ਹਾਈ ਸ਼ੁਰੂ ਕਰੋ', lp_title: 'ਤੁਹਾਡਾ ਲਰਨਿੰਗ ਪਾਥ', lp_subtitle: 'ਤੁਹਾਡੇ ਪੱਧਰ ਲਈ ਛੋਟੇ ਮਾਡਿਊਲ।', module_start: 'ਮਾਡਿਊਲ ਸ਼ੁਰੂ ਕਰੋ', module_close: 'ਬੰਦ ਕਰੋ', open_chat: 'ਚੈਟ ਖੋਲ੍ਹੋ', explore_other: 'ਹੋਰ ਲੈਵਲ ਵੇਖੋ', switch_to: 'ਇਸ ਪੱਧਰ ਤੇ ਜਾਓ' }
};

// Modules (Beginner & Intermediate) — phoneme steps in Beginner b1 as before
const learningModules = {
    Beginner: [
        {
            id: 'b1',
            title: { en: 'Alphabet & Basics', hi: 'वर्णमाला और मूल बातें' },
            desc: { en: 'Learn letters and sounds one by one.', hi: 'अक्षर और उच्चारण एक-एक करके सीखें।' },
            lessons: {
                en: [
                    { type: 'phoneme', char: 'A', phonetic: 'A = "ay"', example: 'Apple', exampleSentence: 'A for Apple' },
                    { type: 'phoneme', char: 'E', phonetic: 'E = "ee"', example: 'Elephant', exampleSentence: 'E for Elephant' },
                    { type: 'phoneme', char: 'I', phonetic: 'I = "ih"', example: 'Ink', exampleSentence: 'I for Ink' },
                    { type: 'phoneme', char: 'O', phonetic: 'O = "oh"', example: 'Orange', exampleSentence: 'O for Orange' },
                    { type: 'phoneme', char: 'U', phonetic: 'U = "oo"', example: 'Umbrella', exampleSentence: 'U for Umbrella' },
                    { type: 'text', text: "Now try to say A, E, I, O, U out loud. Repeat until it feels comfortable." }
                ],
                hi: [
                    { type: 'phoneme', char: 'अ', phonetic: 'अ = "a"', example: 'अनार', exampleSentence: 'अ जैसा अनार' },
                    { type: 'phoneme', char: 'आ', phonetic: 'आ = "aa"', example: 'आम', exampleSentence: 'आ जैसा आम' },
                    { type: 'phoneme', char: 'इ', phonetic: 'इ = "i"', example: 'इमली', exampleSentence: 'इ जैसा इमली' },
                    { type: 'phoneme', char: 'ई', phonetic: 'ई = "ee"', example: 'ईख', exampleSentence: 'ई जैसा ईख' },
                    { type: 'phoneme', char: 'उ', phonetic: 'उ = "u"', example: 'उल्लू', exampleSentence: 'उ जैसा उल्लू' },
                    { type: 'text', text: 'अब अक्षर एक-एक कर बोलो और दोहराओ।' }
                ]
            }
        },
        {
            id: 'b2',
            title: { en: 'Everyday Conversations', hi: 'रोज़मर्रा की बातचीत' },
            desc: { en: 'Simple greetings, asking name & directions.', hi: 'सरल अभिवादन, नाम पूछना और दिशा पूछना।' },
            lessons: {
                en: [{ type: 'text', text: "Hello — say 'Hello' and 'How are you?'" }, { type: 'text', text: "My name is ... — Try introducing yourself." }, { type: 'text', text: "Where is the market? — Practice asking directions." }],
                hi: [{ type: 'text', text: "नमस्ते — 'नमस्ते' और 'कैसे हो?' बोलो।" }, { type: 'text', text: "मेरा नाम ... — अपना नाम कहें।" }, { type: 'text', text: "बाजार कहाँ है? — दिशा पूछना सीखें।" }]
            }
        },
        {
            id: 'b3',
            title: { en: 'Number Skills', hi: 'गणना कौशल' },
            desc: { en: 'Counting, basic addition and subtraction.', hi: 'गिनती, सरल जोड़ और घटाव।' },
            lessons: {
                en: [{ type: 'text', text: 'Counting: One, Two, Three. Repeat aloud.' }, { type: 'text', text: 'Addition: 1 + 1 = 2. Say it.' }, { type: 'text', text: 'Subtraction: 3 - 1 = 2. Try aloud.' }],
                hi: [{ type: 'text', text: 'गिनती: एक, दो, तीन — बोलें और दोहराएं।' }, { type: 'text', text: 'जोड़: 1 + 1 = 2 — बोलकर सीखें।' }, { type: 'text', text: 'घटाव: 3 - 1 = 2 — अभ्यास करें।' }]
            }
        }
    ],
    Intermediate: [
        {
            id: 'i1',
            title: { en: 'Grammar Basics', hi: 'व्याकरण की मूल बातें' },
            desc: { en: 'Nouns, verbs, simple tenses and sentence building.' },
            lessons: { en: [{ type: 'text', text: 'Nouns are names: boy, school.' }, { type: 'text', text: 'Verbs are action words: eat, go.' }] }
        },
        {
            id: 'i2',
            title: { en: 'Reading Short Stories', hi: 'छोटी कहानियाँ पढ़ना' },
            desc: { en: 'Practice reading short passages and answering questions.' },
            lessons: { en: [{ type: 'text', text: "Read: 'The cat sits on the mat.' Repeat." }, { type: 'text', text: 'Question: Where is the cat? (Answer: on the mat).' }] }
        },
        {
            id: 'i3',
            title: { en: 'Practical Vocabulary', hi: 'व्यावहारिक शब्दावली' },
            desc: { en: 'Words for school, market and health conversations.' },
            lessons: { en: [{ type: 'text', text: 'School words: teacher, book, desk.' }, { type: 'text', text: 'Market words: price, buy, sell.' }] }
        }
    ]
};

// Speech recognition (kept)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let isRecording = false;
if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'hi-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => { isRecording = true; if (micButton) micButton.classList.add('recording'); };
    recognition.onend = () => { isRecording = false; if (micButton) micButton.classList.remove('recording'); };
    recognition.onresult = (event) => { if (userInput) { userInput.value = event.results[0][0].transcript; handleUserQuery(); } };
    recognition.onerror = (event) => { console.error("Speech recognition error:", event.error); addMessage('ai', "Sorry, I couldn't understand your voice."); };
} else { if (micButton) micButton.style.display = 'none'; }

if (backToHomeBtn) {
    backToHomeBtn.addEventListener('click', () => {
        showScreen('learning');   // chat → home
    });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (screens.splash) screens.splash.classList.add('hidden');
        updateWelcomeScreenLanguage();
        showScreen('welcome');
    }, 700);
});

languagePrefSelect.addEventListener('change', updateWelcomeScreenLanguage);
editPrefBtn.addEventListener('click', () => {
    showScreen('welcome');
    if (userPreferences.languageCode) languagePrefSelect.value = userPreferences.languageCode;
    if (userPreferences.name) studentNameInput.value = userPreferences.name;
    if (userPreferences.skillLevel) skillLevelSelect.value = userPreferences.skillLevel;
});
goToChatBtn.addEventListener('click', () => showScreen('chat'));
viewerCloseBtn.addEventListener('click', () => { stopTTS(); showScreen('learning'); });

// welcome submit
welcomeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    userPreferences = {
        name: studentNameInput.value || 'Learner',
        language: languagePrefSelect.options[languagePrefSelect.selectedIndex]?.text || 'English',
        languageCode: languagePrefSelect.value || 'en',
        skillLevel: skillLevelSelect.value || 'Beginner'
    };
    populateLearningPath();
    showScreen('learning');

    const greeting = getGreeting(userPreferences.languageCode);
    const welcomeMessage = {
        en: `${greeting} ${userPreferences.name}! I am ShikshaSetu, your personal AI tutor.`,
        hi: `${greeting} ${userPreferences.name}! मैं शिक्षासेतु हूँ, आपका पर्सनल AI ट्यूटर।`
    }[userPreferences.languageCode] || `${greeting} ${userPreferences.name}!`;
    addMessage('ai', welcomeMessage);
});

function updateWelcomeScreenLanguage() {
    const selectedLang = languagePrefSelect.value;
    if (selectedLang) userDetailsDiv.classList.add('visible'); else { userDetailsDiv.classList.remove('visible'); return; }
    const content = translations[selectedLang];
    if (!content) return;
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
    if (langCode === 'en') { if (hour >= 5 && hour < 12) return 'Good morning'; if (hour >= 12 && hour < 17) return 'Good afternoon'; return 'Good evening'; }
    if (langCode === 'hi') return 'नमस्ते';
    if (langCode === 'pa') return 'Sat Sri Akal';
    if (langCode === 'kumaoni') return 'नमस्कार';
    return 'Hello';
}

// populate learning path (selected modules + explore other levels)
function populateLearningPath() {
    modulesList.innerHTML = '';
    const lang = userPreferences.languageCode || 'en';
    const skill = userPreferences.skillLevel || 'Beginner';
    const trans = translations[lang] || translations.en;

    lpTitle.innerText = trans.lp_title;
    lpSubtitle.innerText = trans.lp_subtitle;
    goToChatBtn.innerText = trans.open_chat;

    const completed = JSON.parse(localStorage.getItem('shiksha_completed_modules') || '[]');

    // Main section: modules for selected skill
    const header = document.createElement('h3');
    header.style.margin = '0 0 8px 0';
    header.innerText = `${skill} Modules`;
    modulesList.appendChild(header);

    const mainGrid = document.createElement('div');
    mainGrid.className = 'modules-grid';
    const modules = learningModules[skill] || [];
    modules.forEach(mod => {
        const card = createModuleCard(mod, completed, lang, trans);
        mainGrid.appendChild(card);
    });
    modulesList.appendChild(mainGrid);

    // Explore other levels
    const otherLevels = Object.keys(learningModules).filter(k => k !== skill);
    if (otherLevels.length > 0) {
        const sep = document.createElement('div');
        sep.style.marginTop = '24px';
        const exploreTitle = document.createElement('h4');
        exploreTitle.innerText = trans.explore_other || 'Explore other levels';
        exploreTitle.style.marginBottom = '10px';
        sep.appendChild(exploreTitle);

        const otherGrid = document.createElement('div');
        otherGrid.className = 'modules-grid';
        otherLevels.forEach(level => {
            learningModules[level].forEach(mod => {
                const card = createModuleCard(mod, completed, lang, trans, /*small*/ true);
                // add a "Switch to this level" quick button when clicking level heading or a button on card
                const switchBtn = document.createElement('button');
                switchBtn.className = 'secondary-btn';
                switchBtn.style.width = '100%';
                switchBtn.style.marginTop = '8px';
                switchBtn.innerText = `${trans.switch_to || 'Switch to this level'}: ${level}`;
                switchBtn.addEventListener('click', () => {
                    // change skill level and refresh
                    userPreferences.skillLevel = level;
                    skillLevelSelect.value = level;
                    populateLearningPath();
                });
                card.appendChild(switchBtn);
                otherGrid.appendChild(card);
            });
        });
        sep.appendChild(otherGrid);
        modulesList.appendChild(sep);
    }
}

// helper to create module card
function createModuleCard(mod, completed, lang, trans, small = false) {
    const card = document.createElement('div');
    card.className = 'module-card';
    if (small) card.style.padding = '12px';
    const title = document.createElement('h3');
    title.style.fontSize = '1.05rem';
    title.innerText = mod.title[lang] || mod.title.en || '';
    const desc = document.createElement('p');
    desc.innerText = mod.desc[lang] || mod.desc.en || '';
    const actions = document.createElement('div');
    actions.className = 'module-actions';

    const openBtn = document.createElement('button');
    openBtn.className = 'primary-btn';
    openBtn.style.width = 'auto';
    openBtn.innerText = trans.module_start;
    openBtn.addEventListener('click', () => startModule(mod));

    const previewBtn = document.createElement('button');
    previewBtn.className = 'secondary-btn';
    previewBtn.style.width = 'auto';
    previewBtn.innerText = 'Preview';
    previewBtn.addEventListener('click', () => previewModule(mod));

    actions.appendChild(openBtn);
    actions.appendChild(previewBtn);

    card.appendChild(title);
    card.appendChild(desc);

    if (completed.includes(mod.id)) {
        const done = document.createElement('div');
        done.style.marginTop = '8px';
        done.style.fontSize = '0.9rem';
        done.style.color = 'green';
        done.innerText = '✓ Completed';
        card.appendChild(done);
    }

    card.appendChild(actions);
    return card;
}

// PREVIEW and START
function previewModule(mod) { prepareModuleLessons(mod, true); openModuleViewer(); }
function startModule(mod) { prepareModuleLessons(mod, false); openModuleViewer(); }

// prepare lessons (normalize)
function prepareModuleLessons(mod, isPreview = false) {
    currentModule = mod;
    const lang = userPreferences.languageCode || 'en';
    // prefer per-language lessons
    if (mod.lessons && mod.lessons[lang] && Array.isArray(mod.lessons[lang]) && mod.lessons[lang].length > 0) {
        currentLessons = mod.lessons[lang].map(item => (typeof item === 'string' ? { type: 'text', text: item } : (item.type ? item : { type: 'text', text: JSON.stringify(item) })));
    } else if (mod.lessons && mod.lessons.en && Array.isArray(mod.lessons.en) && mod.lessons.en.length > 0) {
        currentLessons = mod.lessons.en.map(item => (typeof item === 'string' ? { type: 'text', text: item } : (item.type ? item : { type: 'text', text: JSON.stringify(item) })));
    } else {
        const raw = mod.desc[lang] || mod.desc.en || '';
        const pieces = raw.split(/[,।.!?]\s*/).filter(s => s.trim().length > 0);
        currentLessons = pieces.length ? pieces.map(p => ({ type: 'text', text: p })) : [{ type: 'text', text: raw }];
    }
    currentLessonIndex = 0;
    viewerModuleTitle.innerText = mod.title[lang] || mod.title.en || '';
    updateViewerStep();
}

// open viewer
function openModuleViewer() { showScreen('moduleViewer'); updateProgressBar(); }

// render current step with voice controls on every item
function updateViewerStep() {
    const step = currentLessons[currentLessonIndex] || { type: 'text', text: '' };
    lessonText.innerHTML = '';

    if (step.type === 'phoneme') {
        const wrapper = document.createElement('div'); wrapper.style.display = 'flex'; wrapper.style.flexDirection = 'column'; wrapper.style.alignItems = 'center'; wrapper.style.gap = '12px';
        const charEl = document.createElement('div'); charEl.style.fontSize = '56px'; charEl.style.fontWeight = '800'; charEl.style.color = '#1f2937'; charEl.innerText = step.char || ''; wrapper.appendChild(charEl);
        const phoneticEl = document.createElement('div'); phoneticEl.style.fontSize = '18px'; phoneticEl.style.color = '#475569'; phoneticEl.innerText = step.phonetic || ''; wrapper.appendChild(phoneticEl);

        const exampleRow = document.createElement('div'); exampleRow.style.display = 'flex'; exampleRow.style.alignItems = 'center'; exampleRow.style.gap = '12px';
        const playVowelBtn = document.createElement('button'); playVowelBtn.className = 'secondary-btn'; playVowelBtn.style.borderRadius = '50%'; playVowelBtn.style.padding = '10px'; playVowelBtn.title = `Play ${step.char}`; playVowelBtn.innerText = '🔈';
        playVowelBtn.addEventListener('click', () => { playShortUtter(step.char || '', userPreferences.languageCode, 0.55, 0.95); });
        exampleRow.appendChild(playVowelBtn);

        const exampleText = document.createElement('div'); exampleText.style.fontSize = '18px'; exampleText.style.color = '#1f2937'; exampleText.innerText = step.example || ''; exampleRow.appendChild(exampleText);

        const playExampleBtn = document.createElement('button'); playExampleBtn.className = 'secondary-btn'; playExampleBtn.title = `Play example: ${step.example || ''}`; playExampleBtn.innerText = '🔊';
        playExampleBtn.addEventListener('click', () => { playShortUtter(step.example || step.char || '', userPreferences.languageCode, 0.75, 0.95); });
        exampleRow.appendChild(playExampleBtn);

        wrapper.appendChild(exampleRow);

        if (step.exampleSentence) {
            const sent = document.createElement('div'); sent.style.fontSize = '15px'; sent.style.color = '#475569'; sent.innerText = step.exampleSentence;
            wrapper.appendChild(sent);
            const playSentenceBtn = document.createElement('button'); playSentenceBtn.className = 'secondary-btn'; playSentenceBtn.style.marginTop = '6px'; playSentenceBtn.innerText = 'Play sentence';
            playSentenceBtn.addEventListener('click', () => playShortUtter(step.exampleSentence, userPreferences.languageCode, 0.75, 0.95));
            wrapper.appendChild(playSentenceBtn);
        }

        const hint = document.createElement('div'); hint.style.fontSize = '13px'; hint.style.color = '#64748b'; hint.innerText = 'Press 🔈 to hear the single sound, 🔊 to hear an example.';
        wrapper.appendChild(hint);

        lessonText.appendChild(wrapper);
    } else {
        const row = document.createElement('div'); row.style.display = 'flex'; row.style.alignItems = 'center'; row.style.gap = '12px'; row.style.justifyContent = 'center';
        const p = document.createElement('p'); p.style.fontSize = '1.15rem'; p.style.lineHeight = '1.6'; p.style.color = '#1F2937'; p.style.maxWidth = '780px'; p.innerText = step.text || '';
        row.appendChild(p);

        const playTextBtn = document.createElement('button'); playTextBtn.className = 'secondary-btn'; playTextBtn.title = 'Play this text'; playTextBtn.innerText = '🔊';
        playTextBtn.addEventListener('click', () => { playShortUtter(step.text || '', userPreferences.languageCode, 0.75, 0.95); });
        row.appendChild(playTextBtn);

        lessonText.appendChild(row);
    }

    updateProgressBar();
    prevStepBtn.disabled = currentLessonIndex === 0;
    nextStepBtn.disabled = currentLessonIndex >= currentLessons.length - 1;
}

// progress bar
function updateProgressBar() {
    const total = currentLessons.length || 1;
    const percent = Math.round(((currentLessonIndex + 1) / total) * 100);
    viewerProgressBar.style.width = percent + '%';
}

// navigation
prevStepBtn.addEventListener('click', () => { if (currentLessonIndex > 0) currentLessonIndex--; stopTTS(); updateViewerStep(); });
nextStepBtn.addEventListener('click', () => { if (currentLessonIndex < currentLessons.length - 1) currentLessonIndex++; stopTTS(); updateViewerStep(); });

// TTS helpers — beginner-slow defaults
function stopTTS() {
    if (window.speechSynthesis && window.speechSynthesis.speaking) window.speechSynthesis.cancel();
    if (ttsBtn) ttsBtn.innerText = '🔊 Listen';
}
function getUtterLang(code) {
    const map = { en: 'en-IN', hi: 'hi-IN', pa: 'pa-IN', kumaoni: 'hi-IN' };
    return map[code] || 'en-IN';
}
function pickVoiceForLang(langPrefix) {
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;
    const v = voices.find(vo => vo.lang && vo.lang.toLowerCase().startsWith(langPrefix.toLowerCase()));
    return v || null;
}
function playShortUtter(text, langCode, rate = 0.75, pitch = 0.95) {
    if (!text) return;
    stopTTS();
    const utter = new SpeechSynthesisUtterance(text);
    const utterLang = getUtterLang(langCode);
    utter.lang = utterLang;
    utter.rate = rate;
    utter.pitch = pitch;
    const candidate = pickVoiceForLang(utterLang.split('-')[0]);
    if (candidate) utter.voice = candidate;
    window.speechSynthesis.speak(utter);
    return utter;
}

// main Listen button
if (ttsBtn) {
    ttsBtn.addEventListener('click', () => {
        const step = currentLessons[currentLessonIndex] || { type: 'text', text: '' };
        if (window.speechSynthesis && window.speechSynthesis.speaking) { window.speechSynthesis.cancel(); if (ttsBtn) ttsBtn.innerText = '🔊 Listen'; return; }
        let textToSpeak = '';
        if (step.type === 'phoneme') textToSpeak = `${step.char || ''}. ${step.phonetic || ''}. ${step.exampleSentence || step.example || ''}`;
        else textToSpeak = step.text || '';
        if (!textToSpeak) return;
        const utter = new SpeechSynthesisUtterance(textToSpeak);
        utter.lang = getUtterLang(userPreferences.languageCode);
        utter.rate = 0.75;
        utter.pitch = 0.95;
        const candidate = pickVoiceForLang(utter.lang.split('-')[0]);
        if (candidate) utter.voice = candidate;
        utter.onstart = () => { if (ttsBtn) ttsBtn.innerText = '⏸️ Pause'; };
        utter.onend = () => { if (ttsBtn) ttsBtn.innerText = '🔊 Listen'; };
        utter.onerror = () => { if (ttsBtn) ttsBtn.innerText = '🔊 Listen'; };
        window.speechSynthesis.speak(utter);
    });
}

// finish module
finishModuleBtn.addEventListener('click', () => {
    const completedKey = 'shiksha_completed_modules';
    let completed = JSON.parse(localStorage.getItem(completedKey) || '[]');
    if (currentModule && !completed.includes(currentModule.id)) {
        completed.push(currentModule.id);
        localStorage.setItem(completedKey, JSON.stringify(completed));
    }
    stopTTS();
    populateLearningPath();
    showScreen('learning');
});

// Chat minimal placeholder
sendButton.addEventListener('click', handleUserQuery);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleUserQuery(); });
if (micButton) micButton.addEventListener('click', () => {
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
    const apiKey = "AIzaSyBLhbsXyk7Nqd2KClsH7P7AgOOTtj02o4c";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5:generateContent?key=${apiKey}`;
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
        messageHtml = `<div class="message-bubble user-bubble"><p>${escapeHtml(text)}</p></div><div class="message-avatar user-avatar"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd" /></svg></div>`;
    } else {
        const formattedText = escapeHtml(text).replace(/\n/g, '<br>');
        messageHtml = `<img src="favicon_io/favicon-32x32.png" alt="ShikshaSetu Logo" class="message-avatar"/><div class="message-bubble ai-bubble"><p>${formattedText}</p></div>`;
    }
    messageWrapper.innerHTML = messageHtml;
    chatContainer.appendChild(messageWrapper);
    chatContainer.parentElement.scrollTop = chatContainer.parentElement.scrollHeight;
}

function escapeHtml(unsafe) { return unsafe.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;"); }

function showTypingIndicator() {
    const typingHtml = `<div id="typing-indicator" class="message-wrapper ai-message-wrapper"><img src="favicon_io/favicon-32x32.png" alt="ShikshaSetu Logo" class="message-avatar"/><div class="message-bubble ai-bubble"><div style="display:flex; gap:6px;"><div class="typing-indicator-dot"></div><div class="typing-indicator-dot"></div><div class="typing-indicator-dot"></div></div></div></div>`;
    chatContainer.insertAdjacentHTML('beforeend', typingHtml);
    chatContainer.parentElement.scrollTop = chatContainer.parentElement.scrollHeight;
}
function removeTypingIndicator() { const indicator = document.getElementById('typing-indicator'); if (indicator) indicator.remove(); }

// Mock test (kept minimal)
const testTranslations = {
    en: { title: 'Mock Test', submitBtn: 'Submit Test', q1: '1. What is the capital of India?', q1_opts: { a: 'Mumbai', b: 'New Delhi', c: 'Kolkata' }, q2: '2. Which planet is known as the Red Planet?', q2_opts: { a: 'Mars', b: 'Jupiter', c: 'Venus' }, answers: { q1: 'b', q2: 'a' }, results: { pass_100: 'Congratulations! You scored 100% marks.', pass_50: 'Congratulations! You scored 50% marks.', fail: "OOOhhhooo, you couldn't clear the exam." } },
    hi: { title: 'मॉक टेस्ट', submitBtn: 'टेस्ट जमा करें', q1: '१. भारत की राजधानी क्या है?', q1_opts: { a: 'मुंबई', b: 'नई दिल्ली', c: 'कोलकाता' }, q2: '२. किस ग्रह को लाल ग्रह के नाम से जाना जाता है?', q2_opts: { a: 'मंगल', b: 'बृहस्पति', c: 'शुक्र' }, answers: { q1: 'b', q2: 'a' }, results: { pass_100: 'मुबारक हो! आपने 100% अंक प्राप्त किए।', pass_50: 'मुबारक हो! आपने 50% अंक प्राप्त किए।', fail: 'ओह्ह्हो, आप परीक्षा पास नहीं कर सके।' } }
};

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

mockTestBtn.addEventListener('click', () => { populateMockTest(); showScreen('test'); });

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
    if (score === 2) { resultMessage = resultsContent.pass_100; resultTitle = "Congratulations!"; }
    else if (score === 1) { resultMessage = resultsContent.pass_50; resultTitle = "Congratulations!"; }
    else { resultMessage = resultsContent.fail; resultTitle = "Keep Trying!"; }
    resultsTitle.innerText = resultTitle;
    resultsText.innerText = resultMessage;
    showScreen('results');
});

continueLearningBtn.addEventListener('click', () => showScreen('learning'));

function showScreen(id) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    if (screens[id]) screens[id].classList.add('active');
}
