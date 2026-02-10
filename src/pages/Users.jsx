// react imports
import { useEffect, useState } from "react";
// Zustand
import { useUserApp } from "../zustand";
// Axios
import { axiosInstance } from "../lib/axios";
// requests
import { deleteUser } from "../requests";
// toaster
import { toast } from "sonner";
// components
import AddUserModal from "../components/AddUserModal";
// react icons
import { FaTrash } from "react-icons/fa";
import { FaUserEdit } from "react-icons/fa";
import { useTranslation } from "react-i18next";

export default function Users() {
  const [showModal, setShowModal] = useState(false);
  const [editedUser, setEditedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const usersData = useUserApp((state) => state.usersData);
  const setUsers = useUserApp((state) => state.setUsers);
  const { t } = useTranslation();

  // esc bosilganda modal yopilishi
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setShowModal(false);
    };
    if (showModal) {
      window.addEventListener("keydown", handleEsc);
    }
  }, [showModal]);

  useEffect(() => {
    axiosInstance
      .get("/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Delete User
  const handleDelete = ({ id, name }) => {
    deleteUser(id)
      .then(() => {
        setUsers(usersData.filter((user) => user.id !== id));
        toast.info(`User: ${name} deleted`);
      })
      .catch((err) => console.log(err.message));
  };
  // Edit user
  const handleEdit = (user) => {
    setEditedUser(user);
  };

  return (
    <div className="flex flex-col items-center gap-10 py-10">
      <h1 className="text-4xl font-bold">{t("userslist")}</h1>
      {/* Modal ochish btn */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed top-24 right-10 rounded-md bg-amber-100 px-5 py-1 font-medium shadow-md hover:shadow-black"
      >
        Add New User
      </button>
      <div className="flex flex-wrap justify-center gap-5 px-10">
        {!usersData.length && loading && (
          <h2 className="text-4xl font-bold">{t("loading")}...</h2>
        )}
        {!usersData.length && !loading && <h2>{t("nouser")} 😟</h2>}
        {usersData?.map((user) => (
          <div
            key={user.id}
            className="relative w-80 rounded-sm border p-5 text-center shadow-md"
          >
            <h2 className="text-2xl font-semibold">{user.name}</h2>

            <small className="flex justify-around text-[8px]">
              <span>
                <b>{t("email")}</b>: <i>{user.email}</i>
              </span>
              <span>
                <b>{t("phone")}</b>: <i>{user.phone}</i>
              </span>
            </small>

            <p className="font-medium">
              {t("company")} : {user.company.name}
            </p>
            <p>
              {t("homeaddress")}: {user.address.street}
            </p>

            <div className="flex justify-end">
              <button
                onClick={() => handleDelete({ id: user.id, name: user.name })}
                className="absolute top-1 right-2 cursor-pointer hover:rotate-6 hover:text-red-500"
              >
                <FaTrash />
              </button>
              <button
                onClick={() => {
                  setShowModal(true);
                  handleEdit(user);
                }}
                className="absolute right-2 bottom-1 h-6 cursor-pointer hover:rotate-6 hover:text-red-500"
              >
                <FaUserEdit />
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Modal */}
      {showModal && (
        <AddUserModal
          onClose={() => setShowModal(false)}
          editedUser={editedUser}
          setEditedUser={setEditedUser}
        />
      )}
    </div>
  );
}
