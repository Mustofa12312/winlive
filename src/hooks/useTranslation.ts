import { translations } from '@/i18n/translations';
import { useBoardStore } from '@/stores/useBoardStore';

export function useTranslation() {
  const language = useBoardStore((s) => s.settings.language);
  return {
    t: translations[language],
    language,
  };
}
