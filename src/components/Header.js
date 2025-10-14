import { useEffect, useState, useContext } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router";
import useStatus from "../utils/useStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () => {
  const [btnName, setbtnName] = useState("Login");

  // if no dependency array - useEffect is called on every render of that component
  // if dependency array is empty ([]) - useEffect is called only on initial render(just once)
  // if dependency array is [btnName] - useEffect is called everytime btnName is updated
  // if dependency array is [dependency] - useEffect is called everytime dependency is updated
  useEffect(() => {
    // console.log("useEffect is called");
  }, [btnName]);

  const status = useStatus();

  const { loggedInUser } = useContext(UserContext);

  // Subscribing to the store using a Selector (Selector is a just a hook)
  const cartItems = useSelector((store) => store.cart.items);

  return (
    <div className="flex justify-between bg-green-100 shadow-lg sm:bg-yellow-100 lg:bg-pink-100">
      <div className="logo-item">
        <img className="w-45" src={LOGO_URL}></img>
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4 text-xl">
          <li className="px-4">Status: {status ? "🟢" : "🔴"}</li>
          <li className="px-4">
            <Link to={"/"}>Home</Link>
          </li>
          <li className="px-4">
            <Link to={"/grocery"}>Grocery</Link>
          </li>
          <li className="px-4 font-bold text-xl">
            <Link to={"/cart"}>Cart ({cartItems.length})</Link>
          </li>
          <li className="px-4">
            <Link to={"/about"}>About Us</Link>
          </li>
          <li className="px-4">
            <Link to={"/contact"}>Contact Us</Link>
          </li>
          <button
            className="px-4"
            onClick={() => {
              setbtnName(btnName === "Login" ? "Logout" : "Login");
            }}
          >
            {btnName}
          </button>
          <li className="px-4 font-bold underline">{loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
