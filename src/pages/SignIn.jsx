// react hook form
import { useForm } from "react-hook-form";
// custom hooks
import { useAuth } from "../hooks/useAuth";
// rrd imports
import { Link } from "react-router-dom";

function Register() {
  const { signIn, loading } = useAuth();

  const { formState, register, handleSubmit, reset } = useForm({
    mode: "onBlur",
  });

  const { errors } = formState;

  const onsubmit = (data) => {
    signIn(data);
    reset();
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <h1 className="mb-5 text-3xl font-bold">Sign In</h1>

      <form
        onSubmit={handleSubmit(onsubmit)}
        className="flex w-full max-w-[420px] flex-col items-center gap-3"
      >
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

        {/* Password */}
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

        <small className="mr-auto text-red-800">
          {errors.password && errors.password.message}
        </small>

        {/* Bottom */}
        <div className="flex w-full flex-wrap items-center justify-between gap-3 text-sm">
          <p>
            If you don't have an account{" "}
            <Link to="/register" className="text-blue-400 hover:text-blue-600">
              Sign Up
            </Link>
          </p>

          <button className="ml-auto cursor-pointer rounded-md border bg-amber-400 px-5 py-1 font-medium text-white active:scale-90">
            {loading ? "Loading..." : "Sign In"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
