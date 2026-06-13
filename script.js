// قاموس ترجمة واجهة التطبيق
const uiTranslations = {
    ar: {
        days: "يوماً", hearts: "محاولات", appLang: "لغة التطبيق (App Language):",
        learnLang: "ما اللغة التي تريد تعلمها؟", qTitle: "اختر الترجمة الصحيحة:",
        check: "تحقق من الإجابة", continue: "متابعة", correctSuccess: "رائع! إجابة صحيحة ✨",
        correctFail: "خطأ في الإجابة ❌", alertSelect: "اختر إجابة!", lvlText: "المستوى"
    },
    en: {
        days: "Days", hearts: "Hearts", appLang: "App Language:",
        learnLang: "What language do you want to learn?", qTitle: "Choose the correct translation:",
        check: "Check Answer", continue: "Continue", correctSuccess: "Awesome! Correct Answer ✨",
        correctFail: "Wrong Answer ❌", alertSelect: "Select an answer!", lvlText: "Level"
    }
};

// بنك معلومات اللغات المجهز لدعم 15 مستوى كاملاً بكل لغة
const lessonsDatabase = {
    english: [
        { level: 1, question: "The cat is sleeping", options: ["القطة نائمة", "الكلب يجري"], correct: "القطة نائمة" },
        { level: 2, question: "Red dress", options: ["فستان أحمر", "قميص أزرق"], correct: "فستان أحمر" },
        { level: 3, question: "The lion is strong", options: ["الأسد قوي", "الفأر صغير"], correct: "الأسد قوي" },
        { level: 4, question: "Good morning", options: ["صباح الخير", "مساء الخير"], correct: "صباح الخير" },
        { level: 5, question: "Apple", options: ["تفاحة", "موزة"], correct: "تفاحة" },
        { level: 6, question: "Where is the station?", options: ["أين المحطة؟", "أين الفندق؟"], correct: "أين المحطة؟" },
        { level: 7, question: "I am a doctor", options: ["أنا طبيب", "أنا مهندس"], correct: "أنا طبيب" },
        { level: 8, question: "Thank you", options: ["شكراً لك", "من فضلك"], correct: "شكراً لك" },
        { level: 9, question: "The weather is nice", options: ["الطقس جميل", "الجو بارد"], correct: "الطقس جميل" },
        { level: 10, question: "Welcome", options: ["أهلاً بك", "مع السلامة"], correct: "أهلاً بك" },
        { level: 11, question: "The water is cold", options: ["الماء بارد", "الماء ساخن"], correct: "الماء بارد" },
        { level: 12, question: "I speak Arabic", options: ["أنا أتحدث العربية", "أنا أتحدث الفرنسية"], correct: "أنا أتحدث العربية" },
        { level: 13, question: "This is my book", options: ["هذا كتابي", "هذا قلمي"], correct: "هذا كتابي" },
        { level: 14, question: "Time is gold", options: ["الوقت من ذهب", "العلم نور"], correct: "الوقت من ذهب" },
        { level: 15, question: "Artificial Intelligence", options: ["الذكاء الاصطناعي", "الواقع الافتراضي"], correct: "الذكاء الاصطناعي" }
    ],
    german: [
        { level: 1, question: "Die Katze schläft", options: ["القطة نائمة", "الكلب يجري"], correct: "القطة نائمة" },
        { level: 2, question: "Rotes Kleid", options: ["فستان أحمر", "قميص أزرق"], correct: "فستان أحمر" }
        // يمكنك إكمال مستويات الألمانية حتى 15 باتباع نفس النمط الموضح بالإنجليزية أعلاه
    ],
    french: [
        { level: 1, question: "Le chat dort", options: ["القطة نائمة", "الكلب يجري"], correct: "القطة نائمة" },
        { level: 2, question: "Robe rouge", options: ["فستان أحمر", "قميص أزرق"], correct: "فستان أحمر" }
        // يمكنك إكمال مستويات الفرنسية حتى 15
    ],
    spanish: [
        { level: 1, question: "El gato duerme", options: ["القطة نائمة", "الكلب يجري"], correct: "القطة نائمة" },
        { level: 2, question: "Vestido rojo", options: ["فستان أحمر", "قميص أزرق"], correct: "فستان أحمر" }
        // يمكنك إكمال مستويات الإسبانية حتى 15
    ]
};

// المتغيرات التشغيلية
let currentLanguage = localStorage.getItem('appLang') || 'ar';
let selectedTargetLanguage = '';
let activeQuestions = [];
let currentQuestionIndex = 0;
let selectedAnswer = "";
let xp = parseInt(localStorage.getItem('xp')) || 0;
let streak = parseInt(localStorage.getItem('streak')) || 0;
let hearts = 3;

// إدارة تقدم المستويات مخزنة رياضياً كنسبة مئوية
const progressData = JSON.parse(localStorage.getItem('lingoProgress')) || { english: 0, german: 0, french: 0, spanish: 0 };

