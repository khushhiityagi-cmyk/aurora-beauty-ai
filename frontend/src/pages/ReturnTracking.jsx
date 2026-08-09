import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/ReturnTracking.css";
import {useContext} from"react";
import {AuthContext} from"../context/AuthContext";

const ReturnTracking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {user}=useContext(AuthContext);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if(!user) return;
    fetchOrder();

  const interval = setInterval(fetchOrder, 2000); 
        return () => clearInterval(interval);
  }, [user, id]);

  const fetchOrder = async () => {
   if(!user) return;

    const res = await fetch(`/api/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    });

    const data = await res.json();
    setOrder(data);
  };

  if (!order) return <h2>Loading...</h2>;

   return (
  <div className="tracking-container">

    <h2>Return Tracking</h2>

    <div className="timeline">

      {/* Return Requested */}
      <div className="step completed">
        <div className="icon">✅</div>
        <div>
          <h3>Return Request Accepted</h3>
          <p>
            Your return request has been accepted successfully.
          </p>
        </div>
      </div>
      {/* Pickup Scheduled */}
      {["Return Requested", "Pickup Scheduled", "Product Picked Up", "Refund Completed"].includes(order.status) && (
        <div className="step completed">
          <div className="icon">🚚</div>
          <div>
            <h3>Pickup Scheduled</h3>
            <p>
              <strong>Pickup Address</strong>
            </p>
            <p>{order.address.fullName}</p>
            <p>{order.address.street}</p>
            <p>{order.address.city}</p>
            <p>{order.address.country}</p>
            <p>
              Pickup Date :
              {new Date(order.pickupDate).toLocaleDateString()}
            </p>
          </div>
        </div>
      )}
      {/* Product Picked Up */}
      {(order.status === "Product Picked Up" ||
        order.status === "Refund Completed") && (
        <div className="step completed">
          <div className="icon">📦</div>
          <div>
            <h3>Product Picked Up</h3>
            <p>
              Our delivery partner has collected your product.
            </p>
          </div>
        </div>
      )}
      {/* Refund Completed */}
      {order.status === "Refund Completed" && (
        <div className="step completed">
          <div className="icon">💳</div>
          <div>
            <h3>Refund Completed</h3>
            <p>
              Your refund has been processed successfully.
            </p>
            <p>
              The amount will reflect in your original payment method within <strong>5 business days</strong>.
            </p>
            <button
              className="keep-btn"
              onClick={() => navigate("/shop")}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  </div>
);}
export default ReturnTracking;