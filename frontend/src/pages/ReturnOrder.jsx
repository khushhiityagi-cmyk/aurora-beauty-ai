import React, { useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ReturnOrder = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [reason, setReason] = useState("");
  const [pickupDate, setPickupDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/orders/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          status: "Return Requested",
          reason,
          pickupDate,
        }),
      });

      if (res.ok) {
        navigate("/profile");
      } else {
        alert("Failed to update order status");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="tracking-container">
      <h2>Return Order</h2>

      <p>We're sorry to see you're unsatisfied.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="date"
          value={pickupDate}
          onChange={(e) => setPickupDate(e.target.value)}
          required
        />

        <br />
        <br />

        <textarea
          placeholder="Reason for return"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows="5"
          required
          style={{ width: "100%" }}
        />

        <br />
        <br />

        <button className="keep-btn" type="submit">
          Submit Return Request
        </button>
      </form>
    </div>
  );
};

export default ReturnOrder;