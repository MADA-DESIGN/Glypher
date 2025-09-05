import Session from "../components/Session";
import LoginImage from "../assets/loginPage/bg.webp";

type LoginProps = {
  goToSettings: () => void;
};
import { useLanguage } from "../context/LanguageContext";

export default function Login({ goToSettings }: LoginProps) {
  const { t } = useLanguage();
  return (
    <>
      <Session>
        <img
          src={LoginImage}
          alt="login"
          className="absolute top-0 left-0 w-full h-full object-cover -z-1"
          loading="lazy"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
        />

        <div className="relative w-full h-full flex flex-col justify-center items-center gap-8">
          <h2 className="text-4xl font-bold">
            {t("message")}
          </h2>
          <button onClick={goToSettings}><span>{t("button.click")}</span></button>
          <h3>No account? <a className="underline" href="#">Create one</a></h3>
        </div>
      </Session>
    </>
  );
}
