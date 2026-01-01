/**
 * locales.ts
 * Created On : 2025-06-03 15
 * Author : Diwash Pokhrel
 * Description :
 * This file sets up internationalization (i18n) for the application using the `i18next` library
 * and integrates it with React through the `react-i18next` package.
 * The primary goal is to support multiple languages (English, Nepali, Arabic) and configure the necessary
 * localization resources for translation and date formatting.
 *
 * - `resources`: This object holds the language translations for the application. Each language (English, Nepali, Arabic) is
 *   mapped to its respective translation file (e.g., `en`, `np`, `ar`) imported from the `./lang/langExport` file.
 *
 * - `i18n.use(initReactI18next).init`: This initializes the `i18next` library with the configured resources and sets the fallback
 *   language and the default language (`appConfig.locale`) based on the application configuration.
 *
 * - `dateLocales`: This object defines dynamic imports for locale-specific date formatting using the `dayjs` library. The keys
 *   correspond to the available languages, and each value is a function that imports the respective locale's date format.
 *
 * The setup ensures that the application can support multiple languages, allowing for easy translation of the UI and correct
 * date formatting based on the selected language.
 */

import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { en, np, ar } from '././lang/langExport'
import appConfig from '@/configs/app.config'

const resources = {
    en: {
        translation: en,
    },
    np: {
        translation: np,
    },
    ar: {
        translation: ar,
    },
}

i18n.use(initReactI18next).init({
    resources,
    fallbackLng: appConfig.locale,
    lng: appConfig.locale,
    interpolation: {
        escapeValue: false,
    },
})

export const dateLocales: {
    [key: string]: () => Promise<ILocale>
} = {
    en: () => import('dayjs/locale/en'),
    np: () => import('dayjs/locale/ne'),
    ar: () => import('dayjs/locale/ar'),
}

export default i18n
