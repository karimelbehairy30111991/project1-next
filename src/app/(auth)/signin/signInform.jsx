"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";

function SignInform() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [email, setemail] = useState(null);
  const [password, setpassword] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, seterror] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    seterror(null);

    // sign in with email & password
    // Go to api/auth/[...nextauth]/route.js
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (!res.ok) {
      seterror("invalid email or password");
      setLoading(false);
      return;
    } else {
      setLoading(false);
    }
    router.replace('/');
    setLoading(false);
  };
  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
      <div className="mb-4">
        <label htmlFor="exampleInputEmail1" className="form-label">
          Email address
        </label>
        <input
          onChange={(e) => {
            setemail(e.target.value);
          }}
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
          onChange={(e) => {
            setpassword(e.target.value);
          }}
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
        disabled={!email || !password}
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
          "Sign in"
        )}
      </button>
      <p style={{ color: "red", marginTop: "1rem", fontSize: "18px" }}>
        {error}
      </p>
      {/* {status}
      <br />
      {status === "authenticated" && (
        <div>
          <p>Signed in as {session.user.email}</p>
          <p>Signed in as {session.user.email}</p>
        </div>
      )}
      <br />
      <br />

      {status === "authenticated" && (
        <button
          onClick={() => {
            signOut();
          }}
          className="btn btn-danger"
        >
          Sign out
        </button>
      )} */}
    </form>
  );
}

export default SignInform;
