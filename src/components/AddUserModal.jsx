import { useForm } from "react-hook-form";
import { useUserApp } from "../zustand";
import { toast } from "sonner";
import { createUser, editUser } from "../requests";
import { FaRegWindowClose } from "react-icons/fa";

export default function AddUserModal({ onClose, editedUser, setEditedUser }) {
  const setUsers = useUserApp((state) => state.setUsers);
  const usersData = useUserApp((state) => state.usersData);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: editedUser?.name || "",
      email: editedUser?.email || "",
      phone: editedUser?.phone || "",
      address: editedUser?.address.street || "",
      company: editedUser?.company.name || "",
    },
  });

  const onSubmit = (data) => {
    const newUser = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: { street: data.address },
      company: { name: data.company },
    };

    if (editedUser) {
      const userId = editedUser.id;
      editUser({ id: userId, editedNewUser: newUser })
        .then((res) => {
          const updatedUsers = usersData.map((u) =>
            u.id === res.id ? res : u,
          );
          setUsers(updatedUsers);
          toast.info("User updated");
        })
        .catch((err) => toast.error(err.message));
      onClose();
      setEditedUser(null);
      return;
    }

    createUser(newUser)
      .then((res) => {
        setUsers([...usersData, res]);
        toast.success("New user added");
        reset();
        onClose();
      })
      .catch(() => toast.error("Something went wrong"));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer text-lg text-gray-400 hover:text-gray-600"
        >
          <FaRegWindowClose />
        </button>

        <h2 className="mb-4 text-center text-xl font-semibold">Add New User</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Name
            </label>
            <input
              className={`w-full rounded-lg border px-3 py-2 text-sm transition outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200 ${
                errors.name ? "border-red-400" : "border-gray-300"
              }`}
              {...register("name", { required: "Name required" })}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Address
            </label>
            <input
              className={`w-full rounded-lg border px-3 py-2 text-sm transition outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200 ${
                errors.address ? "border-red-400" : "border-gray-300"
              }`}
              {...register("address", { required: "Address required" })}
            />
            {errors.address && (
              <p className="mt-1 text-xs text-red-500">
                {errors.address.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Company
            </label>
            <input
              className={`w-full rounded-lg border px-3 py-2 text-sm transition outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200 ${
                errors.company ? "border-red-400" : "border-gray-300"
              }`}
              {...register("company", { required: "Company required" })}
            />
            {errors.company && (
              <p className="mt-1 text-xs text-red-500">
                {errors.company.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Email
            </label>
            <input
              type="email"
              className={`w-full rounded-lg border px-3 py-2 text-sm transition outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200 ${
                errors.email ? "border-red-400" : "border-gray-300"
              }`}
              {...register("email", { required: "Email required" })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Phone
            </label>
            <input
              className={`w-full rounded-lg border px-3 py-2 text-sm transition outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200 ${
                errors.phone ? "border-red-400" : "border-gray-300"
              }`}
              {...register("phone", { required: "Phone required" })}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 cursor-pointer rounded-lg border py-2 text-sm hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-1/2 cursor-pointer rounded-lg bg-amber-400 py-2 text-sm font-medium hover:bg-amber-500"
            >
              {editedUser ? "Edit" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
