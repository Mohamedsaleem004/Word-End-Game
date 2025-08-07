import { clsx } from "clsx";
import { languages } from "../language.ts";
import type { JSX } from "react";

type Language = {
  name: string;
  backgroundColor: string;
  color: string;
};
type Style = {
  backgroundColor: string;
  color: string;
};

export default function Language({
  wrongGuessedCount,
}: {
  wrongGuessedCount: number;
}):JSX.Element {
  const language: JSX.Element[] = languages.map(
    (lang: Language, index: number): JSX.Element => {
      const checkLanguage: boolean = index < wrongGuessedCount;

      const className: string = clsx(
        `languageSpan  ${checkLanguage ? "langueageKilled" : ""}`
      );

      const style: Style = {
        backgroundColor: lang.backgroundColor,
        color: lang.color,
      };
      return (
        <span key={lang.name} className={className} style={style}>
          {lang.name}
        </span>
      );
    }
  );

  return <section id="languageEl">{language}</section>;
}