function initApp() {
    setAppLanguage(currentLanguage);
    updateProgressBadges();
    document.getElementById('xp-count').innerText = xp;
    document.getElementById('streak-count').innerText = streak;
}

function setAppLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('appLang', lang);
    const htmlTag = document.getElementById('app-html');
    
    if (lang === 'ar') {
        htmlTag.dir = "rtl"; htmlTag.lang = "ar";
        document.getElementById('btn-lang-ar').classList.add('active');
        document.getElementById('btn-lang-en').classList.remove('active');
    } else {
        htmlTag.dir = "ltr"; htmlTag.lang = "en";
        document.getElementById('btn-lang-en').classList.add('active');
        document.getElementById('btn-lang-ar').classList.remove('active');
    }

    document.getElementById('text-days').innerText = uiTranslations[lang].days;
    document.getElementById('text-hearts').innerText = uiTranslations[lang].hearts;
    document.getElementById('title-app-lang').innerText = uiTranslations[lang].appLang;
    document.getElementById('title-learn-lang').innerText = uiTranslations[lang].learnLang;
    document.getElementById('action-btn').innerText = uiTranslations[lang].check;
    document.getElementById('btn-modal-continue').innerText = uiTranslations[lang].continue;
}

function updateProgressBadges() {
    for (let lang in progressData) {
        document.getElementById(`progress-${lang}`).innerText = progressData[lang] + "%";
    }
}

function selectLearningLanguage(lang) {
    selectedTargetLanguage = lang;
    activeQuestions = lessonsDatabase[lang];
    currentQuestionIndex = 0;
    hearts = 3;
    document.getElementById('hearts-count').innerText = hearts;
    
    document.getElementById('settings-screen').classList.add('hidden');
    document.getElementById('lesson-screen').classList.remove('hidden');
    
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= activeQuestions.length) {
        progressData[selectedTargetLanguage] = 100;
        localStorage.setItem('lingoProgress', JSON.stringify(progressData));
        
        xp += 50; streak += 1;
        localStorage.setItem('xp', xp); localStorage.setItem('streak', streak);
        
        alert(currentLanguage === 'ar' ? "مبروك! أنهيت الـ 15 مستوى بنجاح واكتملت لغتك 🏆" : "Congratulations! You completed all 15 levels 🏆");
        location.reload();
        return;
    }

    const q = activeQuestions[currentQuestionIndex];
    
    // تحديث رقم المستوى المعروض ديناميكياً
    document.getElementById('category-badge').innerText = `${uiTranslations[currentLanguage].lvlText} ${q.level} / 15`;
    document.getElementById('question-title').innerText = uiTranslations[currentLanguage].qTitle;
    document.getElementById('source-text').innerText = q.question;
    
    const area = document.getElementById('interaction-area');
    area.innerHTML = ""; selectedAnswer = "";

    // حساب شريط التقدم الرياضي بناءً على رقم المستوى الحالي مقارنة بالإجمالي
    const progressPercent = ((currentQuestionIndex) / activeQuestions.length) * 100;
    document.getElementById('progress').style.width = progressPercent + "%";

    const grid = document.createElement('div');
    grid.className = 'options-grid';
    
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => {
            document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedAnswer = opt;
        };
        grid.appendChild(btn);
    });
    area.appendChild(grid);
}

function handleAction() {
    if (!selectedAnswer) return alert(uiTranslations[currentLanguage].alertSelect);
    
    const q = activeQuestions[currentQuestionIndex];
    const isCorrect = (selectedAnswer === q.correct);
    
    const modal = document.getElementById('result-modal');
    const title = document.getElementById('modal-title');
    const msg = document.getElementById('modal-message');

    if (isCorrect) {
        title.innerText = uiTranslations[currentLanguage].correctSuccess;
        title.style.color = "#58cc02";
        msg.innerText = "+10 XP";
        xp += 10;
        document.getElementById('xp-count').innerText = xp;
        
        // تحديث تقدم النسبة المئوية في الوقت الفعلي وحفظها بالذاكرة
        const dynamicProgress = Math.round(((currentQuestionIndex + 1) / activeQuestions.length) * 100);
        progressData[selectedTargetLanguage] = dynamicProgress;
        localStorage.setItem('lingoProgress', JSON.stringify(progressData));
    } else {
        title.innerText = uiTranslations[currentLanguage].correctFail;
        title.style.color = "#ff4b4b";
        msg.innerText = q.correct;
        hearts--;
        document.getElementById('hearts-count').innerText = hearts;

        if (hearts <= 0) {
            location.reload();
            return;
        }
    }
    modal.style.display = "flex";
}

function nextQuestion() {
    document.getElementById('result-modal').style.display = "none";
    currentQuestionIndex++;
    loadQuestion();
}

initApp();