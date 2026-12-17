import type { Locale } from "../config";
import en, { type Dictionary } from "./en";
import ru from "./ru";
import uz from "./uz";

const dictionaries: Record<Locale, Dictionary> = { en, uz, ru };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
export type { Dictionary };
