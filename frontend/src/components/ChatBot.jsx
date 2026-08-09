import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "../styles/chatbot.css";
import {useNavigate} from "react-router-dom";
import {useSelector, useDispatch} from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { removeFromCart, clearCart } from "../redux/cartSlice";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import {removeFromWishlist, clearWishlist,} from "../redux/wishlistSlice";


const ChatBot = () => {
  const navigate = useNavigate();
  
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
  const { user } = useContext(AuthContext);

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
  {
  sender: "bot",
  text: `👋 Hi! I'm Aurora AI 💖, your personal skincare assistant.
        I can help you discover products, recommend skincare routines, answer beauty-related questions, and assist with your shopping experience.
      ℹ️ Demo Notice: This AI chatbot is available for demonstration purposes and may occasionally be unavailable due to API usage limits. Thank you for your understanding!`,
},
  ]);
  const [loading, setLoading] = useState(false);
  const [showHint, setShowHint] = useState(true);
   const messageEndRef = useRef(null);

const hints = [
  "💬 Need skincare advice?",
  "✨ Ask Aurora AI anything!",
  "🌸 Find your perfect skincare routine",
  "🛍️ Get personalized product recommendations",
  "💖 Chat with Aurora AI",
];

const [hintIndex, setHintIndex] = useState(0);
  useEffect(() => {
  if (open) {
    setShowHint(false);
    return;
  }

  // Show first hint after 5 seconds
  const firstHint = setTimeout(() => {
    setShowHint(true);

    setTimeout(() => {
      setShowHint(false);
    }, 5000);
  }, 5000);

  // Rotate hints every 30 seconds
  const interval = setInterval(() => {
    setHintIndex((prev) => (prev + 1) % hints.length);

    setShowHint(true);

    setTimeout(() => {
      setShowHint(false);
    }, 5000);

  }, 10000);

  return () => {
    clearTimeout(firstHint);
    clearInterval(interval);
  };
}, [open, hints.length]);
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleAddToCart = (product) => {
  dispatch(
    addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      qty: 1,
    })
  );

  setMessages((prev) => [
    ...prev,
    {
      sender: "bot",
      text: `✅ ${product.name} has been added to your cart.`,
    },
  ]);
};

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;
    const lowerMessage = userMessage.toLowerCase().trim();
    const normalizedMessage = lowerMessage
  .replace(/\bsrum\b/g, "serum")
  .replace(/\bserm\b/g, "serum")
  .replace(/\bmoisturiser\b/g, "moisturizer")
  .replace(/\bsun screen\b/g, "sunscreen")
  .replace(/\bfacewash\b/g, "face wash");

// Show cart
if (
  lowerMessage.includes("my cart") ||
  lowerMessage.includes("what's in my cart")
) {
  if (cartItems.length === 0) {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
      { sender: "bot", text: "🛒 Your cart is currently empty." },
    ]);
  } else {
    const cartText = cartItems
      .map((item) => `• ${item.name} - ₹${item.price}`)
      .join("\n");

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
      {
        sender: "bot",
        text: `🛒 You have ${cartItems.length} item(s) in your cart:\n\n${cartText}`,
      },
    ]);
  }

  setMessage("");
  return;
}
if (
  lowerMessage.includes("show cart") ||
  lowerMessage.includes("open cart") ||
  lowerMessage.includes("view cart") ||
  lowerMessage.includes("go to cart") ||
  lowerMessage === "cart"
) {
  setMessages((prev) => [
    ...prev,
    { sender: "user", text: userMessage },
    {
      sender: "bot",
      text: "🛒 Opening your cart...",
    },
  ]);

  setMessage("");

  setTimeout(() => {
    navigate("/cart");
  }, 800);

  return;
}



// Track Order
if (
  lowerMessage.includes("track my order") ||
  lowerMessage.includes("track order") ||
  lowerMessage.includes("where is my order") ||
  lowerMessage.includes("my orders")
) {

  if (!user) {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
      {
        sender: "bot",
        text: "🔒 Please log in to view your orders.",
      },
    ]);

    setMessage("");
    return;
  }

  try {
    console.log(user);
    const { data } = await axios.get("/api/orders/myorders", {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    });

    if (data.length === 0) {
      setMessages((prev) => [
        ...prev,
        { sender: "user", text: userMessage },
        {
          sender: "bot",
          text: "📦 You don't have any orders yet. Start shopping to place your first order! 💖",
        },
      ]);

      setMessage("");
      return;
    }

    const latestOrder = data[0];

    let statusMessage = "";

    switch (latestOrder.status) {
      case "Order Placed":
        statusMessage =
          "📦 Your order has been placed successfully.\n\nOpening tracking page...";
        break;

      case "Shipped":
        statusMessage =
          "🚚 Your order has been shipped!\n\nOpening tracking page...";
        break;

      case "Out for Delivery":
        statusMessage =
          "🛵 Great news! Your order is out for delivery.\n\nOpening tracking page...";
        break;

      case "Delivered":
        statusMessage =
          "✅ Your order has been delivered.\n\nThank you for shopping with Aurora Beauty! 💖";
        break;

      default:
        statusMessage = `📦 Current Status: ${latestOrder.status}\n\nOpening tracking page...`;
    }

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
      {
        sender: "bot",
        text: statusMessage,
      },
    ]);

    setTimeout(() => {
      navigate(`/tracking/${latestOrder._id}`);
    }, 1500);

  } catch (err) {
  console.log(err);
  console.log(err.response);

  setMessages((prev) => [
    ...prev,
    { sender: "user", text: userMessage },
    {
      sender: "bot",
      text: "❌ Unable to fetch your orders right now. Please try again later.",
    },
  ]);
}

  setMessage("");
  return;
}

