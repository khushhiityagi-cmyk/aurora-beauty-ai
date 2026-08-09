import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {useNavigate } from "react-router-dom";
import "../styles/orderDetails.css";

const OrderDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${id}`, {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        const data = await res.json();
        console.log(data);

        if (res.ok) {
          setOrder(data);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrder();
    }
  }, [id, user]);

  if (loading)
    return (
      <h2 style={{ textAlign: "center", marginTop: "100px" }}>
        Loading Order...
      </h2>
    );

  if (!order)
    return (
      <h2 style={{ textAlign: "center", marginTop: "100px" }}>
        Order Not Found
      </h2>
    );

  return (
    <div className="order-details-container">
      <Link
        to="/profile"
        style={{
          color: "#e54878",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        ← Back to Orders
      </Link>

      <h1 style={{ marginTop: "20px", color:"#000" }}>My Order</h1>

      <hr />

      <p >
        <strong>Order ID:</strong> {order._id}
      </p>

      <p>
        <strong>Placed On:</strong>{" "}
        {new Date(order.createdAt).toLocaleDateString()}
      </p>

     
      <hr />

      <h2 >Ordered Products</h2>

      {order.items.map((item, index) => (
  <div 
    key={index}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "20px",
      padding: "20px 0",
      borderBottom: "1px solid #eee",
    }}
  >
    <p>Product ID: {item.productId?.toString()}</p>
    <Link to={`/product/${item.productId}`}>
      <img
        src={item.imageUrl}
        alt={item.name}
        style={{
          width: "100px",
          height: "100px",
          objectFit: "cover",
          borderRadius: "10px",
          cursor: "pointer",
          border: "1px solid #ddd",
        }}
      />
    </Link>

    <div style={{ flex: 1 }}>
      <Link
        to={`/product/${item.productId}`}
        style={{
          textDecoration: "none",
          color: "#000",
        }}
      >
        <h3>{item.name}</h3>
      </Link>

      <p>Quantity: {item.qty}</p>

      <p>Price: ₹{item.price}</p>
    </div>
  </div>
))}
    <hr />
       <h2 >Shipping Address</h2>
       <p>{order.address.fullName}</p>
       <p>{order.address.street}</p>
       <p>
        {order.address.city}, {order.address.postalCode}
      </p>
      <p>{order.address.country}</p>
      <hr />
       <h2 >Payment</h2>
        <p>
        <strong>Payment ID:</strong> {order.paymentId}
      </p>
      <h2>
        Total : ₹{order.totalAmount}
      </h2>
       <hr />

      <h2 >Order Tracking</h2>

      <div
        style={{
          marginTop: "25px",
          lineHeight: "2.2",
          fontSize: "18px",
        }}
      >
        <p>✅ Order Placed</p>
       {[
       "Return Requested",
      "Pickup Scheduled",
      "Product Picked Up",
      "Refund Completed",
      ].includes(order.status) ? (
      <button
          className="track-btn"
          onClick={() => navigate(`/return-tracking/${order._id}`)}
      >
          Track Return
      </button>
) : (
      <button
          className="track-btn"
          onClick={() => navigate(`/tracking/${order._id}`)}
      >
        Track Order
        </button>
)}
       </div>
    </div>
  );
};

export default OrderDetails;