// Load flashcards from browser storage
let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [];

let current = 0;
let showAnswer = false;

const cardText = document.getElementById("cardText");
const counter = document.getElementById("counter");

// Display current flashcard
function displayCard() {

    if (flashcards.length === 0) {
        cardText.innerHTML = "Add your first flashcard to begin.";
        counter.innerHTML = "No Flashcards Yet";
        return;
    }

    counter.innerHTML = `Card ${current + 1} of ${flashcards.length}`;

    if (showAnswer) {
        cardText.innerHTML = flashcards[current].answer;
    } else {
        cardText.innerHTML = flashcards[current].question;
    }
}

// Add Flashcard
function addCard() {

    const question = document.getElementById("question").value.trim();
    const answer = document.getElementById("answer").value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both Question and Answer.");
        return;
    }

    flashcards.push({
        question: question,
        answer: answer
    });

    localStorage.setItem("flashcards", JSON.stringify(flashcards));

    current = flashcards.length - 1;
    showAnswer = false;

    document.getElementById("question").value = "";
    document.getElementById("answer").value = "";

    displayCard();
}

// Flip Card
function flipCard() {

    if (flashcards.length === 0) return;

    showAnswer = !showAnswer;

    displayCard();
}

// Next Card
function nextCard() {

    if (flashcards.length === 0) return;

    current++;

    if (current >= flashcards.length) {
        current = 0;
    }

    showAnswer = false;

    displayCard();
}

// Previous Card
function previousCard() {

    if (flashcards.length === 0) return;

    current--;

    if (current < 0) {
        current = flashcards.length - 1;
    }

    showAnswer = false;

    displayCard();
}

// Delete Current Card
function deleteCard() {

    if (flashcards.length === 0) return;

    if (!confirm("Delete this flashcard?")) {
        return;
    }

    flashcards.splice(current, 1);

    if (current >= flashcards.length) {
        current = flashcards.length - 1;
    }

    if (current < 0) {
        current = 0;
    }

    localStorage.setItem("flashcards", JSON.stringify(flashcards));

    showAnswer = false;

    displayCard();
}

// Reset All Cards
function resetCards() {

    if (!confirm("Delete ALL flashcards?")) {
        return;
    }

    flashcards = [];

    localStorage.removeItem("flashcards");

    current = 0;
    showAnswer = false;

    displayCard();
}

// Show first card when page opens
displayCard();