import { DOCUMENT, inject, Injectable, LOCALE_ID } from "@angular/core";
import { Router } from "@angular/router";
import { Language } from "../enums/language.enum";
import { Locale } from "../enums/locale.enum";
import { DEFAULT_LOCALE } from "../constants/language.constants";


@Injectable({
    providedIn: 'root'
})
export class LanguageService {
    private readonly localeId = inject(LOCALE_ID)
    private readonly document = inject(DOCUMENT);
    private readonly router = inject(Router)


    convertLocaleToAcceptLanguage(): Language {
        if (this.localeId === (Locale.RU as string)) {
            return Language.RU_RU
        }
        return Language.EN_US
    }

    navigateWithUserLanguage(language: Language, pathToRedirect: string) {
        if (this.doesLocaleMatchLanguage(language)) {
            void this.router.navigate([pathToRedirect]).then(() => {
                this.document.defaultView?.scrollTo({top: 0, behavior: 'smooth'});
            })
        } else {
            const localeToRedirect = this.getLocaleFromLanguage(language);
            window.location.href = localeToRedirect === DEFAULT_LOCALE ? pathToRedirect : `/${localeToRedirect}${pathToRedirect}`
        }
    }

    private doesLocaleMatchLanguage(language: Language) {
        if (this.localeId === (Locale.RU as string)) {
            return language === Language.RU_RU
        }
        return language === Language.EN_US
    }

    private getLocaleFromLanguage(language: Language): Locale {
    if (language === Language.RU_RU) {
      return Locale.RU;
    }
    return DEFAULT_LOCALE;
  }
}