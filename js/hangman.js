const keyParser = "parseAsWord"; // for webcommon 
const guessedLetters = new Set();

let answer = "";
let mistakes = 0;
let finished = false;
let repeatDeckSize = 10;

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
  finished = false;
  mistakes = 0;
  guessedLetters.clear();
  
  document.querySelectorAll(".hangman-part").forEach((part) => part.classList.remove("is-visible"));
  document.querySelectorAll(".hangman-key-used").forEach((button) => button.classList.remove("hangman-key-used"));
  document.getElementById("hangman-word").classList.remove("hangman-word-winner");
  document.getElementById("hangman-word").classList.remove("hangman-word-loser");

  if (deck.length === 0) {
     document.getElementById("hangman-clue").textContent = "No more words left";
     return;
  }

  answer = deck.shift();
  document.getElementById("hangman-left-words").textContent = `${deck.length}/${thesaurus.size}`;
  document.getElementById("hangman-clue").textContent = thesaurus.get(answer) || "NO CLUE";
  renderWord();
}

function submitLetter(letter) {
    if (finished || guessedLetters.has(letter) || !/^[a-zèüöß]$/.test(letter)) {
      return;
    }
    document.getElementById(`hangman-keyboard-${letter}`).classList.add("hangman-key-used");
    guessedLetters.add(letter);
    if (answer.includes(letter)) {
      renderWord();
      if ([...answer].every((character) => guessedLetters.has(character))) {
        finished = true;
        document.getElementById("hangman-word").classList.add("hangman-word-winner");
        //TODO: add word to deck ? deck.add(answer)
      }  
    } else {
      mistakes += 1;
      document.getElementById(`hangman-part-${mistakes}`).classList.add("is-visible");
      if (mistakes === 6) {
        solveGame();
      }  
    }
}

function solveGame() {
  if (!finished) {
    finished = true;
    renderWord(true);
    document.getElementById("hangman-word").classList.add("hangman-word-loser");
    if(deck.length > repeatDeckSize) {
      deck.splice(repeatDeckSize, 0, answer); 
    } else {
      deck.push(answer);   
    }
  }
}

function processSpecialKey(ch) {
  switch(ch) {
     case '5':
          submitLetter('ü');
          break;
      case '4':
          submitLetter('ä');
          break;
      case '3':
          submitLetter('ß');
          break;
      case '2':
          submitLetter('ö');
          break;
      case '1':
          submitLetter('è');
          break;
  }
}

function processKeyPress(event) {
  const ch = event.key.toLowerCase();
  console.log(`Key pressed: ${ch}`);
  if (!event.ctrlKey && !event.metaKey) {
      if(ch.length === 1) {
          if(ch >='a' && ch <= 'z') {
              submitLetter(ch);
          } else if(ch >='0' && ch <= '5') {
              processSpecialKey(ch);
          } else if(ch === '=') {
             solveGame();
          }
      } 
  }
}

function initializeHangman() {
  document.getElementById("hangman-new-game").addEventListener("click", startNewGame);
  document.getElementById("hangman-solve").addEventListener("click", solveGame);
  document.getElementById("hangman-menu").addEventListener("click", showMenu);
  document.getElementById("hangman-left-words").textContent = `${deck.length}/${thesaurus.size}`;
  document.body.onkeydown = function(event) {
            processKeyPress(event);
            return false;
        };
  createKeyboard({parent:document.getElementById('panel'), force: true, id: "hangman-keyboard", keyHandler: submitLetter});
  
  startNewGame();
}

window.addEventListener("webcommon:loaded", initializeHangman, { once: true });