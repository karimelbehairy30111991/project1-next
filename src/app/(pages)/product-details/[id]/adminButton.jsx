'use client'


import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";




const AdminButton = ({ productId, imgPublicId }) => {
  const [loading, setLoading] = useState(false);
  const [error, seterror] = useState(null);
  const router = useRouter();

  const handleDelet = async () => {
    setLoading(true);
    seterror(null);

    const response = await fetch("http://localhost:3000/api/deletProduct", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        imgPublicId,
      }),
    });

    if (response.ok) {
      toast.success("Deleted product successfuly");
      router.push("/");
    } else {
      setLoading(false);
      seterror("faild to delete product, Please try again");
    }

    setLoading(false);
  };
  

  return (
    <div
      className="flex"
      style={{ justifyContent: "center", gap: "2rem", marginTop: "2rem" }}
    >
      <Link  href={`/updateProduct/${productId}`} className="flex update-product">
        <FontAwesomeIcon style={{ width: "1.1rem" }} icon={faPen} />
        Update Product
      </Link>
      <button onClick={handleDelet} className="flex delet-product">
        <FontAwesomeIcon style={{ width: "1.1rem" }} icon={faTrash} />
        {loading ? "loading..." : "Delet Product"}
      </button>
      <p>{error}</p>
    </div>
  );
};
export default AdminButton;