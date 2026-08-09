import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/OrderTracking.css";
import { useNavigate } from "react-router-dom";
import {useContext } from "react";
import {AuthContext} from"../context/AuthContext";

const OrderTracking = () => {
  const { id } = useParams();
  const navigate =useNavigate();
  const {user}= useContext(AuthContext);
  const [order, setOrder] = useState(null);

 useEffect(() => {
  const fetchOrder = async () => {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      const data = await res.json();

      setOrder(data);

      if (
        [
          "Return Requested",
          "Pickup Scheduled",
          "Product Picked Up",
          "Refund Completed",
        ].includes(data.status)
      ) {
        navigate(`/return-tracking/${id}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (user) {
    fetchOrder();

    const interval = setInterval(fetchOrder, 3000);

    return () => clearInterval(interval);
  }
}, [id, user, navigate]);
    if(!order) return <h2>Loading...</h2>;

    const orderDate = new Date(order.createdAt);

    const shippedDate = new Date(orderDate);
    shippedDate.setDate(shippedDate.getDate() + 1);

    const deliveredDate = new Date(orderDate);
    deliveredDate.setDate(deliveredDate.getDate() + 3);


     return (
  <div className="tracking-container">
    <h2>Order Tracking</h2>
    <p>Order ID: {order._id}</p>

    <div className="timeline">

      {/* Order Placed */}
      <div className="step completed">
        <h3>✅ Order Placed</h3>
        <p>{new Date(order.createdAt).toLocaleDateString()}</p>
      </div>

      <div className="line"></div>

      {/* Shipped */}
      <div
        className={`step ${
          ["Shipped", "Out for Delivery", "Delivered","Return Requested", "Pickup Scheduled", "Product Picked Up", "Refund Completed",].includes(order.status)
            ? "completed"
            : ""
        }`}
      >
       <h3>📦 Shipped</h3>

          {["Shipped", "Out for Delivery", "Delivered", "Return Requested", "Pickup Scheduled", "Product Picked Up", "Refund Completed"].includes(order.status) && (
        <p>{shippedDate.toLocaleDateString()}</p>
          )}

        <p>
          {["Shipped", "Out for Delivery", "Delivered", "Return Requested", "Pickup Scheduled", "Product Picked Up", "Refund Completed"].includes(order.status)
              ? "Your order has been shipped."
              : "Waiting..."}
        </p>
      </div>

      <div className="line"></div>

      {/* Delivered */}
      <div
        className={`step ${
         ["Delivered","Return Requested", "Pickup Scheduled", "Product Picked Up", "Refund Completed",].includes(order.status) ? "completed" : ""
        }`}
      >
       <h3>🚚 Delivered</h3>

          {["Delivered", "Return Requested", "Pickup Scheduled", "Product Picked Up", "Refund Completed"].includes(order.status) && (
        <p>{deliveredDate.toLocaleDateString()}</p>
          )}

        <p>
          {order.status === "Delivered"
            ? "Your order has been delivered."
            : "Waiting..."}
        </p>
      </div>

      {order.status === "Delivered" && (
        <div className="action-buttons">
          <button
            className="keep-btn"
            onClick={() => navigate(`/orders/${id}`)}
          >
            Keep Order
          </button>

          <button
            className="return-btn"
            onClick={() => navigate(`/return/${id}`)}
          >
            Return Order
          </button>
        </div>
      )}
    </div>
  </div>
);
};

export default OrderTracking;