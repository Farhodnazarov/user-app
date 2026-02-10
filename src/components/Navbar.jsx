import { NavLink } from "react-router-dom";
import { useState } from "react";
// react icons
import { IoIosLogOut } from "react-icons/io";
import { HiMenuAlt3, HiX } from "react-icons/hi";
// custom hooks
import { useAuth } from "../hooks/useAuth";
// zustand
import { useUserApp } from "../zustand";
// i18n
import { useTranslation } from "react-i18next";
import SelectLang from "./SelectLang";

function Navbar() {
  const { logOut } = useAuth();
  const user = useUserApp((state) => state.user);
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      {/* NAVBAR */}
      <div className="myContainer flex items-center justify-between py-2">
        {/* Logo */}
        <NavLink to={"/"}>
          <img src="user-logotip.png" alt="logo" width={50} />
        </NavLink>

        {/* Desktop Menu */}
        <ul className="hidden items-center sm:flex">
          <li className="rounded-lg px-5 py-1 hover:bg-cyan-100">
            <NavLink to="/">{t("home")}</NavLink>
          </li>
          <li className="rounded-lg px-5 py-1 hover:bg-cyan-100">
            <NavLink to="/users">{t("users")}</NavLink>
          </li>
          <li className="rounded-lg px-5 py-1 hover:bg-cyan-100">
            <NavLink to="/contact">{t("contact")}</NavLink>
          </li>
        </ul>

        {/* User + Logout (Desktop) */}
        <div className="hidden items-center gap-3 sm:flex">
          <SelectLang />
          <img
            className="w-12 rounded-full object-cover"
            src={user.photoURL || "/none-user.jpg"}
            alt="avatar"
          />
          <button
            onClick={logOut}
            className="cursor-pointer rounded-lg border bg-red-200 px-2 py-1 active:scale-90"
          >
            <IoIosLogOut />
          </button>
        </div>

        {/* Burger Button (Mobile) */}
        <button onClick={() => setOpen(true)} className="text-3xl sm:hidden">
          <HiMenuAlt3 />
        </button>
      </div>

      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/50"
        ></div>
      )}

      {/* SLIDE MENU */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-64 bg-white p-5 shadow-lg transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close */}
        <button onClick={() => setOpen(false)} className="mb-6 text-3xl">
          <HiX />
        </button>

        {/* User */}
        <div className="mb-6 flex items-center gap-3">
          <img
            className="w-12 rounded-full object-cover"
            src={user.photoURL || "/none-user.jpg"}
            alt="avatar"
          />
          <span className="font-semibold">{user.displayName}</span>
        </div>

        {/* Mobile Menu */}
        <ul className="flex flex-col gap-4">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-2 hover:bg-cyan-100"
          >
            {t("home")}
          </NavLink>
          <NavLink
            to="/users"
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-2 hover:bg-cyan-100"
          >
            {t("users")}
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-2 hover:bg-cyan-100"
          >
            {t("contact")}
          </NavLink>
        </ul>

        {/* Logout */}
        <button
          onClick={logOut}
          className="mt-10 flex items-center gap-3 rounded-lg border bg-red-200 px-3 py-2"
        >
          <IoIosLogOut />
          Logout
        </button>
      </div>
    </>
  );
}

export default Navbar;
