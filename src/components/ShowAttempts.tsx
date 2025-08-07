import { languages } from "../language";
import type { JSX } from "react";

export default function ShowAttempts({
  wrongGuessedCount,
}: {
  wrongGuessedCount: number;
}): JSX.Element {
  return (
    <section id="showAttempt">
      <p>
        You have <span>{languages.length - 1 - wrongGuessedCount}</span>{" "}
        attempts left.
      </p>
    </section>
  );
}
