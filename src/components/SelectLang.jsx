import { useTranslation } from "react-i18next";

function SelectLang() {
  const { i18n } = useTranslation();

  const handleChange = (e) => {
    const language = e.target.value;
    i18n.changeLanguage(language);
    localStorage.setItem("lang", language);
  };

  return (
    <div>
      <select className="border" value={i18n.language} onChange={handleChange}>
        <option value="uz">O'zbek tili</option>
        <option value="ru">Русский</option>
        <option value="en">English</option>
      </select>
    </div>
  );
}

export default SelectLang;
