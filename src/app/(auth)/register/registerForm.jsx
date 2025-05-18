"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Bounce, toast, ToastContainer } from "react-toastify";

function RegisterForm() {
  const [isRed, setisRed] = useState(false)
  const [name, setname] = useState(null);
  const [email, setemail] = useState(null);
  const [password, setpassword] = useState(null);
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState(null);
  const router = useRouter();

  const handelSubmit = async (e) => {
    e.preventDefault();
    setloading(true);
    seterror(null);
    setisRed(false)
    // chek input not empty
    if (!name || !email || !password) {
      seterror("all input must be filled");
      toast.error("all input must be filled");
      setloading(false);
      return;
    }
    // تحقق من قوة كلمة المرور
    const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!strongPassword.test(password)) {
      setisRed(true);
      seterror(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
      );
      toast.error(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
      );
      setloading(false);
      return;
    }

    // chek email exist
    const resUserExist = await fetch("api/userExist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const isUserExist = await resUserExist.json();
    // console.log(isUserExist.user);
    if (isUserExist.user) {
      seterror("Email already exist");
      toast.error("Email already exist");
      setloading(false);
      return;
    }
    // send data from frontend
    const response = await fetch("api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    // console.log(response);
    if (response.ok) {
      e.target.reset();
      toast.success("your acount has been created successfully");
      router.push("/signin");
    } else {
      seterror("faild to create acoount, Please try again");
    }
    setloading(false);
  };
  return (
    <form onSubmit={handelSubmit} style={{ textAlign: "left" }}>
      <div className="mb-4">
        <label htmlFor="username" className="form-label">
          Username
        </label>
        <input
          onChange={(e) => {
            setname(e.target.value);
          }}
          required
          type="text"
          className="form-control"
          id="username"
          aria-describedby="emailHelp"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="exampleInputEmail1" className="form-label">
          Email address
        </label>
        <input
          onChange={(e) => {
            setemail(e.target.value);
          }}
          required
          type="email"
          className="form-control"
          id="exampleInputEmail1"
          aria-describedby="emailHelp"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="exampleInputPassword1" className="form-label">
          Password
        </label>
        <input
          style={{ backgroundColor: isRed ? "#a76565" : null }}
          onChange={(e) => {
            setpassword(e.target.value);
          }}
          required
          type="password"
          className="form-control"
          id="exampleInputPassword1"
        />
      </div>
      {/* <div className="mb-3 form-check">
        <input
          type="checkbox"
          className="form-check-input"
          id="exampleCheck1"
        />
        <label className="form-check-label" htmlFor="exampleCheck1">
          Check me out
        </label>
      </div> */}
      <button
        disabled={!name || !email || !password}
        type="submit"
        className="btn btn-primary"
      >
        {loading ? (
          <div
            className="spinner-border"
            role="status"
            style={{ width: "1.3rem", height: "1.3rem" }}
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        ) : (
          "Create Account"
        )}
      </button>
      <p style={{ color: "red", marginTop: "1rem", fontSize: "18px" }}>
        {error}
      </p>
    </form>
  );
}

export default RegisterForm;
