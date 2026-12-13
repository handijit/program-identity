import { ProgramIdentityError } from "./errors";

/** The brand every display name starts with. */
export const BRAND_NAME = "Han Dijit";

/** Words dropped from a program's name for its display name and id (D27, D28, D36). */
export const GENERIC_WORDS: readonly string[] = [
  "Takip",
  "Programı",
  "Yazılımı",
  "Sistemi",
  "CRM",
];

const lower = (word: string): string => word.toLocaleLowerCase("tr-TR");
const GENERIC = new Set(GENERIC_WORDS.map(lower));
const BRAND_WORDS = BRAND_NAME.split(" ").map(lower);
const ACRONYM = /^\p{Lu}{2,}$/u;
const ASCII: Readonly<Record<string, string>> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
  â: "a",
  î: "i",
  û: "u",
};

/**
 * The words that name the program: the name without a leading "Han Dijit" and without the generic
 * words; a name made only of generic words keeps its acronyms ("CRM Yazılımı" → CRM).
 */
const ownWords = (name: string): string[] => {
  if (typeof name !== "string")
    throw new ProgramIdentityError(
      "INVALID_NAME",
      "A program's name must be a string"
    );
  let words = name.trim().split(/\s+/u).filter(Boolean);
  if (BRAND_WORDS.every((brand, index) => lower(words[index] ?? "") === brand))
    words = words.slice(BRAND_WORDS.length);
  const kept = words.filter((word) => !GENERIC.has(lower(word)));
  const own =
    kept.length > 0 ? kept : words.filter((word) => ACRONYM.test(word));
  if (own.length === 0)
    throw new ProgramIdentityError(
      "INVALID_NAME",
      `"${name}" leaves no name once "${BRAND_NAME}" and the generic words are dropped`
    );
  return own;
};

/** "Han Dijit" + the name without the generic words (D28): "Oto Servis Takip Programı" → "Han Dijit Oto Servis". */
export const displayName = (name: string): string =>
  `${BRAND_NAME} ${ownWords(name).join(" ")}`;

/**
 * The program's id (D36): the display name without "Han Dijit", Turkish letters in ASCII, kebab
 * case: "Oto Servis Takip Programı" → `oto-servis`. Repository, product record, download path,
 * licence product and `com.handijit.<id>` use it.
 */
export const programId = (name: string): string =>
  Object.entries(ASCII)
    .reduce(
      (text, [from, to]) => text.replaceAll(from, to),
      lower(ownWords(name).join(" "))
    )
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
