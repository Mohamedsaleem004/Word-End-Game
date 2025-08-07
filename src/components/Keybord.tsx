import { clsx } from "clsx";
import type { JSX } from "react";

type AlphProps = {
  guessedWord: string[];
  currentWord: string;
  gameOver: boolean;
  getGuessWord: (word: string) => void;
};

export default function Alphabet({
  guessedWord,
  currentWord,
  gameOver,
  getGuessWord,
}: AlphProps):JSX.Element {
  const alphabetLetter: string = "abcdefghijklmnopqrstuvwxyz";

  const displayAlphabet: JSX.Element[] = alphabetLetter
    .split("")
    .map((letter: string, index: number): JSX.Element => {
      const checkAlphabet: boolean = guessedWord.includes(letter.toUpperCase());
      const checkWithCurrentWord: boolean = currentWord.includes(letter);

      const checkCorrect: boolean = checkAlphabet && checkWithCurrentWord;
      const checkWrong: boolean = checkAlphabet && !checkWithCurrentWord;

      const className: string = clsx({
        correct: checkCorrect,
        wrong: checkWrong,
      });

      return (
        <button
          key={index}
          className={className}
          onClick={() => getGuessWord(letter.toUpperCase())}
          disabled={gameOver}
        >
          {letter.toUpperCase()}
        </button>
      );
    });

  return <section id="alphabet">{displayAlphabet}</section>;
}
