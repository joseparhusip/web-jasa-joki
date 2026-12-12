import type { Locale } from "../config";
import { en, type Dictionary } from "./en";
import { id } from "./id";

export type { Dictionary };
export const dictionaries: Record<Locale, Dictionary> = { en, id };
