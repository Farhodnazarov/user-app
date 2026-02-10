import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      home: "Home",
      users: "Users",
      contact: "Contact",
      userslist: "Users List",
      email: "email",
      phone: "phone",
      company: "company",
      homeadrress: "Home Address",
      loading: "Loading",
      nouser: "No user data available",
    },
  },
  uz: {
    translation: {
      home: "Bosh sahifa",
      users: "Foydalanuvchilar",
      contact: "Bog'lanish",
      userslist: "Foydalanuvchilar ro'yxati",
      email: "Email",
      phone: "Tel",
      company: "Korxona",
      homeaddress: "Uy Manzili",
      loading: "Yuklanmoqda",
      nouser: "Foydalanuvchi ma'lumotlari mavjud emas",
    },
  },
  ru: {
    translation: {
      home: "Главная",
      users: "Пользователи",
      contact: "Контакт",
      userslist: "Cписок пользователей",
      email: "Email",
      phone: "Тел",
      company: "Компания",
      homeaddress: "Дом Адрес",
      loading: "Загрузка",
      nouser: "Данные пользователя недоступны",
    },
  },
};

const name = localStorage.getItem("lang") || "en";

i18n.use(initReactI18next).init({
  resources,
  lng: name,

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
