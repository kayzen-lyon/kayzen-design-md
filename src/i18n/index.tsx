import { createContext, useContext, type ReactNode } from "react";
import { dictFr, type Dict } from "./fr";
import { dictEn } from "./en";
import { dictEs } from "./es";
import { dictDe } from "./de";
import { DEFAULT_LOCALE, pathFor, type Locale, type LocaleCode } from "./locales";

export const DICTS: Record<LocaleCode, Dict> = { fr: dictFr, en: dictEn, es: dictEs, de: dictDe };

type Ctx = { locale: Locale; page: string; t: Dict };
const I18n = createContext<Ctx>({ locale: DEFAULT_LOCALE, page: "/", t: dictFr });

export const I18nProvider = ({ locale, page, children }: { locale: Locale; page: string; children: ReactNode }) => (
  <I18n.Provider value={{ locale, page, t: DICTS[locale.code] }}>{children}</I18n.Provider>
);

export const useI18n = () => useContext(I18n);
export const useT = () => useContext(I18n).t;

/** Lien interne dans la langue courante : `href("/formats#css")`. */
export const useHref = () => {
  const { locale } = useContext(I18n);
  return (page: string) => pathFor(locale, page);
};
