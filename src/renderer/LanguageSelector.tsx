import { Dropdown } from './Dropdown';
import { LOCALES, setLocale, useLocale, useMessages, type Locale } from './i18n';

export function LanguageSelector() {
  const locale = useLocale();
  const t = useMessages();
  return <Dropdown label={t.language} value={locale} options={LOCALES.map(option => ({ value: option.id, label: option.label }))}
    onChange={value => setLocale(value as Locale)} />;
}
