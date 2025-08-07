import { clsx } from "clsx";
import { getFarewellText } from "../utils.ts";
import { languages } from "../language.ts";
import type { JSX } from "react";

type DiplayProps = {
  gameWon: boolean;
  gameLost: boolean;
  checkLastGuessed: boolean;
  gameOver: boolean;
  wrongGuessedCount: number;
  guessedWord:string[];
};

export default function DisplayResult({
  gameWon,
  gameLost,
  checkLastGuessed,
  gameOver,
  wrongGuessedCount,
  guessedWord
}: DiplayProps):JSX.Element {
  const className: string = clsx("displayEl", {
    gameWonEl: gameWon,
    gameLostEl: gameLost,
    farewell: !gameOver && checkLastGuessed && wrongGuessedCount > 0,
    guessTrue: !gameOver && !checkLastGuessed && guessedWord.length > 0,
    introGuess: !gameOver && !(guessedWord.length > 0) 
  });
  const countTrue: boolean = wrongGuessedCount > 0;
console.log(checkLastGuessed)
  function status(): JSX.Element | null {
    if (!gameOver && checkLastGuessed && countTrue) {
      return <p>{getFarewellText(languages[wrongGuessedCount - 1].name)}</p>;
    }
    if (gameWon) {
      return (
        <>
          <h2>You win! 🏆</h2>
          <p>Well done ! 👏</p>
        </>
      );
    }
    if (gameLost) {
      return (
        <>
          <h2>Game over!</h2>
          <p>You lose! Better start learning Assembly 😔 </p>
        </>
      );
    }
    
    if(!gameOver && !checkLastGuessed && guessedWord.length > 0 ){

      return (
        <>
           <p> You Are Doing Well 😉</p>
        </>
      )
    }
    if(!gameOver){

      return(
        <>
        <h2> Can you guess the word 🤷</h2>
        </>
      )
    }

    return null;
  }

  return <section className={className}>{status()}</section>;
}