// Remove from cart
if (normalizedMessage.includes("remove")) {
  const product = cartItems.find((item) => {
  const name = item.name.toLowerCase();

  // Direct product name match
  if (normalizedMessage.includes(name)) return true;

  // Match any meaningful word in the product name
  const words = name.split(" ");
  if (
    words.some(
      (word) =>
        word.length > 3 &&
        normalizedMessage.includes(word)
    )
  ) {
    return true;
  }

  // Match common skincare product types
  const categories = [
    "serum",
    "face wash",
    "cleanser",
    "moisturizer",
    "cream",
    "sunscreen",
    "toner",
    "mask",
    "scrub",
    "gel",
    "lotion",
    "oil",
  ];

  return categories.some(
    (category) =>
      normalizedMessage.includes(category) &&
      name.includes(category)
  );
});

  if (product) {
    dispatch(removeFromCart(product.productId));

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
      {
        sender: "bot",
        text: `✅ ${product.name} has been removed from your cart.`,
      },
    ]);
  } else {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
      {
        sender: "bot",
        text: "I couldn't find that product in your cart.",
      },
    ]);
  }

  setMessage("");
  return;
}
// Clear cart
if (
  lowerMessage.includes("clear cart") ||
  lowerMessage.includes("empty cart")
) {
  dispatch(clearCart());

  setMessages((prev) => [
    ...prev,
    { sender: "user", text: userMessage },
    {
      sender: "bot",
      text: "🛒 Your cart has been cleared successfully.",
    },
  ]);

  setMessage("");
  return;
}
// Checkout
if (
  lowerMessage.includes("checkout") ||
  lowerMessage.includes("proceed to checkout")
) {
  setMessages((prev) => [
    ...prev,
    { sender: "user", text: userMessage },
    {
      sender: "bot",
      text: "🛍️ Redirecting you to checkout...",
    },
  ]);

  setMessage("");

  setTimeout(() => {
    navigate("/checkout");
  }, 1200);

  return;
}

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const { data } = await axios.post("/api/ai/chat", {
        message: userMessage,
        history: messages,
      });

      console.log("AI action:", data.action);
      if (data.action === "MOVE_WISHLIST_TO_CART") {

        const item = wishlistItems.find((product) => {
  const name = product.name.toLowerCase();
  const search = data.product.toLowerCase();

  // Exact phrase match
  if (name.includes(search)) return true;

  // Match each word individually
  return search.split(" ").every((word) => name.includes(word));
});

  if (item) {

    dispatch(
      addToCart({
        productId: item._id,
        name: item.name,
        price: item.price,
        imageUrl: item.imageUrl,
        qty: 1,
      })
    );

    dispatch(removeFromWishlist(item._id));

    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: `✅ ${item.name} has been moved from your wishlist to your cart.`,
      },
    ]);

  } else {

    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: "I couldn't find that product in your wishlist.",
      },
    ]);

  }

  setLoading(false);
  return;
}

    if (data.action === "ADD_TO_CART") {

  const item =
    data.products?.find((product) =>
      product.name.toLowerCase().includes(data.product.toLowerCase())
    ) ||

    messages
      .flatMap((m) => m.products || [])
      .find((product) =>
        product.name.toLowerCase().includes(data.product.toLowerCase())
      );

  if (item) {

    dispatch(
      addToCart({
        productId: item._id,
        name: item.name,
        price: item.price,
        imageUrl: item.imageUrl,
        qty: 1,
      })
    );

    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: `🛒 ${item.name} has been added to your cart.`,
      },
    ]);

  } else {

    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: "I couldn't find that product.",
      },
    ]);

  }

  setLoading(false);
  return;
}

