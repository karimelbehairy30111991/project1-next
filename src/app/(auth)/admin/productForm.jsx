"use client";

import { useState } from "react";
import { toast } from "react-toastify";

function ProductForm() {
  const [img, setimg] = useState(null);
  const [title, setTitle] = useState(null);
  const [price, setPrice] = useState(null);
  const [description, setDescription] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, seterror] = useState(null);

  const handelSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    seterror(null);

    if (!title || !price || !description) {
      seterror("All input must be filled");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.set("productImg", img);
    formData.set("title", title);
    formData.set("price", price);
    formData.set("description", description);

    // Go to api/userExist/route.js
    const resAddProduct = await fetch("api/addProduct", {
      method: "POST",
      // headers: {
      //   "Content-Type": "application/json",
      // },
      body: formData,
      // body: JSON.stringify({
      //   title,
      //   price,
      //   description,
      // }),
    });

    const data = await resAddProduct.json();
    console.log(data);

    if (resAddProduct.ok) {
      e.target.reset();
      toast.success(data.message);
    } else {
      setLoading(false);
      seterror("faild to create acoount, Please try again");
    }

    setLoading(false);
  };
  return (
    <form onSubmit={handelSubmit} style={{ textAlign: "left" }}>
      <div className="mb-4">
        <label htmlFor="username" className="form-label">
          Product Image
        </label>
        <input
          onChange={(e) => {
            setimg(e.target.files[0]);
          }}
          required
          type="file"
          className="form-control"
          
          aria-describedby="emailHelp"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="exampleInputEmail1" className="form-label">
          Product Title
        </label>
        <input
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          required
          placeholder="T-Shirt"
          type="text"
          className="form-control"
          
          aria-describedby="emailHelp"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="exampleInputPassword1" className="form-label">
          Product Price
        </label>
        <input
          onChange={(e) => {
            setPrice(e.target.value);
          }}
          required
          step={0.1}
          placeholder="$ 99.99"
          type="number"
          className="form-control"
          
        />
      </div>
      <div className="mb-4">
        <label htmlFor="exampleInputPassword1" className="form-label">
          Product Description
        </label>
        <textarea
          onChange={(e) => {
            setDescription(e.target.value);
          }}
          required
          placeholder="Product Description..."
          rows={3}
          className="form-control"
          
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
        disabled={!title || !price || !description}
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
          "Add Product"
        )}
      </button>
      <p style={{ color: "red", marginTop: "1rem", fontSize: "18px" }}>
        {error}
      </p>
    </form>
  );
}

export default ProductForm;
