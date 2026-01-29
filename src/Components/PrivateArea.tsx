import { Link, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import Product from './Product'
import User from './User'
import ProductMetadataPage from "./ProductMetadata";

type PrivateAreaProps = {
  onLogout: () => void;
};

function PrivateArea({ onLogout }: PrivateAreaProps) {

    const token = localStorage.getItem("token");

    useEffect(() => {
          if (!token) {
              
          }
      }, [token]);
  
      if (!token) {
          return <div>Please login</div>;
      }


    return (<div>
      <h1>Private area is working</h1>
      <h3>You are logged in</h3>

        <nav style={{ marginBottom: "20px" }}>
        <Link to="products">Products</Link> |{" "}
        <Link to="users">Users</Link> |{" "}
        <button onClick={onLogout}>Logout</button>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="products" />} />
        <Route path="products" element={<Product />} />
        <Route
            path="/product/:productId/metadata"
            element={<ProductMetadataPage />}
        />
        <Route path="users" element={<User />} />
      </Routes>
    </div>)
}

export default PrivateArea
