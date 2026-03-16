import { db } from "@workspace/db";
import { productsTable, reviewsTable } from "@workspace/db/schema";

const products = [
  {
    name: "Classic White Oxford Shirt",
    description: "A timeless Oxford cotton shirt, perfect for both casual and formal occasions. Features a button-down collar and a relaxed fit.",
    price: "89.00",
    category: "Tops",
    gender: "men",
    imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["White", "Light Blue", "Pink"],
    tags: ["casual", "formal", "classic", "office"],
    inStock: true,
  },
  {
    name: "Slim Fit Dark Jeans",
    description: "Premium slim fit jeans in a rich dark wash. Crafted from stretch denim for maximum comfort and style.",
    price: "129.00",
    category: "Bottoms",
    gender: "men",
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
      "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600&q=80",
    ],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Dark Blue", "Black", "Grey"],
    tags: ["casual", "denim", "everyday", "versatile"],
    inStock: true,
  },
  {
    name: "Floral Wrap Dress",
    description: "An elegant wrap dress with a beautiful floral print. The adjustable tie waist creates a flattering silhouette for any body type.",
    price: "149.00",
    category: "Dresses",
    gender: "women",
    imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Rose Floral", "Blue Floral", "Green Floral"],
    tags: ["feminine", "floral", "romantic", "summer", "date-night"],
    inStock: true,
  },
  {
    name: "Cashmere Turtleneck Sweater",
    description: "Luxuriously soft cashmere turtleneck sweater. The perfect layering piece for colder months.",
    price: "249.00",
    category: "Knitwear",
    gender: "women",
    imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
      "https://images.unsplash.com/photo-1614947171143-58c75e1ebe8f?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Camel", "Cream", "Black", "Burgundy"],
    tags: ["luxury", "winter", "classic", "cozy", "elegant"],
    inStock: true,
  },
  {
    name: "Tailored Wool Blazer",
    description: "A perfectly tailored wool blazer that transitions seamlessly from office to evening. Single-breasted with a modern slim cut.",
    price: "349.00",
    category: "Outerwear",
    gender: "men",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    colors: ["Charcoal", "Navy", "Black"],
    tags: ["formal", "office", "business", "tailored", "smart"],
    inStock: true,
  },
  {
    name: "High-Waist Linen Trousers",
    description: "Breathable high-waist linen trousers with a wide leg silhouette. Perfect for summer styling.",
    price: "119.00",
    category: "Bottoms",
    gender: "women",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-7de9f5cee7be?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1594938298603-7de9f5cee7be?w=600&q=80",
      "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Beige", "White", "Sage Green", "Black"],
    tags: ["summer", "linen", "casual", "elegant", "minimalist"],
    inStock: true,
  },
  {
    name: "Leather Chelsea Boots",
    description: "Classic Chelsea boots in premium full-grain leather. Elastic side panels for easy on/off, with a stacked heel.",
    price: "289.00",
    category: "Footwear",
    gender: "unisex",
    imageUrl: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    ],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    colors: ["Black", "Tan", "Dark Brown"],
    tags: ["classic", "leather", "versatile", "smart-casual", "autumn"],
    inStock: true,
  },
  {
    name: "Silk Slip Dress",
    description: "Effortlessly elegant silk slip dress with adjustable spaghetti straps. Can be styled up or down for various occasions.",
    price: "199.00",
    category: "Dresses",
    gender: "women",
    imageUrl: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80",
      "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Champagne", "Black", "Dusty Rose", "Navy"],
    tags: ["elegant", "silk", "evening", "date-night", "luxurious"],
    inStock: true,
  },
  {
    name: "Oversized Graphic Tee",
    description: "Relaxed-fit organic cotton tee with a bold artistic graphic print. A streetwear staple.",
    price: "59.00",
    category: "Tops",
    gender: "unisex",
    imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Grey", "Washed Blue"],
    tags: ["streetwear", "casual", "graphic", "urban", "cool"],
    inStock: true,
  },
  {
    name: "Tailored Midi Skirt",
    description: "A structured midi skirt with a front slit. Made from a premium fabric blend with a flattering A-line cut.",
    price: "139.00",
    category: "Bottoms",
    gender: "women",
    imageUrl: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80",
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Camel", "Cream", "Forest Green"],
    tags: ["office", "elegant", "versatile", "formal", "minimalist"],
    inStock: true,
  },
  {
    name: "Merino Wool Crew Neck",
    description: "Lightweight merino wool crew neck sweater. Fine knit, moisture-wicking, and naturally odor-resistant.",
    price: "179.00",
    category: "Knitwear",
    gender: "men",
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Navy", "Grey", "Forest Green", "Burgundy", "Camel"],
    tags: ["classic", "merino", "smart-casual", "versatile", "layering"],
    inStock: true,
  },
  {
    name: "Trench Coat",
    description: "An iconic double-breasted trench coat in water-resistant cotton. Belted waist and storm flap for added protection.",
    price: "449.00",
    category: "Outerwear",
    gender: "unisex",
    imageUrl: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Camel", "Black", "Navy"],
    tags: ["classic", "outerwear", "iconic", "timeless", "autumn", "rain"],
    inStock: true,
  },
  {
    name: "Pleated Chino Trousers",
    description: "Modern pleated chinos with a relaxed taper. Made from a soft cotton twill with a comfortable mid-rise.",
    price: "109.00",
    category: "Bottoms",
    gender: "men",
    imageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
      "https://images.unsplash.com/photo-1542219550-37153d387c27?w=600&q=80",
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: ["Khaki", "Olive", "Navy", "Stone"],
    tags: ["smart-casual", "versatile", "office", "weekend", "classic"],
    inStock: true,
  },
  {
    name: "Cropped Denim Jacket",
    description: "A modern cropped denim jacket with a relaxed fit. Features classic details like chest pockets and a button-down front.",
    price: "159.00",
    category: "Outerwear",
    gender: "women",
    imageUrl: "https://images.unsplash.com/photo-1548624313-0396a7584d8d?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1548624313-0396a7584d8d?w=600&q=80",
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Light Blue", "White", "Dark Indigo"],
    tags: ["casual", "denim", "layering", "streetwear", "cool"],
    inStock: true,
  },
  {
    name: "Suede Loafers",
    description: "Elegant penny loafers in soft suede leather. A versatile footwear essential that works with both casual and smart outfits.",
    price: "219.00",
    category: "Footwear",
    gender: "men",
    imageUrl: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: ["Tan", "Navy", "Bordeaux"],
    tags: ["smart-casual", "office", "elegant", "suede", "loafers"],
    inStock: true,
  },
  {
    name: "Ribbed Knit Co-ord Set",
    description: "A matching ribbed knit top and midi skirt set. Form-fitting yet comfortable, perfect for a polished casual look.",
    price: "189.00",
    category: "Knitwear",
    gender: "women",
    imageUrl: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Cream", "Mocha", "Black", "Blush"],
    tags: ["coordinated", "knit", "casual-chic", "matching", "elegant"],
    inStock: true,
  },
];

