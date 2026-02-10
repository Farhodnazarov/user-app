// zustand
import { useUserApp } from "../zustand";

function Home() {
  const user = useUserApp((state) => state.user);

  return (
    <div className="mt-16 flex flex-col items-center justify-center gap-8 px-4 sm:flex-row sm:justify-around">
      {user.photoURL ? (
        <img
          className="w-36 rounded-lg object-cover sm:w-52"
          src={user.photoURL}
          alt="avatar"
        />
      ) : (
        <img
          className="w-36 rounded-full object-cover sm:w-52"
          src="/none-user.jpg"
          alt="avatar"
        />
      )}

      <div className="flex flex-col items-center gap-6 text-center sm:gap-16 sm:text-left">
        <h2 className="text-3xl font-bold tracking-widest sm:text-6xl">
          {user.displayName}
        </h2>
        <p className="font-semibold tracking-widest break-all sm:break-normal">
          {user.email}
        </p>
      </div>
    </div>
  );
}

export default Home;
