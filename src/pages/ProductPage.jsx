import { useParams } from "react-router-dom";

function ProductPage() {
  const { id } = useParams();

  return (
    <div style={{ padding: "40px" }}>
      <h1>Product Details</h1>
      <h2>Product ID: {id}</h2>
      <p>This is your product page (you will design it next)</p>
    </div>
  );
}

export default ProductPage;
