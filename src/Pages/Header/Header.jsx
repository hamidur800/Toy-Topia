import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../../provider/AuthProvider";

function Header() {
  const { user, logOut } = useContext(AuthContext);
  const links = (
    <>
      <li className="font-medium text-lg">
        <NavLink to="/Home">Home</NavLink>
      </li>
      <li className="font-medium text-lg">
        <NavLink to="/Alltoys">All Toys</NavLink>
      </li>
      <li className="font-medium text-lg">
        <NavLink to="/AboutUs">About Us</NavLink>
      </li>
      <li className="font-medium text-lg">
        <NavLink to="/ContactUs">Contact Us</NavLink>
      </li>

      {user && (
        <li className="font-medium text-lg">
          <NavLink to="/MyProfile">My Profile</NavLink>
        </li>
      )}
    </>
  );

  const handleLogout = () => {
    logOut()
      .then(() => {
        Swal.fire(
          "Logged Out!",
          "You have successfully logged out.",
          "success"
        );
      })
      .catch((err) => {
        Swal.fire("Error!", err.message, "error");
      });
  };

  return (
    <>
      <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-300 text-gray-800 sticky top-0 z-50">
        <div className="navbar w-11/12 mx-auto flex justify-between items-center">
          {/* ---------- Navbar Start ---------- */}
          <div className="flex items-center gap-2">
            <div className="dropdown lg:hidden">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-100 mt-3 w-52 p-2 shadow"
              >
                {links}
              </ul>
            </div>

            <NavLink to="/Home">
              <h2 className="font-extrabold text-3xl">
                <span className="text-white">Toy</span> Topia
              </h2>
            </NavLink>
          </div>

          {/* ---------- Navbar Center ---------- */}
          <div className="hidden lg:flex nevber">
            <ul className="menu menu-horizontal px-1">{links}</ul>
          </div>

          {/* ---------- Navbar End (Right Side) ---------- */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="relative group flex items-center gap-3">
                {/* User Image */}
                <img
                  loading="lazy"
                  src={
                    user.photoURL ||
                    "https://w7.pngwing.com/pngs/178/595/png-transparent-user-profile-computer-icons-login-user-avatars-thumbnail.png"
                  }
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-red-500 cursor-pointer"
                />

                {/* Hover: show name + logout */}
                <div className="absolute right-0 top-12 w-44 bg-white border rounded-lg shadow-lg p-3 hidden group-hover:block z-10">
                  <p className="text-gray-700 text-sm font-semibold text-center">
                    {user.displayName || "User"}
                  </p>
                </div>
              </div>
            ) : (
              ""
            )}
            {user ? (
              <button
                onClick={handleLogout}
                className="btn bg-red-500 text-white outline-none border-none hover:bg-red-600 transition tracking-tight"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="btn outline-none border-none  bg-[#6453F7] text-white hover:bg-[#5244d2] transition tracking-tight"
              >
                Log in
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
