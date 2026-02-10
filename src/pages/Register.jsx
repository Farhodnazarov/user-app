// react imports
import { useEffect, useState } from "react";
// react hook form
import { useForm } from "react-hook-form";
// custom hooks
import { useAuth } from "../hooks/useAuth";
// rrd imports
import { Link } from "react-router-dom";

function Register() {
  const [file, setFile] = useState(null);
  const [photoURL, setPhotoURL] = useState(null);
  const { register: registerUser, loading } = useAuth();

  const { formState, register, handleSubmit, reset, getValues } = useForm({
    mode: "onBlur",
  });

  const { errors } = formState;
  const password = getValues("password");

  const onsubmit = (data) => {
    registerUser({ ...data, photoURL });
    reset();
  };

  useEffect(() => {
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      const base64data = reader.result.split(",")[1];
      const formData = new FormData();

      formData.append("key", "7ff3bba58835b990ee08a5d2f0ff6e3e");
      formData.append("image", base64data);

      try {
        const res = await fetch("https://api.imgbb.com/1/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        setPhotoURL(data.data.url);
      } catch (err) {
        console.log(err);
      }
    };
  }, [file]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <h1 className="mb-5 text-3xl font-bold">Register</h1>

      <form
        onSubmit={handleSubmit(onsubmit)}
        className="flex w-full max-w-[420px] flex-col items-center gap-3"
      >
        {/* Name */}
        <div className="flex w-full flex-col gap-2">
          <label className="pl-2 font-semibold" htmlFor="displayName">
            Name *
          </label>
          <input
            type="text"
            id="displayName"
            className="w-full rounded-lg border px-3 py-1"
            placeholder="Enter Your Name"
            {...register("displayName", {
              required: "User Name is required",
              minLength: {
                value: 3,
                message: "The user name must be more than 3 characters",
              },
              maxLength: {
                value: 10,
                message: "The user name must be less than 10 characters",
              },
            })}
          />
          <small className="text-red-800">
            {errors.displayName && errors.displayName.message}
          </small>
        </div>

        {/* Email */}
        <div className="flex w-full flex-col gap-2">
          <label className="pl-2 font-semibold" htmlFor="email">
            Email *
          </label>
          <input
            type="email"
            id="email"
            className="w-full rounded-lg border px-3 py-1"
            placeholder="Enter Your Email"
            {...register("email", {
              required: "User Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid email",
              },
            })}
          />
          <small className="text-red-800">
            {errors.email && errors.email.message}
          </small>
        </div>

        {/* Image */}
        <div className="flex w-full flex-col gap-2">
          <label className="pl-2 font-semibold" htmlFor="img">
            Image (Optional)
          </label>
          <input
            type="file"
            id="img"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full rounded-lg border px-3 py-1"
          />
        </div>

        {/* Age */}
        <div className="flex w-full flex-col gap-2">
          <label className="pl-2 font-semibold" htmlFor="age">
            Age *
          </label>
          <input
            type="number"
            id="age"
            className="w-full rounded-lg border px-3 py-1"
            placeholder="Enter Your Age"
            {...register("age", {
              required: "User Age is required",
              min: {
                value: 6,
                message: "You are too young to enter this site !",
              },
              max: {
                value: 60,
                message: "You are too old to enter this site !",
              },
            })}
          />
          <small className="text-red-800">
            {errors.age && errors.age.message}
          </small>
        </div>

        {/* Passwords */}
        <div className="flex w-full flex-col gap-3 sm:flex-row">
          <div className="flex w-full flex-col gap-2">
            <label className="pl-2 font-semibold" htmlFor="password">
              Password *
            </label>
            <input
              type="password"
              id="password"
              className="w-full rounded-lg border px-3 py-1"
              placeholder="Enter Your Password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 5,
                  message: "The user password must be more than 5 characters",
                },
                maxLength: {
                  value: 12,
                  message: "The user password must be less than 12 characters",
                },
              })}
            />
          </div>

          <div className="flex w-full flex-col gap-2">
            <label className="pl-2 font-semibold" htmlFor="confirmpassword">
              Confirm Password *
            </label>
            <input
              type="password"
              id="confirmpassword"
              className="w-full rounded-lg border px-3 py-1"
              placeholder="Enter Confirm Password"
              {...register("confirmpassword", {
                required: "Confirm Password is required",
                validate: (conPas) =>
                  password === conPas || "Passwords do not matched !",
              })}
            />
          </div>
        </div>

        {/* Password errors */}
        <div className="mr-auto flex flex-wrap items-center gap-1">
          <small className="text-red-800">
            {errors.password && errors.password.message}
          </small>
          <small>{errors.password && errors.confirmpassword && "and"}</small>
          <small className="text-red-800">
            {errors.confirmpassword && errors.confirmpassword.message}
          </small>
        </div>

        {/* Bottom */}
        <div className="flex w-full flex-wrap items-center justify-between gap-3 text-sm">
          <p>
            If you have an account{" "}
            <Link to="/signIn" className="text-blue-400 hover:text-blue-600">
              Sign In
            </Link>
          </p>

          <button className="cursor-pointer rounded-md border bg-amber-400 px-5 py-1 font-medium text-white active:scale-90">
            {loading ? "Loading..." : "Register"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
