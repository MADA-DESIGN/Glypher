Parfait 👌 tu utilises **Tauri + Vite + React (TSX)** → c’est une config très moderne.
Dans ce cas, la gestion des traductions se fait côté React, et on peut utiliser soit une **lib dédiée comme `i18next`**, soit un petit système maison avec JSON.

Je vais te montrer les deux façons :

---

# 🔹 1. Avec une lib standard : `i18next` + `react-i18next`

C’est la solution la plus courante pour React/Vite.

### 1. Installe les dépendances

```bash
npm install i18next react-i18next
```

### 2. Crée tes fichiers de traduction

Dans `src/locales/` :

`en.json`

```json
{
  "title": "Hello, world!",
  "button.click": "Click here"
}
```

`fr.json`

```json
{
  "title": "Bonjour le monde !",
  "button.click": "Cliquez ici"
}
```

### 3. Configure i18n (ex. `src/i18n.ts`)

```ts
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import fr from "./locales/fr.json";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
    },
    lng: "en", // langue par défaut
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

export default i18n;
```

### 4. Utilise dans `main.tsx`

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./i18n"; // importe la config i18n

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### 5. Dans ton `App.tsx`

```tsx
import { useTranslation } from "react-i18next";

export default function App() {
  const { t, i18n } = useTranslation();

  return (
    <div>
      <h1>{t("title")}</h1>
      <button>{t("button.click")}</button>

      <select
        onChange={(e) => i18n.changeLanguage(e.target.value)}
        defaultValue={i18n.language}
      >
        <option value="en">English</option>
        <option value="fr">Français</option>
      </select>
    </div>
  );
}
```

👉 Résultat : ton app charge les traductions dynamiquement avec `t("clé")` et tu peux changer de langue avec le `<select>`.

---

# 🔹 2. Solution maison (sans lib)

Si tu veux éviter `i18next`, tu peux juste importer ton JSON directement.

### `App.tsx`

```tsx
import { useState } from "react";
import en from "./locales/en.json";
import fr from "./locales/fr.json";

const translations: Record<string, any> = { en, fr };

export default function App() {
  const [lang, setLang] = useState<"en" | "fr">("en");

  const t = (key: string) => translations[lang][key] || key;

  return (
    <div>
      <h1>{t("title")}</h1>
      <button>{t("button.click")}</button>

      <select value={lang} onChange={(e) => setLang(e.target.value as "en" | "fr")}>
        <option value="en">English</option>
        <option value="fr">Français</option>
      </select>
    </div>
  );
}
```

👉 Résultat : même logique, mais plus simple (pas de dépendances).

---

# 🔹 Bonus Tauri

Dans Tauri, tu peux :

* Lire la **langue système** depuis Rust (`tauri-plugin-localhost` ou `sys-locale`) et passer l’info au frontend.
* Sauvegarder la langue choisie avec **localStorage** ou via une **commande Rust** pour la restaurer au prochain lancement.

---

⚡ Question pour toi :
Veux-tu que je te montre **comment détecter automatiquement la langue système côté Rust dans Tauri** et l’envoyer à ton frontend React ?
