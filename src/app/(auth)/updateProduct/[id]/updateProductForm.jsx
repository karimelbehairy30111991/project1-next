'use client'


import { notFound } from 'next/navigation';
import { useRouter } from "next/navigation";
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

const UpdateProductForm = ({ productId }) => {
  const [title, setTitle] = useState(null);
  const [price, setPrice] = useState(null);
  const [description, setDescription] = useState(null);
  const [loading, setLoading] = useState(false);
    const [error, seterror] = useState(null);
    
    const router = useRouter();

    const handelSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        seterror(null);

        if (!title || !price || !description) {
          seterror("All input must be filled");
          setLoading(false);
          return;
        }
// send data to DB
   // Go to api/register/route.js
   const response = await fetch("http://localhost:3000/api/updateProduct", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      price,
        description,
      productId
    }),
  });

 
  if (response.ok) {
    toast.success('product updated successfuly')
    router.push("/");
  } else {
    setLoading(false);
    seterror("faild to update product, Please try again");
  }

  setLoading(false);
};

  const [data, setData] = useState(null);

  useEffect(() => {
    const getData = async (productId) => {
      const res = await fetch(
        `http://localhost:3000/api/getOneProduct?id=${productId}`
      );
      if (!res.ok) {
      
        notFound();
      }
      const data = await res.json();
        setData(data);
        setTitle(data.title);
        setPrice(data.price);
        setDescription(data.description)
    };
    getData(productId);
  }, [productId]);

  if (!data) {
    return<p>loading.....</p>
  }
  return (
    <form onSubmit={handelSubmit} style={{ textAlign: "left" }}>
      <div className="mb-4">
        <label htmlFor="exampleInputEmail1" className="form-label">
          Product Title
        </label>
        <input
          defaultValue={data.title}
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
          defaultValue={data.price}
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
          defaultValue={data.description}
          onChange={(e) => {
            setDescription(e.target.value);
          }}
          required
          placeholder="Product Description..."
          rows={3}
          className="form-control"
        />
      </div>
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
          "Update Product"
        )}
      </button>
      <p style={{ color: "red", marginTop: "1rem", fontSize: "18px" }}>
        {error}
      </p>
    </form>
  );
};

export default UpdateProductForm;
