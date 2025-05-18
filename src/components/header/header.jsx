
import "./header.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBagShopping,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import Navlinks from "./navlinks";

const Header = ({ isSignIn = false, isRegister = false }) => {
  return (
    <header id="headerElement" className="flex">
      <Link href={"/"} className="logo">
        <FontAwesomeIcon
          className="fa-solid fa-bag-shopping"
          style={{
            width: "1.5rem",
            marginRight: "0.3rem",
          }}
          icon={faBagShopping}
        />

        <span style={{ fontWeight: "bold" }}>AWU</span>
        <p style={{ letterSpacing: "0.5px" }}>Shopping</p>
      </Link>
      <Navlinks isSignIn={isSignIn} isRegister={isRegister} />
    </header>
  );
};

export default Header;
