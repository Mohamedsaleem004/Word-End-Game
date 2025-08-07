import type { JSX } from "react";

type NewgameProps = {
  gameOver: boolean;
  newGame: () => void;
};

export default function NewGame({
  gameOver,
  newGame,
}: NewgameProps): JSX.Element {
  return (
    <>
      {gameOver && (
        <button id="newGame" onClick={newGame}>
          New Game
        </button>
      )}
    </>
  );
}
