import { assets } from "./../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";

function Navbar() {
  const [visible, setVisible] = useState(false);

  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
  } = useContext(ShopContext);

  const logout = () => {
    navigate("/login");
    localStorage.removeItem("token");
    setToken("");
    // toast.success("Logout successful");
    setCartItems({});
  };

  return (
    <div className="flex items-center justify-between py-5 font-medium">
      <Link to={"/"} className="animate-fade-in hover:scale-105 transition-transform duration-300">
        <h1 className="text-3xl font-bold font-serif text-gray-200 tracking-wider">cart<span className="text-pink-500">X</span></h1>
      </Link>

      <ul className="hidden sm:flex gap-5 text-sm text-gray-200">
        <NavLink to="/" className="flex flex-col items-center gap-1">
          <p>HOME</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-300 hidden" />
        </NavLink>
        <NavLink to="/collection" className="flex flex-col items-center gap-1">
          <p>COLLECTION</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-300 hidden" />
        </NavLink>
        <NavLink to="/about" className="flex flex-col items-center gap-1">
          <p>ABOUT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-300 hidden" />
        </NavLink>
        <NavLink to="/contact" className="flex flex-col items-center gap-1">
          <p>CONTACT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-300 hidden" />
        </NavLink>

        <NavLink
          target="_blank"
          to="http://localhost:5174/"
          className="flex flex-col items-center gap-1 transition-transform hover:-translate-y-1 duration-300"
        >
          <span className="border px-5 text-sm py-1 rounded-full -mt-1">
            Admin Panel
          </span>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-300 hidden" />
        </NavLink>
      </ul>

      <div className="flex items-center gap-6">
        <img
          onClick={() => setShowSearch(true)}
          src={assets.search_icon}
          className="w-5 cursor-pointer invert opacity-80 hover:opacity-100 transition-opacity"
          alt="searchIcon"
        />

        <div className="group relative">
          <img
            onClick={() => (token ? null : navigate("/login"))}
            src={assets.profile_icon}
            className="w-5 cursor-pointer invert opacity-80 hover:opacity-100 transition-opacity"
            alt="pofileIcon"
          />

          {/* dropdown menu for profile icon */}
          {token && (
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4 z-50">
              <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-gray-800 text-gray-300 rounded shadow-xl">
                <p className="cursor-pointer hover:text-white transition-colors duration-200">My Profile</p>
                <p
                  onClick={() => navigate("/orders")}
                  className="cursor-pointer hover:text-gray-400"
                >
                  Orders
                </p>
                <p onClick={logout} className="cursor-pointer hover:text-gray-400">
                  Logout
                </p>
              </div>
            </div>
          )}
        </div>

        {/* card icon start */}
        <Link to="/cart" className="relative group">
          <img src={assets.cart_icon} className="w-5 min-w-5 invert opacity-80 group-hover:opacity-100 transition-opacity" alt="cartIco" />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>
        {/* card icon end */}

        {/* mobile responsive menu icon */}
        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          alt="menu_icon"
          className="w-5 cursor-pointer sm:hidden invert opacity-80 hover:opacity-100 transition-opacity"
        />
      </div>

      {/* sidebar menu for small screen basically for mobile */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-gray-900 z-50 transition-all ${
          visible ? "w-full" : "w-0"
        }`}
      >
        <div className="flex flex-col text-gray-300">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer"
          >
            <img
              className="h-4 rotate-180 invert opacity-80"
              src={assets.dropdown_icon}
              alt="close_icon"
            />
            <p>Back</p>
          </div>

          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/collection"
          >
            Collection
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/about"
          >
            About
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/contact"
          >
            Contact
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border border-gray-700 hover:bg-gray-800 transition-colors duration-300"
            to="http://localhost:5174/"
          >
            Admin Panel
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