// Show Wishlist
if (data.action === "SHOW_WISHLIST") {

  setMessages((prev) => [
    ...prev,
    {
      sender: "bot",
      text: "💖 Opening your wishlist...",
    },
  ]);

  setTimeout(() => {
    navigate("/wishlist");
  }, 1000);

  setLoading(false);
  return;
}
// Show Cart
if (data.action === "SHOW_CART") {
  console.log("SHOW_CART block executed");

  setMessages((prev) => [
    ...prev,
    {
      sender: "bot",
      text: "🛒 Opening your cart...",
    },
  ]);

  setTimeout(() => {
    console.log("Navigating to /cart");
    
    navigate("/cart");
  }, 1000);

  setLoading(false);
  return;
}
if (data.action === "REMOVE_FROM_WISHLIST") {

  const item = wishlistItems.find((product) => {
    const name = product.name.toLowerCase();
    const search = data.product.toLowerCase();

    return search.split(" ").every(word => name.includes(word));
  });

  if (item) {

    dispatch(removeFromWishlist(item._id));

    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: `💖 ${item.name} has been removed from your wishlist.`,
      },
    ]);

  } else {

    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: "I couldn't find that product in your wishlist.",
      },
    ]);

  }

  setLoading(false);
  return;
}
if (data.action === "MOVE_ALL_WISHLIST_TO_CART") {

  if (wishlistItems.length === 0) {

    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: "💖 Your wishlist is empty.",
      },
    ]);

    setLoading(false);
    return;
  }
 console.log("wishlist length:", wishlistItems.length);
 console.log("wishlist items:", wishlistItems);

 const items = JSON.parse(localStorage.getItem("wishlistItems")) || [];
 console.log("Items from localStorage : ", items);
 //firstv add all items to cart
  items.forEach((item, index) => {
    console.log("moving item", index, item);
    dispatch(addToCart({
      productId: item._id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
      qty: 1,
    }));
  });
    //Then clear the wishlist
    dispatch(clearWishlist());


  setMessages((prev) => [
    ...prev,
    {
      sender: "bot",
      text: "✅ All wishlist items have been moved to your cart.",
    },
  ]);

  setLoading(false);
  return;
}
if (data.action === "CLEAR_WISHLIST") {

 
    dispatch(clearWishlist());
 

  setMessages((prev) => [
    ...prev,
    {
      sender: "bot",
      text: "🗑️ Your wishlist has been cleared.",
    },
  ]);

  setLoading(false);
  return;
}


         if (data.compare) {
  const p1 = data.products[0];
  const p2 = data.products[1];

  setMessages((prev) => [
    ...prev,
    {
      sender: "bot",
      text:
`🆚 Product Comparison

✨ ${p1.name}

💰 ₹${p1.price}
⭐ ${p1.ratings}
📝 ${p1.description}

────────────────────

✨ ${p2.name}

💰 ₹${p2.price}
⭐ ${p2.ratings}
📝 ${p2.description}`,
    },
  ]);

  setLoading(false);
  return;
}
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: data.reply,
          products: data.products || [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Aurora AI is temporarily unavailable due to high demand or API usage limits. Please try again in a few moments.",
        },
      ]);
    }

    setLoading(false);
  };
 
  return (
   
    <>
      {showHint && !open && (
  <div className="chat-hint">
    {hints[hintIndex]}
  </div>
)}
      <button
        className="chat-toggle"
        onClick={() => setOpen(!open)}
      >
        💖
      </button>

      {open && (
        <div className="chat-container">

          <div className="chat-header">
            Aurora AI
          </div>

          <div className="chat-body">
           {messages.map((msg, index) => (
  <div key={index} className="message-block">

    <div className={msg.sender === "user" ? "user-msg" : "bot-msg"}>
      {msg.text}
    </div>

    {msg.products && msg.products.length > 0 && (
      <div className="chat-product-list">
        {msg.products.map((product) => (
          <div key={product._id} className="chat-product-card">

            <img
              src={product.imageUrl}
              alt={product.name}
              className="chat-product-image"
            />

            <h4>{product.name}</h4>

            <p className="chat-price">
              ₹{product.price}
            </p>

            <p className="chat-rating">
              ⭐ {product.ratings} ({product.numReviews} Reviews)
            </p>

           <div className="chat-product-actions">
  <button
    className="add-cart-btn"
    onClick={() => handleAddToCart(product)}
  >
    🛒 Add to Cart
  </button>

  <button
    className="shop-now-btn"
    onClick={() => navigate(`/product/${product._id}`)}
  >
    👁️ View Product
  </button>
</div>

          </div>
        ))}
      </div>
    )}

  </div>
))}

            {loading && (
              <div className="bot-msg">
                Typing...
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          <div className="chat-footer">
            <input
              type="text"
              placeholder="Ask Aurora AI..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && sendMessage()
              }
            />

            <button onClick={sendMessage}>
              Send
            </button>
          </div>

        </div>
      )}
    </>
  );
};

export default ChatBot;