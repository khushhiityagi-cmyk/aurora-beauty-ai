
const Product = require("../models/Product");

const { generateAIResponse } = require("../services/geminiService");
const escapeRegex = (text) => {
  return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}

const chatWithAI = async (req, res) => {
  try {
    const { message, history } = req.body;
     if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required.",
      });
    }
  
   
       

    const lowerMessage = message.toLowerCase().trim();
    console.log("user message: ", lowerMessage);
    // Compare Products
if (
  lowerMessage.includes("compare") ||
  lowerMessage.includes("difference between") ||
  lowerMessage.includes("vs")
) {
  const products = await Product.find();

  const matchedProducts = products.filter((product) =>
    lowerMessage.includes(product.name.toLowerCase())
  );

  if (matchedProducts.length >= 2) {
    return res.json({
      success: true,
      compare: true,
      products: matchedProducts.slice(0, 2),
    });
  }
}

// Greetings
if (["hi", "hello", "hey", "hii"].includes(lowerMessage)) {
  return res.json({
    success: true,
    reply: "👋 Hello! I'm Aurora AI 💖. How can I help you today? I can recommend skincare products, build routines, and answer beauty-related questions.",
    products: [],
  });
}

// Thank you
if (
  ["thanks", "thank you", "thx", "ty"].includes(lowerMessage)
) {
  return res.json({
    success: true,
    reply: "😊 You're very welcome! It was my pleasure helping you. Have a glowing day! ✨💖",
    products: [],
  });
}

// Goodbye
if (
  ["bye", "goodbye", "see you", "tc"].includes(lowerMessage)
) {
  return res.json({
    success: true,
    reply: "👋 Goodbye! Take care of your skin and have a wonderful day. I'm always here whenever you need me! 💕",
    products: [],
  });
}
    if(
      lowerMessage.includes("move all wishlist") ||
      lowerMessage.includes("Move all wish list") ||
      lowerMessage.includes("move all wishlist items") ||
      lowerMessage.includes("move all items from wishlist") ||
      lowerMessage.includes("move wishlist to cart ")
      
    ){ 
      return res.json({
        sucess: true,
        action: "MOVE_ALL_WISHLIST_TO_CART",
      });
    }
    if (
  lowerMessage.includes("show cart") ||
  lowerMessage.includes("open cart") ||
  lowerMessage.includes("view cart") ||
  lowerMessage.includes("go to cart") ||
  lowerMessage === "cart"
) {
  console.log("Returning SHOW_CART");

  return res.json({
    success: true,
    action: "SHOW_CART",
  });
}

   
    // Get AI response and filters
    const aiResult = await generateAIResponse(message, history);

    const { reply, intent, entities, filters, productNames, } = aiResult;
    if (intent === "ADD_TO_CART") {

  const matchedProduct = await Product.findOne({
    name: {
      $regex: entities.product,
      $options: "i",
    },
  });

  return res.json({
    success: true,
    action: "ADD_TO_CART",
    product: entities.product,
    products: matchedProduct ? [matchedProduct] : [],
  });

}
    switch (intent) {
  case "MOVE_WISHLIST_TO_CART":
    return res.json({
      success: true,
      action: "MOVE_WISHLIST_TO_CART",
      product: entities.product,
    });

  case "SHOW_CART":
    return res.json({
      success: true,
      action: "SHOW_CART",
    });

  case "SHOW_WISHLIST":
    return res.json({
      success: true,
      action: "SHOW_WISHLIST",
    });
    case "REMOVE_FROM_WISHLIST":
  return res.json({
    success: true,
    action: "REMOVE_FROM_WISHLIST",
    product: entities.product,
  });
  case "MOVE_ALL_WISHLIST_TO_CART":
  return res.json({
    success: true,
    action: "MOVE_ALL_WISHLIST_TO_CART",
  });
  case "CLEAR_WISHLIST":
  return res.json({
    success: true,
    action: "CLEAR_WISHLIST",
  });

  default:
    break;
}

    // Build MongoDB query
    let query = {};

    if (filters.category) {
      query.category = {
        $regex: filters.category,
        $options: "i",
      };
    }

    if (filters.maxPrice) {
      query.price = {
        $lte: filters.maxPrice,
      };
    }

    if (filters.keywords && filters.keywords.length > 0) {
      query.$or = filters.keywords.map((keyword) => ({
        description: {
          $regex: keyword,
          $options: "i",
        },
      }));
    }

    

let products = [];
     if (productNames && productNames.length > 0) {
      products = await Product.find({
        name: { $in: productNames.map((name) => new RegExp(escapeRegex(name), "i")) }
      });
    }
else if (lowerMessage.includes("serum")) {
  products = await Product.find({
    name: { $regex: "serum", $options: "i" },
  }).sort({ ratings: -1 });
}

else if (lowerMessage.includes("moisturizer")) {
  products = await Product.find({
    name: { $regex: "moisturizer", $options: "i" },
  }).sort({ ratings: -1 });
}

else if (lowerMessage.includes("face wash")) {
  products = await Product.find({
    name: { $regex: "face wash", $options: "i" },
  }).sort({ ratings: -1 });
}

else if (lowerMessage.includes("cleanser")) {
  products = await Product.find({
    name: { $regex: "cleanser", $options: "i" },
  }).sort({ ratings: -1 });
}

else if (lowerMessage.includes("sunscreen")) {
  products = await Product.find({
    name: { $regex: "sunscreen", $options: "i" },
  }).sort({ ratings: -1 });
}
else if (
  lowerMessage.includes("routine") ||
  lowerMessage.includes("full skincare") ||
  lowerMessage.includes("skin care routine")
) {
  const faceWash = await Product.findOne({
    category: { $regex: "face wash", $options: "i" },
  }).sort({ ratings: -1 });

  const serum = await Product.findOne({
    category: { $regex: "serum", $options: "i" },
  }).sort({ ratings: -1 });

  const moisturizer = await Product.findOne({
    category: { $regex: "moisturizer", $options: "i" },
  }).sort({ ratings: -1 });

  const sunscreen = await Product.findOne({
    category: { $regex: "sunscreen", $options: "i" },
  }).sort({ ratings: -1 });

  products = [faceWash, serum, moisturizer, sunscreen].filter(Boolean);
} else {
  products = await Product.find(query)
    .sort({ ratings: -1 })
    .limit(4);
}

    res.status(200).json({
      success: true,
      reply,
      products,
    });
  } catch (error) {
  console.error("AI Controller Error:", error);

  // If Gemini returns 503 (high demand / temporarily unavailable)
  if (error.status === 503 || error.code === 503) {
    return res.status(503).json({
      success: false,
      message:
        "Aurora AI is temporarily unavailable due to high demand or API usage limits. Please try again in a few moments.",
    });
  }

  // If Gemini returns 429 (quota exceeded)
  if (error.status === 429 || error.code === 429) {
    return res.status(429).json({
      success: false,
      message:
        "Aurora AI is currently unavailable because the API usage limit has been reached. This chatbot is provided for demonstration purposes. Please try again later.",
    });
  }

  // Other errors
  return res.status(500).json({
    success: false,
    message: "Something went wrong. Please try again later.",
  });
}
};

module.exports = { chatWithAI };