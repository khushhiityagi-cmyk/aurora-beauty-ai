import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

import { Link, useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchMyOrders = async () => {
      try {
        const res = await fetch('/api/orders/myorders', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setOrders(Array.isArray(data) ? data : []);
        } else {
          // Token obsolete or 401: clear and bounce
          if (res.status === 401) {
             logout();
             navigate('/login');
          }
          setOrders([]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const containerStyle = { maxWidth: '1000px', margin: '40px auto', padding: '30px', background: '#18181b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', color: '#fafafa' };
  const badgeStyle = { background: 'rgba(249,115,22,0.1)', color: '#e54878', padding: '6px 12px', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 'bold', display: 'inline-block' };

  if (!user) return null;
  const getStatusText = (status) => {
  switch (status) {
    case "Order Placed":
      return "🛒 Order Placed";

    case "Shipped":
      return "📦 Shipped";

    case "Out for Delivery":
      return "🚚 Out for Delivery";

    case "Delivered":
      return "✅ Delivered";

    case "Return Requested":
      return "↩️ Return Requested";

    case "Pickup Scheduled":
      return "🚛 Pickup Scheduled";

    case "Product Picked Up":
      return "📦 Product Picked Up";

    case "Refund Completed":
      return "💳 Refund Completed";

    default:
      return status;
  }
};

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '30px', marginBottom: '30px' }}>
        <div>
          <h2 style={{ color: '#fff', fontSize: '2.2rem', marginBottom: '10px' }}>My Profile</h2>
          <p style={{ color: '#a1a1aa', fontSize: '1.2rem', marginBottom: '5px' }}><strong>Name:</strong> {user.name}</p>
          <p style={{ color: '#a1a1aa', fontSize: '1.2rem', marginBottom: '15px' }}><strong>Email:</strong> {user.email}</p>
          <span style={badgeStyle}>Account Type: {user.role.toUpperCase()}</span>
        </div>
        <button onClick={handleLogout} className="btn" style={{ background: '#e54878', boxShadow: 'none' }}>Logout</button>
      </div>

      <h3 style={{ color: '#e54878', marginBottom: '20px', fontSize: '1.5rem' }}>Order History</h3>
      {loading ? (
        <p style={{ color: '#a1a1aa' }}>Fetching your orders...</p>
      ) : orders.length === 0 ? (
        <div style={{ background: '#09090b', padding: '30px', borderRadius: '8px', textAlign: 'center', border: '1px solid #27272a' }}>
          <p style={{ color: '#a1a1aa', marginBottom: '15px' }}>You haven't placed any orders yet.</p>
          <Link to="/shop" className="btn">Start Shopping</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {orders.map(order => (
            <div key={order._id} onClick={() => navigate(`/orders/${order._id}`)}style={{ background: '#09090b', padding: '20px', borderRadius: '12px', border: '1px solid #27272a', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px', cursor: "pointer", transition: "0.3s,"}}>
              <div>
                <p style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '5px' }}>Order ID: <span style={{ color: '#fff' }}>{order._id}</span></p>
                <p style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '5px' }}>Placed On: <span style={{ color: '#fff' }}>{new Date(order.createdAt).toLocaleDateString()}</span></p>
                <p style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>Total: <strong style={{ color: '#10b981' }}>₹{order.totalAmount.toFixed(2)}</strong></p>
              </div>
             <div>
  <span
    style={{
      background:
        order.status === "Refund Completed"
          ? "rgba(16,185,129,0.15)"
          : order.status === "Product Picked Up"
          ? "rgba(59,130,246,0.15)"
          : order.status === "Pickup Scheduled"
          ? "rgba(249,115,22,0.15)"
          : order.status === "Return Requested"
          ? "rgba(239,68,68,0.15)"
          : order.status === "Delivered"
          ? "rgba(16,185,129,0.15)"
          : order.status === "Shipped"
          ? "rgba(59,130,246,0.15)"
          : "rgba(245,158,11,0.15)",

      color:
        order.status === "Refund Completed"
          ? "#10b981"
          : order.status === "Product Picked Up"
          ? "#3b82f6"
          : order.status === "Pickup Scheduled"
          ? "#f97316"
          : order.status === "Return Requested"
          ? "#ef4444"
          : order.status === "Delivered"
          ? "#10b981"
          : order.status === "Shipped"
          ? "#3b82f6"
          : "#f59e0b",

      padding: "8px 16px",
      borderRadius: "20px",
      fontWeight: "bold",
    }}
  >
    {getStatusText(order.status)}
  </span>
</div>
             
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;
