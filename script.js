/* TASK 4.2: Q-LINE SINAV SİSTEMİ*/

const quizData = [
    {
        question: "Q-Line projelerinde kullanılan birincil (primary) renk kodu nedir?",
        options: ["#f39c12", "#233b61", "#e74c3c", "#000000"],
        correct: "#233b61"
    },
    {
        question: "Web sayfasına 'İş Mantığı' (Business Logic) eklemek için hangi teknoloji kullanılır?",
        options: ["HTML5", "CSS3", "JavaScript", "Photoshop"],
        correct: "JavaScript"
    },
    {
        question: "Bir dizideki (Array) eleman sayısını veren özellik hangisidir?",
        options: ["length", "count", "size", "index"],
        correct: "length"
    },
    {
        question: "CSS'te bir öğenin köşelerini yuvarlatmak için hangi özellik kullanılır?",
        options: ["border-box", "border-radius", "box-shadow", "overflow"],
        correct: "border-radius"
    }
];

// 2. DEĞİŞKENLER
let currentQuestionIndex = 0; // Şu anki soru sırası
let totalScore = 0;           // Toplam puan
const scorePerQuestion = 25;  // Her soru 25 puan

//3. HTML ELEMENTLERİNİ SEÇME
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreBoard = document.getElementById('score-board');
const questionNumber = document.getElementById('question-number');

//4. OLAYLAR (Events)
startBtn.addEventListener('click', startQuiz);

// FONKSİYONLAR

// Sınavı Başlat
function startQuiz() {
    startScreen.classList.add('hidden');       // Girişi gizle
    startScreen.classList.remove('active');
    
    quizScreen.classList.remove('hidden');     // Soruları aç
    quizScreen.classList.add('active');
    
    loadQuestion(); // Soruyu getir
}

// Soruyu Ekrana Yükle
function loadQuestion() {
    const currentData = quizData[currentQuestionIndex];
    
    // Metinleri Güncelle
    questionText.innerText = currentData.question;
    questionNumber.innerText = `Soru ${currentQuestionIndex + 1}/${quizData.length}`;
    scoreBoard.innerText = `Puan: ${totalScore}`;
    
    // Şıkları Temizle ve Yeniden Oluştur
    optionsContainer.innerHTML = '';
    
    currentData.options.forEach(option => {
        const btn = document.createElement('button');
        btn.innerText = option;
        btn.classList.add('option-btn'); // CSS sınıfı ekle
        
        // Tıklanınca ne olsun?
        btn.onclick = () => checkAnswer(option, currentData.correct);
        
        optionsContainer.appendChild(btn);
    });
}

// Cevabı Kontrol Et
function checkAnswer(selected, correct) {
    if (selected === correct) {
        totalScore += scorePerQuestion; // Doğruysa puan ekle
    }

    currentQuestionIndex++; // Sonraki soruya geç

    if (currentQuestionIndex < quizData.length) {
        loadQuestion(); // Soru varsa getir
    } else {
        showResult();   // Yoksa sonucu göster
    }
}

// Sonucu Göster
function showResult() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    document.getElementById('final-score').innerText = totalScore;
}