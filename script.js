document.addEventListener('DOMContentLoaded', () => {
    const flashcards = [
        { question: "What is banana", answer: "A long, curved fruit which grows in clusters and has a soft, pulpy flesh and yellow rind when ripe." },
        { question: "What is HTML", answer: "HyperText Markup Language is the standard markup language for documents designed to be displayed in a web browser." },
        { question: "What is CSS", answer: "Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language like HTML." }
    ];

    let currentCard = 0;

    // Opraveno získávání elementů a ID na malá písmena pro konzistenci s HTML
    const flashcardElement = document.getElementById('flashcard');
    const questionElement = document.getElementById('question');
    const answerElement = document.getElementById('answer');

    function displayCard() {
        // Oprava: Použití flashcards[currentCard] a správné property
        questionElement.textContent = flashcards[currentCard].question;
        // Oprava: answerElement.textContent (překlep 'testContent' na 'textContent')
        answerElement.textContent = flashcards[currentCard].answer;
        
        // Zajištění, že kartička není otočená při zobrazení nové
        flashcardElement.classList.remove('is-flipped'); 
    }

    document.getElementById('flip-card').addEventListener('click', () => {
        // Použití třídy 'is-flipped' (změna v CSS)
        flashcardElement.classList.toggle('is-flipped');
    });

    document.getElementById('next-card').addEventListener('click', () => {
        // Oprava: Změna 'Flashcard.lenght' na 'flashcards.length'
        currentCard = (currentCard + 1) % flashcards.length; 
        displayCard();
    });

    // Zobrazení první kartičky při načtení
    displayCard();
});