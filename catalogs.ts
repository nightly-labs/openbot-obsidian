import type { TranslatedLocale } from "@openbot/i18n/locale";
import type { MessageCatalog, Translate } from "@openbot/i18n/message";
import messages from "./catalogs.json" with { type: "json" };

export type { MessageCatalog, TranslatedLocale };
export type AppTranslate = Translate<typeof messages.en>;
export const catalogs = messages satisfies Record<TranslatedLocale, MessageCatalog>;
