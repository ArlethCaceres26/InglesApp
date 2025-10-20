let wordsToPronounce = ["apple", "banana", "chocolate", "elephant", "giraffe"];
let currentWordIndex = 0;
let recognition;
let scores = [];
let correctCount = 0;

function startRecognition() {
    if (currentWordIndex < wordsToPronounce.length) {
        const word = wordsToPronounce[currentWordIndex];
        document.getElementById("wordToPronounce").innerText = word;
        recognition = new webkitSpeechRecognition() || SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.onresult = function(event) {
            const userSpeech = event.results[0][0].transcript.toLowerCase();
            const referenceWord = word.toLowerCase();

            if (userSpeech === referenceWord) {
                document.getElementById("resultMessage").innerText = "¡Pronunciación correcta!";
                scores.push(1); // 1 punto por pronunciación correcta
                correctCount++;
            } else {
                document.getElementById("resultMessage").innerText = "Pronunciación incorrecta. Inténtalo de nuevo.";
                scores.push(0); // 0 puntos por pronunciación incorrecta
            }
        };
        recognition.start();
        recognition.onend = function() {
            recognition.stop();
            currentWordIndex++;
            startRecognition();
        };
    } else {
        displayFinalResult();
        currentWordIndex = 0; // Reinicia el índice al final de la prueba
    }
}

function displayFinalResult() {
    const totalWords = wordsToPronounce.length;
    const averageScore = scores.reduce((acc, score) => acc + score, 0) / totalWords;

    document.getElementById("wordToPronounce").innerText = `Fin de la prueba. Puntuación promedio: ${averageScore.toFixed(2)}`;
    document.getElementById("startButton").disabled = true;
}

document.getElementById("startButton").addEventListener("click", function() {
    currentWordIndex = 0; // Reinicia el índice al hacer clic en el botón de inicio
    scores = []; // Reinicia las puntuaciones
    correctCount = 0; // Reinicia el conteo de palabras correctas
    startRecognition();
});
