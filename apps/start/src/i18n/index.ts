import { en } from "./en";
import type { Messages } from "./en";
import { ptBR } from "./pt-br";

/** To add a language, write its messages and list it in these two. */
const messages = { en, "pt-BR": ptBR } satisfies Record<string, Messages>;

export type Locale = keyof typeof messages;

/** Each language is named in itself, so anyone can find theirs. */
export const locales: { id: Locale; name: string }[] = [
  { id: "en", name: "English" },
  { id: "pt-BR", name: "Português" },
];

export const DEFAULT_LOCALE: Locale = "en";

export const getMessages = (locale: Locale): Messages => messages[locale];

const getLanguage = (tag: string) => tag.toLowerCase().split("-")[0];

/** The first browser language the app has, ignoring the region. */
export function detectLocale(): Locale {
  for (const tag of navigator.languages) {
    const match = locales.find(
      ({ id }) => getLanguage(id) === getLanguage(tag)
    );

    if (match) {
      return match.id;
    }
  }

  return DEFAULT_LOCALE;
}

export const formatPercent = (locale: Locale, value: number) =>
  new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
    style: "percent",
  }).format(value);
