type SettingsProps = {
  goToLogin: () => void;
};
import { useLanguage } from "../context/LanguageContext";

export default function Settings({ goToLogin }: SettingsProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center gap-4 z-999">
      <h1 className="text-2xl font-bold">{t("settings")}</h1>

      <select
        className="border border-gray-300 rounded-md shadow-sm px-2 py-1"
        value={lang}
        onChange={(e) => setLang(e.target.value as "en" | "fr")}
      >
        <option value="en">{t("English")}</option>
        <option value="fr">{t("Français")}</option>
      </select>
      <button onClick={goToLogin}><span>Retour au login</span></button>
    </div>
  );
}
