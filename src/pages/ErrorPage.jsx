import { NavLink } from "react-router-dom";

function ErrorPage() {
  return (
    <div className="myBg flex min-h-screen flex-col items-center justify-center gap-10 px-4 text-center">
      <div className="flex flex-col gap-3">
        <h1 className="text-[72px] font-black sm:text-[100px]">404</h1>

        <h2 className="text-2xl font-semibold text-black/50 sm:text-4xl">
          Oops, This Page Not Found !
        </h2>

        <h3 className="text-lg text-black/30 sm:text-2xl">
          The Link might be corrupted
        </h3>

        <p className="text-sm sm:text-base">
          or the page may have been removed...
        </p>
      </div>

      <button className="rounded-lg bg-black px-5 py-1 text-white transition active:scale-95">
        <NavLink to="/">Go Back Home</NavLink>
      </button>
    </div>
  );
}

export default ErrorPage;
