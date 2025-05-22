"use client";

import {
  faCartShopping,
  faPlus,
  faRightToBracket,
  faSignOut,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

const Navlinks = ({ isSignIn, isRegister, isAdminPage}) => {
  const { data: session, status } = useSession();

  if (status == 'loading') {
    return (
      <p>Loading.....</p>
    )
  }

  if (status == 'authenticated' && session.user.email == 'admin@admin.com') {
    return (
      <nav className="links flex">
        <button
          className="sign-out"
          style={{ marginRight: "1rem" }}
          onClick={() => {
            signOut();
          }}
        >
          <FontAwesomeIcon
            className="fa-solid fa-user-plus"
            style={{
              width: "0.8rem",
            }}
            icon={faSignOut}
          />
          Sign Out
        </button>
        <Link
          className={`register ${isAdminPage ? "border" : null} `}
          href="/admin"
          style={{ marginRight: "2rem" }}
        >
          <FontAwesomeIcon
            className="fa-solid fa-user-plus"
            style={{
              width: "0.8rem",
            }}
            icon={faPlus}
          />
          Add Product
        </Link>
        <h2>hello {session.user.name} </h2>
      </nav>
    );
    
  }








  return (
    <nav className="links flex">
      {status === "authenticated" && (
        <>
          <Link style={{ position: "relative" }} className="cart" href="/cart">
            <FontAwesomeIcon
              className="fa-solid fa-cart-shopping"
              style={{
                width: "0.8rem",
              }}
              icon={faCartShopping}
            />
            $0.00
            <span className="products-number">2</span>
          </Link>
          <button
            onClick={() => {
              signOut();
            }}
            className="sign-in"
          >
            Sign out
          </button>
          <p>welcom {session.user.name}</p>
        </>
      )}
      {status === "unauthenticated" && (
        <>
          <Link
            className={`sign-in ${isSignIn ? " border" : null}`}
            href="/signin"
          >
            <FontAwesomeIcon
              className="fa-solid fa-right-to-bracket"
              style={{
                width: "0.8rem",
              }}
              icon={faRightToBracket}
            />
            Sign in
          </Link>

          <Link
            className={`register ${isRegister ? " border" : null}`}
            href="/register"
          >
            <FontAwesomeIcon
              className="fa-solid fa-user-plus"
              style={{
                width: "0.8rem",
              }}
              icon={faUserPlus}
            />
            Register
          </Link>
        </>
      )}
    </nav>
  );
};

export default Navlinks;