async function seed() {
  console.log("Seeding products...");
  
  await db.delete(reviewsTable);
  await db.delete(productsTable);
  
  const insertedProducts = await db.insert(productsTable).values(products).returning();
  console.log(`Inserted ${insertedProducts.length} products`);

  const reviews = [
    {
      productId: insertedProducts[0].id,
      sessionId: "seed-session-1",
      reviewerName: "James M.",
      rating: 5,
      comment: "Excellent quality Oxford shirt. The fit is perfect and the fabric feels premium. I've washed it multiple times and it still looks brand new.",
    },
    {
      productId: insertedProducts[0].id,
      sessionId: "seed-session-2",
      reviewerName: "David K.",
      rating: 4,
      comment: "Great shirt, very versatile. Goes well with both jeans and dress trousers. The collar stays down nicely.",
    },
    {
      productId: insertedProducts[2].id,
      sessionId: "seed-session-3",
      reviewerName: "Sophie L.",
      rating: 5,
      comment: "Absolutely love this wrap dress! The floral pattern is even more beautiful in person. True to size and so flattering.",
    },
    {
      productId: insertedProducts[2].id,
      sessionId: "seed-session-4",
      reviewerName: "Emma R.",
      rating: 4,
      comment: "Gorgeous dress, perfect for summer events. The fabric is lightweight and comfortable. Would definitely recommend.",
    },
    {
      productId: insertedProducts[3].id,
      sessionId: "seed-session-5",
      reviewerName: "Claire B.",
      rating: 5,
      comment: "This cashmere sweater is incredibly soft. Worth every penny. The color selection is beautiful.",
    },
    {
      productId: insertedProducts[6].id,
      sessionId: "seed-session-6",
      reviewerName: "Michael T.",
      rating: 5,
      comment: "Best Chelsea boots I've ever owned. The leather quality is outstanding and they only get better with age.",
    },
    {
      productId: insertedProducts[11].id,
      sessionId: "seed-session-7",
      reviewerName: "Anna S.",
      rating: 4,
      comment: "Classic trench coat that never goes out of style. The quality is great and it fits perfectly.",
    },
  ];

  await db.insert(reviewsTable).values(reviews);
  console.log(`Inserted ${reviews.length} reviews`);
  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
