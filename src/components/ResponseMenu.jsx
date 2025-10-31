import { UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const ResponseMenu = ({ openNav, serOpenNav }) => {
  const { user } = useUser();
  return (
    <div
      className={`${
        openNav ? "left-0" : "-left-[100%]"
      } fixed bottom-0 top-0 z-20 flex h-screen w-[75%] flex-col justify-between bg-white px-8 pb-6 pt-16 text-black md:hidden rounded-r-xl shadow-md transition-all`}
    >
      <div>
        <div className="flex items-center justify-start gap-3">
          {user ? <UserButton size={50} /> : <FaUserCircle size={50} />}
          <div>
            <div>
              <h1>Hello, {user?.firstName}</h1>
              <h1 className="text-sm text-slate-500">Primium User</h1>
            </div>
          </div>
        </div>
        <nav className="mt-12">
          <ul className="flex flex-col gap-7 text-2xl font-semibold">
            <Link
              to={"/"}
              onClick={() => serOpenNav(false)}
              className=" border-red-500 transition-all text-black cursor-pointer"
            >
              <li>Home</li>
            </Link>
            <Link
              to={"/products"}
              onClick={() => serOpenNav(false)}
              className=" text-black cursor-pointer"
            >
              <li>Products</li>
            </Link>
            <Link
              to={"/abouts"}
              onClick={() => serOpenNav(false)}
              className=" text-black cursor-pointer"
            >
              <li>About</li>
            </Link>
            <Link
              to={"/contacts"}
              onClick={() => serOpenNav(false)}
              className="  text-black cursor-pointer"
            >
              <li>Contact</li>
            </Link>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default ResponseMenu;
