import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMapPin } from "react-icons/fi";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaOpencart } from "react-icons/fa6";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { GiCrossedBones } from "react-icons/gi";
import { useCart } from "../context/CartContext";

const Navbar = ({location, setlocation, setopenDropdown, openDropdown, getlocation}) => {

  const {cartItem} = useCart()

    const toggleDropdown = () => {
      setopenDropdown(!openDropdown);
    }
  return (
    <>
      <div className="bg-white py-3 shadow-3xl">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          {/* Logo section */}
          <div className="flex gap-7 items-center">
            <Link to="/" className="text-2xl font-bold text-gray-800">
              <h1>ElectroMandu</h1>
            </Link>
            <div className="flex gap-1 cursor-pointer items-center text-gray-600">
              <FiMapPin className="text-red-500" />
              <span>{location ? <div>
                <p>{location?.country || "Unknown country"}</p>
              </div> : "Add Address"}</span>
              <MdKeyboardArrowDown onClick={toggleDropdown} />
            </div>
          </div>

          {
            openDropdown ? <div className="w-[250px] h-max shadow-3xl z-50 bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md">
                <h1 className="font-semibold mb-4 text-xl flex justify-between">
                   Change Location <span onClick={toggleDropdown}><GiCrossedBones /></span>
                </h1>
                <button onClick={getlocation} className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400">Find my location</button>
            </div> : null
          }
          {/* Navigation links */}

          <div className="flex gap-7 items-center">
            <ul className="flex gap-7 items-center text-xl font-semibold">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "border-b-3 transition-all border-red-500"
                      : "text-black"
                  } cursor-pointer`
                }
              >
                {" "}
                Home
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "border-b-3 transition-all border-red-500"
                      : "text-black"
                  } cursor-pointer`
                }
              >
                {" "}
                Products
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "border-b-3 transition-all border-red-500"
                      : "text-black"
                  } cursor-pointer`
                }
              >
                {" "}
                About
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "border-b-3 transition-all border-red-500"
                      : "text-black"
                  } cursor-pointer`
                }
              >
                {" "}
                Contact
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "border-b-3 transition-all border-red-500"
                      : "text-black"
                  } cursor-pointer`
                }
              >
                {" "}
                Cart
              </NavLink>
            </ul>
            <Link to="/cart" className="relative">
              <FaOpencart className="w-7 h-7" />
              <span className="bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white">
                {cartItem.length}
              </span>
            </Link>
            <div>
              <SignedOut>
                <SignInButton className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer" />
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
