import React from "react";
import { languages } from "./language.ts";
import Confetti from "react-confetti";
import { getWord } from "./utils.ts";

//components
import Heading from "./components/Heading.tsx";
import DisplayResult from "./components/DisplayEl.tsx";
import Language from "./components/Language.tsx";
import ShowAttempts from "./components/ShowAttempts.tsx";
import CurrectWordF from "./components/CurrectWord.tsx";
import Alphabet from "./components/Keybord.tsx";
import NewGame from "./components/NewGame.tsx";

export default function App() {
  // State value
  const [correntWord, setCorrentWord] = React.useState<string>(getWord);
  const [guessedWord, setGuessWord] = React.useState<string[]>([]);

  //Derived value

  const checkWrongGuessed: string[] = guessedWord.filter(
    (guessed) => !correntWord.toUpperCase().includes(guessed)
  );

  const gameWon: boolean = correntWord
    .split("")
    .every((correct) => guessedWord.includes(correct.toUpperCase()));

  const gameLost: boolean = checkWrongGuessed.length >= languages.length - 1;
  const gameOver: boolean = gameWon || gameLost;
  const lastGuessedWord: string = guessedWord[guessedWord.length - 1];
  const checkLastGuessed: boolean = !correntWord.toUpperCase().includes(lastGuessedWord);

  function getGuessWord(word: string): void {
    setGuessWord((preV) => {
      return preV.includes(word) ? preV : [...preV, word];
    });
  }

  function newGame(): void {
    setCorrentWord(getWord);
    setGuessWord([]);
  }

  return (
    <main>
      {gameWon && <Confetti />}

      <Heading />

      <DisplayResult
        gameWon={gameWon}
        gameLost={gameLost}
        checkLastGuessed={checkLastGuessed}
        gameOver={gameOver}
        wrongGuessedCount={checkWrongGuessed.length}
        guessedWord={guessedWord}
      />

      <Language wrongGuessedCount={checkWrongGuessed.length} />
      <ShowAttempts wrongGuessedCount={checkWrongGuessed.length} />

      <CurrectWordF
        correntWord={correntWord}
        guessedWord={guessedWord}
        gameOver={gameOver}
      />

      <Alphabet
        guessedWord={guessedWord}
        currentWord={correntWord}
        getGuessWord={getGuessWord}
        gameOver={gameOver}
      />

      <NewGame gameOver={gameOver} newGame={newGame} />
    </main>
  );
}
