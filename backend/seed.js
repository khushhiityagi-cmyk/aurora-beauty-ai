const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@Aurora Beauty.com',
      password: hashedPassword,
      role: 'admin'
    });
   const products = [
  {
    name: "Plum Green Tea Pore Cleansing Face Wash",
    description: "A gentle face wash with green tea extracts that cleanses pores, removes excess oil and keeps skin fresh.",
    price: 345,
    category: "Skincare",
    stock: 40,
    imageUrl: "/images/plumfacewah.avif",
    ratings: 4.6,
    numReviews: 38
  },
   {
    name: "Deconstruct Brightening Face Wash",
    description: "A gentle cleanser that removes impurities and helps maintain healthy-looking skin.",
    price: 299,
    category: "Skincare",
    stock: 45,
    imageUrl:"/images/deconstructfacewash.jpg",
    ratings: 4.7,
    numReviews: 35
  },
   {
    name: "Dot & Key Barrier Repair Moisturizer (Hyaluronic + Ceramides)",
    description: "A nourishing moisturizer that helps repair the skin barrier and provides deep hydration.",
    price: 599,
    category: "Skincare",
    stock: 25,
    imageUrl:  "/images/dotandkeymoisturizer.webp",
    ratings: 4.4,
    numReviews: 50
  },
  
  {
    name: "Plum Green Tea Oil-Free Moisturizer",
    description: "A lightweight moisturizer that hydrates skin without making it oily or greasy.",
    price: 575,
    category: "Skincare",
    stock: 35,
    imageUrl: "/images/plummoisturiser.webp",
    ratings: 4.7,
    numReviews: 29
  },
   {
    name: "2% Alpha Arbutin Depigmentation Serum",
    description: "A brightening serum designed to target pigmentation, dark spots and uneven skin tone.",
    price: 699,
    category: "Skincare",
    stock: 35,
    imageUrl: "/images/2-alpha-arbutin-depigmentation-serum-9815715.webp",
    ratings: 4.4,
    numReviews: 40
  },
 
  {
    name: "Dot & Key Vitamin C + E Sunscreen SPF 50+ PA++++",
    description: "Lightweight sunscreen with Vitamin C and Vitamin E that protects skin from UV rays and gives a bright finish.",
    price: 595,
    category: "Skincare",
    stock: 30,
    imageUrl: "/images/dotandkeysunscreen.webp",
    ratings: 4.9,
    numReviews: 45
  },
   {
    name: "Dove Exfoliating Body Polish Macadamia & Rice Milk",
    description: "A gentle body scrub that exfoliates dead skin cells and leaves skin smooth and glowing.",
    price: 499,
    category: "Body Care",
    stock: 25,
    imageUrl:  "/images/dovebodyscrub.webp",
    ratings: 4.8,
    numReviews: 40
  },
   {
    name: "Plum 15% Vitamin C Face Serum",
    description: "A brightening serum powered by vitamin C that helps improve dull skin and gives a natural glow.",
    price: 790,
    category: "Skincare",
    stock: 30,
    imageUrl: "https://plumgoodness.com/cdn/shop/files/Vitamin_C_Serum.jpg",
    ratings: 4.5,
    numReviews: 52
  },
   {
    name: "Hyphen 10% Vitamin C Serum with 1% Vitamin E + Ferulic Acid",
    description: "A brightening serum that helps reduce dullness, improve glow and protect skin from UV damage.",
    price: 575,
    category: "Skincare",
    stock: 30,
    imageUrl: "/images/hyphenserum.avif",
    ratings: 4.6,
    numReviews: 45
  },
   {
    name: "mCaffeine Naked & Raw Coffee Face Scrub",
    description: "A coffee-based face scrub that gently exfoliates dead skin cells and helps reveal smoother, brighter skin.",
    price: 449,
    category: "Skincare",
    stock: 35,
    imageUrl:"/images/mcaffinefacescrub.webp",
    ratings: 4.9,
    numReviews: 42
  },
  {
    name: "Dot & Key Vitamin C + E Super Bright Gel Moisturizer",
    description: "A lightweight gel moisturizer that hydrates skin and helps improve dullness for a natural glow.",
    price: 495,
    category: "Skincare",
    stock: 35,
    imageUrl:  "/images/dotandcream.webp",
    ratings: 4.7,
    numReviews: 40
  },
 
 
 
  {
    name: "Panthenol Hydrating Gel Sunscreen SPF 60 PA++++",
    description: "A lightweight sunscreen with modern UV filters that protects skin while supporting hydration.",
    price: 599,
    category: "Skincare",
    stock: 40,
    imageUrl:  "/images/phdsunscreen.jpg",
    ratings: 4.8,
    numReviews: 50
  },
  
 
  
  {
    name: "Hyphen Barrier Repair Moisturizer with 2% Ceramide-Peptide Complex",
    description: "An oil-free gel moisturizer that helps repair the skin barrier and keeps skin hydrated.",
    price: 449,
    category: "Skincare",
    stock: 35,
    imageUrl: "/images/hyphencream.webp",
    ratings: 4.5,
    numReviews: 38
  }, {
    name: "mCaffeine Coffee Body Wash",
    description: "A refreshing coffee body wash that cleanses skin and leaves it feeling fresh and energized.",
    price: 399,
    category: "Body Care",
    stock: 40,
    imageUrl: "/images/mcaffinebodywash.webp",
    ratings: 4.5,
    numReviews: 38
  },
 
  
  {
    name: "Dove Deeply Nourishing Body Wash",
    description: "A gentle body wash with NutriumMoisture technology that cleanses skin and leaves it soft and nourished.",
    price: 399,
    category: "Body Care",
    stock: 40,
    imageUrl: "/images/dovebodywash.webp",
    ratings: 4.8,
    numReviews: 45
  },
   {
    name: "10% Niacinamide Spot Correcting Serum",
    description: "A dermatologist-backed serum that helps reduce post-acne marks, blemishes and uneven skin tone.",
    price: 649,
    category: "Skincare",
    stock: 30,
    imageUrl: "/images/phdniacinamideserum.avif",
    ratings: 4.7,
    numReviews: 45
  }, {
    name: "Deconstruct Gel Sunscreen SPF 55 PA+++",
    description: "A lightweight sunscreen that provides UV protection with a non-greasy finish.",
    price: 399,
    category: "Skincare",
    stock: 40,
    imageUrl:  "/images/decontructsunscreen.jpg",
    ratings: 4.6,
    numReviews: 32
  },
 
  
  {
    name: "Dove Daily Shine Shampoo",
    description: "A nourishing shampoo that helps strengthen hair and gives smooth, shiny and healthy-looking hair.",
    price: 285,
    category: "Hair Care",
    stock: 35,
    imageUrl: "/images/dovveshampoo.jpg",
    ratings: 4.7,
    numReviews: 38
  },
 
 
  
  {
    name: "mCaffeine Naked & Raw Coffee Face Scrub",
    description: "A coffee-based face scrub that gently exfoliates dead skin cells and helps reveal smoother, brighter skin.",
    price: 449,
    category: "Skincare",
    stock: 35,
    imageUrl:"/images/mcaffinefacescrub.webp",
    ratings: 4.8,
    numReviews: 42
  },
 
  {
    name: "mCaffeine Coffee Body Scrub",
    description: "A coffee-infused body scrub that exfoliates dead skin and helps make skin soft and smooth.",
    price: 499,
    category: "Body Care",
    stock: 30,
    imageUrl:  "/images/mcaffinebodyscrub.webp",
    ratings: 4.5,
    numReviews: 35
  },
  {
    name: "mCaffeine Coffee Body Lotion",
    description: "A nourishing body lotion that hydrates skin and keeps it soft with a coffee fragrance.",
    price: 425,
    category: "Body Care",
    stock: 35,
    imageUrl:"/images/mcaffinebodylotion.webp",
    ratings: 4.6,
    numReviews: 30
  },

  {
    name: "Deconstruct 10% Niacinamide Face Serum",
    description: "A lightweight serum that helps control excess oil, reduce blemishes and improve uneven skin tone.",
    price: 349,
    category: "Skincare",
    stock: 35,
    imageUrl:  "/images/deconstuctserum.jpg",
    ratings: 4.7,
    numReviews: 40
  },
 
 






];
    await Product.insertMany(products);
    
    console.log('✅ Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();
