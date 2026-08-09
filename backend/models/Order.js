const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
 items: [
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    qty: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
   
  },
],
  totalAmount: { type: Number, required: true },
  address: {
    fullName: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true }
  },
  paymentId: { type: String },
  status: {
  type: String,
  enum: [
    "Order Placed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
    "Return Requested",
    "Pickup Scheduled",
    "Product Picked UP",
    "Refund Completed",
  
  ],
  default: "Order Placed",
},
returnReason:{
  type:String,
  default:"",
},
pickupDate:{
  type:Date,
},
refundMessage:{
  type:String,
  default:"",
},

   
    refundStatus:{
      type:String,
      enum:["None","Refund Initiated","Refunded"],
      default:"None"
    },


tracking: {
  orderPlaced: {
    status: {
      type: Boolean,
      default: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },

  shipped: {
    status: {
      type: Boolean,
      default: false,
    },
    date: Date,
  },

  outForDelivery: {
    status: {
      type: Boolean,
      default: false,
    },
    date: Date,
  },

  delivered: {
    status: {
      type: Boolean,
      default: false,
    },
    date: Date,
  },
},
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
