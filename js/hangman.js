const answer = "market";
//const status = document.getElementById("hangman-status");
const guessedLetters = new Set();
let mistakes = 0;
let finished = false;

function renderWord(revealAnswer = false) {
  const word = document.getElementById("hangman-word");
  word.replaceChildren();
  for (const letter of answer) {
    const box = document.createElement("span");
    box.className = "hangman-letter";
    box.textContent = revealAnswer || guessedLetters.has(letter) ? letter : "";
    box.setAttribute(
      "aria-label",
      revealAnswer || guessedLetters.has(letter) ? letter : "blank"
    );
    word.append(box);
  }
}

function startNewGame() {
  const parts = document.querySelectorAll(".hangman-part");
  guessedLetters.clear();
  mistakes = 0;
  finished = false;
  parts.forEach((part) => part.classList.remove("is-visible"));
  renderWord();
}

function submitLetter(ltr) {
    if (finished) return;

    const letter = ltr.trim().toLowerCase();
    if (!/^[a-z]$/.test(letter)) {
      return;
    }
    if (guessedLetters.has(letter)) {
      return;
    }

    guessedLetters.add(letter);
    if (answer.includes(letter)) {
      renderWord();
      if ([...answer].every((character) => guessedLetters.has(character))) {
        finished = true;
        //status.textContent = "You win! The word was MARKET.";
      } else {
      //  status.textContent = `Good guess: ${letter.toUpperCase()}.`;
      }
    } else {
      parts[mistakes].classList.add("is-visible");
      mistakes += 1;
      if (mistakes === parts.length) {
        finished = true;
        renderWord(true);
//        status.textContent = "Game over. The word was MARKET.";
      } else {
//        status.textContent = `No ${letter.toUpperCase()}.`;
      }
    }
    if (finished) {
    } else {
    }
}

function initPuzzle() {
  const newGameButton = document.getElementById("hangman-new-game");
  newGameButton.addEventListener("click", startNewGame);
  createKeyboard({parent:document.getElementById('panel'), force: true, id: "hangman-keyboard", keyHandler:function(c) {console.info("key pressed: " + c)}});
  startNewGame();
}

//window.addEventListener("webcommon:loaded", initializeHangman, { once: true });