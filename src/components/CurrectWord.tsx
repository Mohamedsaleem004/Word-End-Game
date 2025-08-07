import type { JSX } from "react";

type CurrectProps = {
  correntWord: string;
  guessedWord: string[];
  gameOver: boolean;
};

export default function CurrectWordF({
  correntWord,
  guessedWord,
  gameOver,
}: CurrectProps):JSX.Element {
  const displayCorrentWord: JSX.Element[] = correntWord
    .split("")
    .map((word: string, index: number): JSX.Element => {
      const checkIncludes: boolean = guessedWord.includes(word.toUpperCase());

      const style: { color: string } = {
        color: !checkIncludes ? "red" : "black",
      };

      return gameOver ? (
        <span key={index} style={style}>
          {word.toUpperCase()}
        </span>
      ) : (
        <span key={index}>{checkIncludes ? word.toUpperCase() : ""}</span>
      );
    });

  return <section id="wordEl">{displayCorrentWord}</section>;
}
