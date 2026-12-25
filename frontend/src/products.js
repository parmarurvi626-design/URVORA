const products = [
  {
    name: "Eye Cream",
    image: "/images/page-35.jpeg",
    images: ["/images/page-35.jpeg"],
    price: 299,
    category: "Skincare",
    description: "A gentle eye cream that helps hydrate the delicate under-eye area and keeps the skin feeling soft and refreshed.",

    benefits: [
      "Helps moisturize the under-eye area",
      "Keeps skin soft and smooth",
      "Helps reduce the appearance of dryness",
      "Lightweight and easy to apply"
    ],

    ingredients: "Aqua, Glycerin, Niacinamide, Hyaluronic Acid and Vitamin E.",

    usage: "Take a small amount of cream and gently tap it around the under-eye area using your ring finger. Use morning and evening.",
    rating: 4.5,
    reviewCount: 2,
    reviews: [
      {
        name: "Priya",
        rating: 5,
        comment: "Very nice product. My skin feels soft."
      },
      {
        name: "Ananya",
        rating: 4,
        comment: "Good product and nice texture."
      }
    ],
  },
  {
    name: "Daily Sunscreen",
    image: "/images/page-12.png",
    images: ["/images/page-12.png"],
    price: 399,
    category: "Skincare",

    description: "A daily sunscreen designed to be a part of your everyday skincare routine.",

    benefits: [
      "Suitable for daily skincare routines",
      "Easy to apply",
      "Convenient everyday sun-care essential"
    ],

    rating: 4.5,
    reviewCount: 2,

    reviews: [
      {
        name: "Riya",
        rating: 5,
        comment: "Lightweight and easy to apply."
      },
      {
        name: "Meera",
        rating: 4,
        comment: "A nice addition to my daily skincare routine."
      }
    ]
  },
  {
    name: "Toothpaste",
    image: "/images/page-22.png",
    images: ["/images/page-22.png"],
    price: 199,
    category: "Wellness",

    description: "A daily oral-care essential designed to support your everyday dental hygiene routine.",

    benefits: [
      "Supports daily oral hygiene",
      "Easy to include in your daily routine",
      "Convenient everyday oral-care product"
    ],

    rating: 4.4,
    reviewCount: 2,

    reviews: [
      {
        name: "Aarav",
        rating: 5,
        comment: "Good everyday toothpaste."
      },
      {
        name: "Ishita",
        rating: 4,
        comment: "Nice product for daily oral care."
      }
    ]
  },
  {
    name: "Gentle Face Cleanser",
    image: "/images/page-31.jpeg",
    images: ["/images/page-31.jpeg"],
    price: 349,
    category: "Skincare",

    description: "A gentle facial cleanser designed for everyday face-cleansing routines.",

    benefits: [
      "Helps remove everyday dirt and impurities",
      "Suitable for daily cleansing routines",
      "Leaves skin feeling fresh and clean"
    ],

    rating: 4.6,
    reviewCount: 2,

    reviews: [
      {
        name: "Sneha",
        rating: 5,
        comment: "Leaves my face feeling clean and fresh."
      },
      {
        name: "Kavya",
        rating: 4,
        comment: "Nice cleanser for everyday use."
      }
    ]
  },
  {
    name: "Roll-ON Deodorant",
    image: "/images/page-23.png",
    images: ["/images/page-23.png"],
    price: 249,
    category: "Body Care",

    description: "A convenient roll-on deodorant designed for everyday personal care and freshness.",

    benefits: [
      "Easy roll-on application",
      "Convenient for everyday use",
      "Compact and travel-friendly"
    ],

    rating: 4.5,
    reviewCount: 2,

    reviews: [
      {
        name: "Pooja",
        rating: 5,
        comment: "Easy to apply and convenient to carry."
      },
      {
        name: "Diya",
        rating: 4,
        comment: "A nice addition to my daily personal-care routine."
      }
    ]
  },
  {
    name: "Boxed Set of Glossy Slate-Blue Almond Press-on Nials",
    image: "/images/page-85.jpeg",
    images: ["/images/page-85.jpeg"],
    price: 399,
    category: "Body Care",

    description: "A stylish set of glossy slate-blue almond-shaped press-on nails for an elegant manicure look.",

    benefits: [
      "Elegant almond-shaped nail design",
      "Glossy slate-blue finish",
      "Convenient alternative to salon manicures"
    ],

    rating: 4.7,
    reviewCount: 2,

    reviews: [
      {
        name: "Aisha",
        rating: 5,
        comment: "Loved the beautiful blue shade and glossy finish."
      },
      {
        name: "Nisha",
        rating: 4,
        comment: "Pretty nails with an elegant shape."
      }
    ]
  },
  {
    name: "Deluxe Facial Spa & Skincare Gift Basket",
    image: "/images/page-51.png",
    images: ["/images/page-51.png"],
    price: 1199,
    category: "Skincare",

    description: "A thoughtfully presented facial spa and skincare gift basket, ideal for gifting and self-care moments.",

    benefits: [
      "Beautiful gift presentation",
      "Suitable for self-care gifting",
      "A convenient skincare-themed gift option"
    ],

    rating: 4.8,
    reviewCount: 2,

    reviews: [
      {
        name: "Tanya",
        rating: 5,
        comment: "Beautiful gift basket with a lovely presentation."
      },
      {
        name: "Simran",
        rating: 5,
        comment: "A lovely choice for a self-care gift."
      }
    ]
  },
    {
    name: "Cleanser",
    image: "/images/page-10.png",
    images: ["/images/page-10.png"],
    price: 349,
    category: "Skincare",

    description: "An everyday facial cleanser designed to make your regular skincare routine simple and convenient.",

    benefits: [
      "Helps cleanse the face",
      "Suitable for everyday skincare routines",
      "Easy to use as part of facial care"
    ],

    rating: 4.4,
    reviewCount: 2,

    reviews: [
      {
        name: "Manya",
        rating: 5,
        comment: "Simple and convenient to use."
      },
      {
        name: "Ritika",
        rating: 4,
        comment: "A nice basic skincare product."
      }
    ]
  },
  {
    name: "Luxury Boxed Marbal Blue Stone Facial Roller & Gua Sha Gift Set",
    image: "/images/page-81.jpeg",
    images: ["/images/page-81.jpeg"],
    price: 1199,
    category: "Skincare",

    description: "A luxury facial care gift set featuring a blue stone facial roller and gua sha tool.",

    benefits: [
      "Includes facial roller and gua sha tools",
      "Suitable for facial massage routines",
      "Elegant boxed gift presentation"
    ],

    rating: 4.7,
    reviewCount: 2,

    reviews: [
      {
        name: "Ira",
        rating: 5,
        comment: "Beautiful set and elegant packaging."
      },
      {
        name: "Neha",
        rating: 4,
        comment: "Enjoy using these tools in my skincare routine."
      }
    ]
  },
  {
    name: "Luxury Boxed Silk/Satin Pillowcase And Sleep Mask Gift Set",
    image: "/images/page-80.png",
    images: ["/images/page-80.png"],
    price: 1199,
    category: "Wellness",

    description: "A coordinated silk or satin-style pillowcase and sleep mask set designed for a comfortable bedtime routine.",

    benefits: [
      "Includes a pillowcase and sleep mask",
      "Suitable for bedtime routines",
      "Elegant gift-ready presentation"
    ],

    rating: 4.8,
    reviewCount: 2,

    reviews: [
      {
        name: "Anika",
        rating: 5,
        comment: "Love the coordinated look of this set."
      },
      {
        name: "Sana",
        rating: 5,
        comment: "A lovely addition to my bedtime routine."
      }
    ]
  },
  {
    name: "Botanical Reed Diffuser (Eucalyptus & White Tea)",
    image: "/images/page-44.png",
    images: ["/images/page-44.png"],
    price: 599,
    category: "Wellness",

    description: "A botanical reed diffuser featuring eucalyptus and white tea fragrance for a pleasant home atmosphere.",

    benefits: [
      "Eucalyptus and white tea fragrance",
      "No-flame fragrance option",
      "Suitable for home and workspace décor"
    ],

    rating: 4.7,
    reviewCount: 2,

    reviews: [
      {
        name: "Megha",
        rating: 5,
        comment: "Love the fresh and calming fragrance."
      },
      {
        name: "Rhea",
        rating: 4,
        comment: "Looks beautiful in my room."
      }
    ]
  },
  {
    name: "Portable  Arched UV/LED Nails Curing Lamp",
    image: "/images/page-82.jpeg",
    images: ["/images/page-82.jpeg"],
    price: 799,
    category: "Body Care",

    description: "A portable arched UV/LED nail curing lamp designed for at-home nail care and gel manicure routines.",

    benefits: [
      "Portable design",
      "Arched shape for nail curing",
      "Suitable for home manicure routines"
    ],

    rating: 4.6,
    reviewCount: 2,

    reviews: [
      {
        name: "Tina",
        rating: 5,
        comment: "Compact design and easy to use."
      },
      {
        name: "Mahi",
        rating: 4,
        comment: "A useful addition to my nail-care kit."
      }
    ]
  },
  {
    name: "Blue Luxury Skincare & Gua Sha Gift Box",
    image: "/images/page-62.png",
    images: ["/images/page-62.png"],
    price: 1199,
    category: "Skincare",

    description: "A luxury blue-themed skincare gift box featuring gua sha-inspired self-care accessories.",

    benefits: [
      "Elegant blue gift presentation",
      "Suitable for skincare gifting",
      "Designed for self-care occasions"
    ],

    rating: 4.8,
    reviewCount: 2,

    reviews: [
      {
        name: "Aarohi",
        rating: 5,
        comment: "Beautiful packaging and lovely presentation."
      },
      {
        name: "Ishita",
        rating: 5,
        comment: "A lovely gift for skincare lovers."
      }
    ]
  },
  {
    name: "Boxed Set of Blue velvet Cat-Eye  Magnetic Press-On Nails",
    image: "/images/page-86.jpeg",
    images: ["/images/page-86.jpeg"],
    price: 399,
    category: "Body Care",

    description: "A stylish set of blue velvet cat-eye magnetic press-on nails with an eye-catching finish.",

    benefits: [
      "Attractive cat-eye nail design",
      "Rich blue velvet appearance",
      "Convenient press-on nail style"
    ],

    rating: 4.7,
    reviewCount: 2,

    reviews: [
      {
        name: "Diya",
        rating: 5,
        comment: "The cat-eye design looks so beautiful."
          },
    {
      name: "Kritika",
      rating: 4,
      comment: "Lovely color and stylish finish."
    }
  ]
},
{
  name: "Face Mask",
  image: "/images/page-13.png",
  images: ["/images/page-13.png"],
  price: 199,
  category: "Skincare",

  description: "A facial mask designed to be included in your regular skincare and pampering routine.",

  benefits: [
      "Suitable for skincare pampering",
      "Easy to include in a self-care routine",
      "A convenient facial care essential"
    ],

    rating: 4.5,
    reviewCount: 2,

    reviews: [
      {
        name: "Pihu",
        rating: 5,
        comment: "Enjoyed using this as part of my skincare routine."
      },
      {
        name: "Sakshi",
        rating: 4,
        comment: "A nice product for a little self-care time."
      }
    ]
  },
  {
    name: "Silicone Facial cleansing Brush",
    image: "/images/page-69.jpeg",
    images: ["/images/page-69.jpeg"],
    price: 499,
    category: "Skincare",

    description: "A soft silicone facial cleansing brush designed to make your face-washing routine easier.",

    benefits: [
      "Soft silicone brush design",
      "Helps with gentle facial cleansing",
      "Easy to clean and maintain"
    ],

    rating: 4.2,
    reviewCount: 2,

    reviews: [
      {
        name: "Naina",
        rating: 4,
        comment: "Easy to hold and convenient to use."
      },
      {
        name: "Roshni",
        rating: 5,
        comment: "A useful addition to my face-washing routine."
      }
    ]
  },
  {
    name: "Lip Balm",
    image: "/images/page-19.png",
    images: ["/images/page-19.png"],
    price: 199,
    category: "Skincare",

    description: "A daily lip-care essential designed to help keep lips feeling soft and moisturized.",

    benefits: [
      "Helps moisturize dry lips",
      "Convenient for everyday lip care",
      "Easy to carry and apply"
    ],

    rating: 3.9,
    reviewCount: 2,

    reviews: [
      {
        name: "Aditi",
        rating: 4,
        comment: "Easy to apply and convenient to carry."
      },
      {
        name: "Tara",
        rating: 3,
        comment: "A simple lip-care product for daily use."
      }
    ]
  },
  {
    name: "Nourishing Body Lotion",
    image: "/images/page-17.png",
    images: ["/images/page-17.png"],
    price: 399,
    category: "Body Care",

    description: "A body lotion designed for everyday skin moisturization and body-care routines.",

    benefits: [
      "Helps moisturize the skin",
      "Suitable for everyday body care",
      "Easy to apply and spread"
    ],

    rating: 4.6,
    reviewCount: 2,

    reviews: [
      {
        name: "Sanya",
        rating: 5,
        comment: "Leaves my skin feeling soft."
      },
      {
        name: "Mira",
        rating: 4,
        comment: "Nice lotion for everyday use."
      }
    ]
  },
  {
    name: "Ceramic Hair Straightener(Flat Iron)",
    image: "/images/page-63.jpeg",
    images: ["/images/page-63.jpeg"],
    price: 1549,
    category: "Hair Care",

    description: "A ceramic hair straightener designed to help style hair into a sleek, straight look.",

    benefits: [
      "Ceramic straightening plate design",
      "Suitable for at-home hair styling",
      "Helps create a smooth, straight hairstyle"
    ],

    rating: 4.3,
    reviewCount: 2,

    reviews: [
      {
        name: "Kritika",
        rating: 5,
        comment: "Useful for creating a straight hairstyle."
      },
      {
        name: "Pallavi",
        rating: 4,
        comment: "Nice styling tool for home use."
      }
    ]
  },
  {
    name: "Bath Bomb",
    image: "/images/page-18.png",
    images: ["/images/page-18.png"],
    price: 199,
    category: "Body Care",

    description: "A bath-time essential designed to add a fun and relaxing touch to your bathing routine.",

    benefits: [
      "Adds a special touch to bath time",
      "Suitable for self-care routines",
      "Makes a thoughtful small gift"
    ],

    rating: 3.7,
    reviewCount: 2,

    reviews: [
      {
        name: "Kiara",
        rating: 4,
        comment: "A fun addition to my bath routine."
      },
      {
        name: "Lavanya",
        rating: 3,
        comment: "Nice for a little self-care treat."
      }
    ]
  },
  {
    name: "Blue Stone Facial Roller & Gua Sha Set",
    image: "/images/page-66.jpeg",
    images: ["/images/page-66.jpeg"],
    price: 399,
    category: "Skincare",

    description: "A coordinated facial care set featuring a blue stone facial roller and gua sha tool.",

    benefits: [
      "Includes two facial massage tools",
      "Suitable for facial massage routines",
      "Stylish blue stone appearance"
    ],

    rating: 4.4,
    reviewCount: 2,

    reviews: [
      {
        name: "Shreya",
        rating: 5,
        comment: "Both tools look beautiful and are easy to use."
      },
      {
        name: "Nikita",
              rating: 4,
      comment: "A lovely set for my skincare routine."
    }
  ]
},
{
  name: "Plush Bunny-ear Spa Headband and Matching Scrunchie set",
  image: "/images/page-53.png",
  images: ["/images/page-53.png"],
  price: 299,
  category: "Hair Care",

  description: "A cute plush bunny-ear spa headband paired with a matching scrunchie for your beauty routine.",

  benefits: [
    "Cute bunny-ear design",
    "Matching headband and scrunchie",
    "Helps keep hair away from the face during skincare"
  ],

  rating: 3.8,
  reviewCount: 2,

  reviews: [
    {
      name: "Myra",
      rating: 4,
      comment: "The bunny-ear design is really cute."
    },
    {
      name: "Anvi",
      rating: 3,
      comment: "Soft and useful during my skincare routine."
    }
  ]
},
{
  name: "Boxed Navy-blue & white Geometric color-block squal press-on Nails Kit",
  image: "/images/page-93.jpeg",
  images: ["/images/page-93.jpeg"],
  price: 399,
  category: "Body Care",

  description: "A geometric color-block press-on nail set featuring a stylish combination of navy blue and white.",

  benefits: [
    "Distinctive geometric nail design",
    "Navy-blue and white color combination",
    "Convenient press-on manicure style"
  ],

  rating: 4.5,
  reviewCount: 2,

  reviews: [
    {
      name: "Ira",
      rating: 5,
      comment: "Love the unique geometric nail design."
    },
    {
      name: "Tia",
      rating: 4,
      comment: "The navy-blue and white combination looks elegant."
    }
  ]
},
{
  name: "Frosted Blue Motivational Time-Marker Water Bottal With a Bamboo Lid",
  image: "/images/page-75.png",
  images: ["/images/page-75.png"],
  price: 499,
  category: "Wellness",

  description:
    "A frosted blue water bottle featuring motivational time markers and a stylish bamboo lid. Designed to make daily water intake easier to track.",

  benefits: [
    "Time markers help track daily water intake.",
    "Motivational text encourages regular hydration.",
    "Frosted blue design gives it a stylish look.",
    "Bamboo lid adds a natural finishing touch."
  ],

  rating: 4.2,
  reviewCount: 2,

  reviews: [
    {
      name: "Meera",
      rating: 5,
      comment: "Love the blue colour and time markers. Very useful."
    },
    {
      name: "Riya",
      rating: 3.5,
      comment: "Nice design, but I expected it to be a little bigger."
    }
  ]
},
{
  name: "Hydrating Body Wash",
  image: "/images/page-36.webp",
  images: ["/images/page-36.webp"],
  price: 349,
  category: "Body Care",

  description:
    "A refreshing body wash designed for everyday cleansing. Its gentle washing experience leaves your skin feeling clean and refreshed.",

  benefits: [
    "Helps remove everyday dirt and impurities.",
    "Suitable for a daily bathing routine.",
    "Leaves skin feeling fresh and clean.",
    "Adds a refreshing touch to your shower routine."
  ],

  rating: 3.8,
  reviewCount: 2,

  reviews: [
    {
      name: "Kavya",
      rating: 4,
      comment: "Feels refreshing and works nicely for everyday use."
    },
    {
      name: "Simran",
      rating: 3.5,
      comment: "A decent body wash with a pleasant bathing experience."
    }
  ]
},
{
  name: "Deep Hydration Face Cream",
  image: "/images/page-33.jpeg",
  images: ["/images/page-33.jpeg"],
  price: 449,
  category: "Skincare",

  description:
    "A moisturizing face cream designed to provide a comfortable and hydrated feel. A simple addition to your everyday skincare routine.",

  benefits: [
    "Helps keep skin feeling moisturized.",
    "Supports a comfortable skincare routine.",
    "Suitable for everyday face care.",
    "Leaves skin feeling soft and smooth."
  ],

  rating: 4.6,
  reviewCount: 2,

  reviews: [
    {
      name: "Aarohi",
      rating: 5,
      comment: "My skin feels soft after using this cream. Really like it."
    },
    {
      name: "Nisha",
      rating: 4,
      comment: "Nice everyday moisturizer with a comfortable feel."
    }
  ]
},
{
  name: "Hand Cream",
  image: "/images/page-20.png",
  images: ["/images/page-20.png"],
  price: 299,
  category: "Body Care",

  description:
    "A daily hand care cream designed to moisturize dry-feeling hands and keep them feeling soft and comfortable throughout the day.",

  benefits: [
    "Helps moisturize dry-feeling hands.",
    "Keeps hands feeling soft and smooth.",
    "Easy to include in your daily hand care routine.",
    "Useful for regular hand moisturization."
  ],

  rating: 3.6,
  reviewCount: 2,

  reviews: [
    {
      name: "Ishita",
      rating: 4,
      comment: "Convenient for everyday use. My hands feel softer."
    },
    {
      name: "Tanya",
      rating: 3,
      comment: "Good basic hand cream, but I wanted a richer feel."
    }
  ]
},
{
  name: "Sleeping Mask",
  image: "/images/page-26.jpeg",
  images: ["/images/page-26.jpeg"],
  price: 199,
  category: "Skincare",

  description:
    "A sleeping mask designed to be part of your nighttime skincare routine. Apply it before bedtime as directed for an easy overnight care step.",

  benefits: [
        "Adds an extra step to your nighttime skincare routine.",
    "Designed for overnight skincare use.",
    "Easy to include in your bedtime routine.",
    "Complements your regular skincare products."
  ],

  rating: 4.1,
  reviewCount: 2,

  reviews: [
    {
      name: "Sakshi",
      rating: 4.5,
      comment: "A nice addition to my nighttime skincare routine."
    },
    {
      name: "Pooja",
      rating: 3.5,
      comment: "Easy to use and convenient for bedtime skincare."
    }
  ]
},
{
  name: "Deep Slate-Blue Silk/Satin Pillowcase & Sleep Mask Set",
  image: "/images/page-77.png",
  images: ["/images/page-77.png"],
  price: 899,
  category: "Wellness",

  description:
    "A coordinated sleep accessory set featuring a deep slate-blue pillowcase and matching sleep mask. Designed to add a soft and stylish touch to your bedtime routine.",

  benefits: [
    "Includes a matching pillowcase and sleep mask.",
    "Creates a coordinated bedtime look.",
    "Adds a stylish touch to your bedroom.",
    "Suitable for a relaxing nighttime routine."
  ],

  rating: 4.7,
  reviewCount: 2,

  reviews: [
    {
      name: "Aditi",
      rating: 5,
      comment: "The slate-blue colour looks beautiful. Love the matching set."
    },
    {
      name: "Neha",
      rating: 4.5,
      comment: "A lovely sleep accessory set with an elegant appearance."
    }
  ]
},
{
  name: "Milky-white & Ocean-blue aura almond press-on Nails Set",
  image: "/images/page-92.jpeg",
  images: ["/images/page-92.jpeg"],
  price: 399,
  category: "Body Care",

  description:
    "A stylish set of almond-shaped press-on nails featuring a dreamy combination of milky-white and ocean-blue aura shades.",

  benefits: [
    "Beautiful almond-shaped nail design.",
    "Unique milky-white and ocean-blue colour combination.",
    "Adds an elegant finish to your look.",
    "Convenient alternative to a salon nail appointment."
  ],

  rating: 3.9,
  reviewCount: 2,

  reviews: [
    {
      name: "Myra",
      rating: 4,
      comment: "The blue and white combination looks really pretty."
    },
    {
      name: "Diya",
      rating: 3.5,
      comment: "Cute nail design. The almond shape looks elegant."
    }
  ]
},
{
  name: "Luxury Skincare & Gua Sha Sculpting Gift Set",
  image: "/images/page-61.png",
  images: ["/images/page-61.png"],
  price: 1199,
  category: "Skincare",

  description:
    "A luxury skincare gift set featuring a Gua Sha sculpting tool and skincare accessories. A thoughtful choice for anyone who enjoys a relaxing facial care routine.",

  benefits: [
    "Includes a Gua Sha sculpting tool.",
    "Adds a facial massage step to your routine.",
    "Suitable for a relaxing self-care session.",
    "An elegant option for gifting."
  ],

  rating: 4.3,
  reviewCount: 2,

  reviews: [
    {
      name: "Ritika",
      rating: 4.5,
      comment: "Beautiful gift set. The presentation looks elegant."
    },
    {
      name: "Anushka",
      rating: 4,
      comment: "I like the Gua Sha tool. A lovely self-care set."
    }
  ]
},
{
  name: "Cutical Oil",
  image: "/images/page-07.jpeg",
  images: ["/images/page-07.jpeg"],
  price: 199,
  category: "Body Care",

  description:
    "A nail care oil designed for cuticle care. It can be included in your regular nail maintenance routine to keep the area around your nails feeling conditioned.",

  benefits: [
    "Designed for cuticle care.",
    "Adds moisture to the cuticle area.",
    "Complements your regular nail care routine.",
    "Helps keep the nail area looking neat.",
  ],

  rating: 3.7,
  reviewCount: 2,

  reviews: [
    {
      name: "Kriti",
      rating: 4,
      comment: "A useful addition to my regular nail care routine.",
    },
    {
      name: "Mahi",
      rating: 3.5,
      comment: "Easy to include in my nail maintenance routine.",
    }
  ]
},
{
  name: "Scalp Massage Brush",
  image: "/images/page-64.jpeg",
  images: ["/images/page-64.jpeg"],
  price: 249,
  category: "Hair Care",

  description:
    "A scalp massage brush designed to provide a relaxing massage while caring for your scalp. A handy accessory for your hair washing routine.",

  benefits: [
    "Provides a relaxing scalp massage.",
    "Can be used during your hair washing routine.",
    "Helps distribute shampoo across the scalp.",
    "Adds a gentle massage step to hair care."
  ],

  rating: 4.0,
  reviewCount: 2,

  reviews: [
    {
      name: "Sneha",
      rating: 4.5,
      comment: "Comfortable to use during my hair wash routine."
    },
    {
      name: "Pallavi",
      rating: 3.5,
      comment: "A handy little accessory for scalp massage."
    }
  ]
},
{
  name: "Single Plush Bunny-ear Bow Spa Headband",
  image: "/images/page-54.png",
  images: ["/images/page-54.png"],
  price: 299,
  category: "Hair Care",

  description:
    "A soft plush spa headband featuring a cute bunny-ear bow design. Perfect for keeping hair away from your face during skincare, makeup and self-care routines.",

  benefits: [
    "Keeps hair away from the face.",
    "Cute bunny-ear bow design.",
    "Soft plush appearance for a cozy feel.",
    "Useful during skincare and makeup routines."
  ],

  rating: 4.4,
  reviewCount: 2,

  reviews: [
    {
      name: "Avni",
            rating: 5,
      comment: "The bunny-ear design is adorable. Perfect for my skincare routine."
    },
    {
      name: "Ira",
      rating: 3.5,
      comment: "Cute headband and looks lovely, though I wanted a tighter fit."
    }
  ]
},
{
  name: "Ceramic Ultrasonic Essential Oil Diffuser",
  image: "/images/page-45.png",
  images: ["/images/page-45.png"],
  price: 999,
  category: "Wellness",

  description:
    "A ceramic ultrasonic essential oil diffuser designed to complement your relaxation space. Its elegant ceramic look makes it a stylish addition to your home or bedroom.",

  benefits: [
    "Designed for essential oil diffusion.",
    "Ultrasonic diffuser functionality.",
    "Elegant ceramic design.",
    "Adds a calming touch to your living space."
  ],

  rating: 3.9,
  reviewCount: 2,

  reviews: [
    {
      name: "Tanvi",
      rating: 4,
      comment: "Love the ceramic design. It looks beautiful in my room."
    },
    {
      name: "Rhea",
      rating: 3.5,
      comment: "Nice home accessory. The design is simple and elegant."
    }
  ]
},
{
  name: "Tabletop Oval LED Vanity Mirror On a Frosted Base",
  image: "/images/page-72.jpeg",
  images: ["/images/page-72.jpeg"],
  price: 999,
  category: "Skincare",

  description:
    "A stylish tabletop vanity mirror featuring an oval shape, LED lighting and a frosted base. A practical accessory for your everyday beauty and grooming routine.",

  benefits: [
    "Oval mirror design for a stylish look.",
    "LED lighting for added visibility.",
    "Frosted base adds an elegant finish.",
    "Suitable for everyday makeup and grooming."
  ],

  rating: 4.8,
  reviewCount: 2,

  reviews: [
    {
      name: "Kiara",
      rating: 5,
      comment: "Looks so elegant on my dressing table. Love the LED feature."
    },
    {
      name: "Misha",
      rating: 4.5,
      comment: "Beautiful mirror and a useful addition to my vanity."
    }
  ]
},
{
  name: "Boxed Set of Baby-blue 3D Water-droplet almond press-on Nails",
  image: "/images/page-91.jpeg",
  images: ["/images/page-91.jpeg"],
  price: 399,
  category: "Body Care",

  description:
    "A decorative set of baby-blue almond-shaped press-on nails featuring raised 3D water-droplet details. A unique nail design for anyone who loves creative manicures.",

  benefits: [
    "Distinctive 3D water-droplet detailing.",
    "Soft baby-blue colour theme.",
    "Elegant almond-shaped nail design.",
    "Convenient option for a quick manicure look."
  ],

  rating: 3.5,
  reviewCount: 2,

  reviews: [
    {
      name: "Sana",
      rating: 4,
      comment: "The 3D droplets look really cute and different."
    },
    {
      name: "Nitya",
      rating: 3,
      comment: "Pretty colour, but the raised design feels a little unusual."
    }
  ]
},
{
  name: "Frosted Blue Opalite Facial Roller & Gua Sha Set",
  image: "/images/page-67.jpeg",
  images: ["/images/page-67.jpeg"],
  price: 399,
  category: "Skincare",

  description:
    "A frosted blue opalite-style facial care set featuring a facial roller and matching Gua Sha tool. Designed to add a gentle facial massage step to your skincare routine.",

  benefits: [
    "Includes a facial roller and Gua Sha tool.",
    "Adds a facial massage step to skincare.",
    "Beautiful frosted blue appearance.",
    "Suitable for a relaxing self-care routine."
  ],

  rating: 4.1,
  reviewCount: 2,

  reviews: [
    {
      name: "Ayesha",
      rating: 4.5,
      comment: "The frosted blue colour is beautiful. Love both tools."
    },
    {
      name: "Navya",
      rating: 3.5,
      comment: "A pretty skincare set and easy to add to my routine."
    }
  ]
},
{
  name: "Active serum",
  image: "/images/page-16.png",
  images: ["/images/page-16.png"],
  price: 499,
  category: "Skincare",

  description:
    "An active facial serum designed to add an extra step to your daily skincare routine. Its lightweight serum format makes it easy to layer with other skincare products.",

  benefits: [
    "Adds a serum step to your skincare routine.",
    "Easy to layer with other skincare products.",
    "Suitable for regular facial care routines.",
    "Convenient addition to everyday skincare."
  ],

  rating: 4.3,
  reviewCount: 2,

  reviews: [
    {
      name: "Aanya",
      rating: 4.5,
      comment: "Lightweight feel and easy to include in my routine."
    },
    {
      name: "Shreya",
      rating: 4,
      comment: "Nice serum for my everyday skincare steps."
    }
  ]
},
{
  name: "Deodorent",
  image: "/images/page-21.png",
  images: ["/images/page-21.png"],
  price: 249,
  category: "Body Care",

  description:
    "A personal care deodorant designed to complement your daily freshness routine. A convenient everyday essential for personal grooming.",

  benefits: [
    "Suitable for everyday personal care.",
    "Convenient for daily grooming routines.",
    "Easy to include in your personal care essentials.",
    "A practical everyday body care product."
  ],

  rating: 3.4,
  reviewCount: 2,

  reviews: [
    {
      name: "Roshni",
      rating: 3.5,
      comment: "Convenient for everyday use. The packaging is nice."
    },
    {
      name: "Pihu",
      rating: 3,
      comment: "A decent everyday grooming product."
    }
  ]
},
{
  name: "Luxury Skincare & Facial Ritual Gift Box Set",
  image: "/images/page-60.png",
  images: ["/images/page-60.png"],
  price: 1199,
  category: "Skincare",

  description:
    "A luxury skincare gift box designed around a facial care ritual. Its coordinated presentation makes it a thoughtful choice for gifting and personal self-care.",

  benefits: [
        "Luxury gift box presentation.",
    "Suitable for skincare enthusiasts.",
    "A thoughtful option for special occasions."
  ],

  rating: 4.9,
  reviewCount: 2,

  reviews: [
    {
      name: "Kashvi",
      rating: 5,
      comment: "The gift box looks gorgeous. Perfect for gifting."
    },
    {
      name: "Ishani",
      rating: 4.5,
      comment: "Beautiful presentation and a lovely self-care gift."
    }
  ]
},
{
  name: "Nourishing Hair Oil",
  image: "/images/page-43.webp",
  images: ["/images/page-43.webp"],
  price: 349,
  category: "Hair Care",

  description:
    "A hair oil designed to complement your regular hair care routine. It can be included in your hair oiling ritual as part of your personal hair care habits.",

  benefits: [
    "Suitable for regular hair oiling routines.",
    "Adds an extra step to hair care.",
    "Designed for hair nourishment routines.",
    "Can be included in pre-wash hair care."
  ],

  rating: 4.0,
  reviewCount: 2,

  reviews: [
    {
      name: "Manya",
      rating: 4.5,
      comment: "Easy to include in my weekly hair care routine."
    },
    {
      name: "Tisha",
      rating: 3.5,
      comment: "A decent hair oil for regular hair care."
    }
  ]
},
{
  name: "Ice-blue Silver Glitter Squoval Pree-on Nails Set",
  image: "/images/page-90.jpeg",
  images: ["/images/page-90.jpeg"],
  price: 399,
  category: "Body Care",

  description:
    "A decorative press-on nail set featuring an icy blue shade, silver glitter details and a squoval nail shape. Perfect for adding a sparkling touch to your manicure look.",

  benefits: [
    "Eye-catching ice-blue colour.",
    "Silver glitter detailing for a sparkling look.",
    "Stylish squoval nail shape.",
    "Convenient alternative to a salon manicure."
  ],

  rating: 3.8,
  reviewCount: 2,

  reviews: [
    {
      name: "Anvi",
      rating: 4,
      comment: "The silver glitter looks beautiful with the icy blue shade."
    },
    {
      name: "Naina",
      rating: 3.5,
      comment: "Pretty nails, especially for a party look."
    }
  ]
},
{
  name: "Shea Butter Body Cream",
  image: "/images/page-06.png",
  images: ["/images/page-06.png"],
  price: 299,
  category: "Body Care",
  description:
    "A rich body cream designed to be part of your daily moisturizing routine. Its creamy texture makes it suitable for a comfortable body-care experience.",
  benefits: [
    "Helps moisturize the skin",
    "Suitable for daily body-care routines",
    "Leaves skin feeling soft",
    "Easy to include in your self-care routine"
  ],
  rating: 4.6,
  reviewCount: 2,
  reviews: [
    {
      name: "Meera",
      rating: 5,
      comment: "The cream has a lovely texture and feels comfortable on my skin."
    },
    {
      name: "Ritika",
      rating: 4.5,
      comment: "Nice addition to my daily body-care routine."
    }
  ]
},
{
  name: "Lip Balm",
  image: "/images/page-28.jpeg",
  images: ["/images/page-28.jpeg"],
  price: 199,
  category: "Skincare",
  description:
    "A convenient lip-care essential for everyday use. Its compact format makes it easy to keep nearby and apply whenever your lips need a little extra care.",
  benefits: [
    "Helps keep lips moisturized",
    "Convenient for everyday use",
    "Easy to carry while travelling",
    "Simple addition to a lip-care routine"
  ],
  rating: 3.9,
  reviewCount: 2,
  reviews: [
    {
      name: "Ananya",
      rating: 4,
      comment: "A handy product to keep in my everyday bag."
    },
    {
      name: "Kritika",
      rating: 3.5,
      comment: "Simple and convenient for regular lip care."
    }
  ]
},
{
  name: "Black Plush Bow Spa Headband & Matching Face-Washing Wristbands set",
  image: "/images/page-56.png",
  images: ["/images/page-56.png"],
  price: 299,
  category: "Skincare",
  description:
    "A matching plush spa accessory set featuring a black bow headband and face-washing wristbands. Designed to keep hair away from the face during skincare and washing routines.",
  benefits: [
    "Keeps hair away from the face",
    "Matching headband and wristbands",
    "Useful during face washing",
    "Adds a cute touch to your skincare routine"
  ],
  rating: 4.2,
  reviewCount: 2,
  reviews: [
    {
      name: "Sana",
      rating: 4.5,
      comment: "The matching set looks cute and is useful during my skincare routine."
    },
    {
      name: "Diya",
      rating: 4,
      comment: "Love the bow detail and the matching wristbands."
    }
  ]
},
{
  name: "Deep Blue Stone Facial Roller & Gua Sha Set",
  image: "/images/page-68.jpeg",
  images: ["/images/page-68.jpeg"],
  price: 399,
  category: "Skincare",
  description:
    "A facial massage set featuring a deep blue stone roller and a matching gua sha tool. Both accessories can be included in a relaxing facial-care routine.",
  benefits: [
    "Includes a facial roller and gua sha tool",
    "Suitable for facial massage routines",
    "Matching deep blue appearance",
    "Can be used as part of self-care time"
  ],
  rating: 4.7,
  reviewCount: 2,
  reviews: [
    {
      name: "Ishita",
      rating: 5,
      comment: "The deep blue set looks beautiful and both tools are easy to include in my routine."
    },
    {
      name: "Rhea",
      rating: 4.5,
      comment: "A lovely facial-care accessory set."
    }
  ]
},
{
  name: "Sky-Blue Silk/Satin Pillowcase & Sleep Mask Set With Contrast Piping",
  image: "/images/page-76.png",
  images: ["/images/page-76.png"],
  price: 899,
  category: "Wellness",
  description:
    "A coordinated sleep accessory set featuring a sky-blue silk/satin pillowcase and a matching sleep mask with contrast piping. A stylish addition to your bedtime routine.",
  benefits: [
    "Includes a matching pillowcase and sleep mask",
    "Soft-looking silk/satin finish",
    "Sky-blue colour with contrast detailing",
    "Adds a coordinated touch to bedtime essentials"
  ],
  rating: 3.7,
  reviewCount: 2,
  reviews: [
        {
      name: "Aarohi",
      rating: 4,
      comment: "The sky-blue colour and contrast piping look really elegant."
    },
    {
      name: "Myra",
      rating: 3.5,
      comment: "A pretty matching set for bedtime."
    }
  ]
},
{
  name: "Repair Shampoo",
  image: "/images/page-41.webp",
  images: ["/images/page-41.webp"],
  price: 399,
  category: "Hair Care",
  description:
    "A hair-cleansing essential designed for a regular hair-washing routine. A simple addition to your hair-care collection.",
  benefits: [
    "Cleanses hair during washing",
    "Suitable for regular hair-care routines",
    "Pairs with a hair conditioner",
    "Easy to include in your wash-day routine"
  ],
  rating: 4.2,
  reviewCount: 2,
  reviews: [
    {
      name: "Sakshi",
      rating: 4.5,
      comment: "A nice shampoo for my regular hair-washing routine."
    },
    {
      name: "Nidhi",
      rating: 4,
      comment: "Simple hair-care product with a nice overall experience."
    }
  ]
},
{
  name: "Exfoliating Body Scrub",
  image: "/images/page-37.webp",
  images: ["/images/page-37.webp"],
  price: 349,
  category: "Body Care",
  description:
    "A body-care product designed for exfoliation as part of your bathing routine. It adds an extra step to your regular body-care ritual.",
  benefits: [
    "Designed for body exfoliation",
    "Adds an extra step to bathing routines",
    "Suitable for occasional body-care use",
    "Complements your regular body-care products"
  ],
  rating: 4.4,
  reviewCount: 2,
  reviews: [
    {
      name: "Tanvi",
      rating: 4.5,
      comment: "Enjoy using this as part of my weekly body-care routine."
    },
    {
      name: "Aditi",
      rating: 4,
      comment: "A useful addition to my bathing routine."
    }
  ]
},
{
  name: "Matted Slate-Blue Botanical Line-art Coffin Press-on Nails Set",
  image: "/images/page-89.jpeg",
  images: ["/images/page-89.jpeg"],
  price: 399,
  category: "Body Care",
  description:
    "A decorative press-on nail set featuring a matte slate-blue finish, botanical line-art details and a coffin-shaped design. A stylish option for a coordinated nail look.",
  benefits: [
    "Matte slate-blue appearance",
    "Botanical line-art detailing",
    "Coffin-shaped nail design",
    "An alternative to traditional nail polish"
  ],
  rating: 3.6,
  reviewCount: 2,
  reviews: [
    {
      name: "Kiara",
      rating: 3.5,
      comment: "The botanical artwork gives these nails a distinctive look."
    },
    {
      name: "Mahi",
      rating: 4,
      comment: "I really like the matte blue colour and nail shape."
    }
  ]
},
{
  name: "Facial Mist",
  image: "/images/page-24.png",
  images: ["/images/page-24.png"],
  price: 299,
  category: "Skincare",
  description:
    "A refreshing facial-care spray that can be included in your daily skincare routine. Its mist format makes application convenient whenever you want a refreshing skincare step.",
  benefits: [
    "Convenient spray application",
    "Easy to include in daily skincare",
    "Can be used as a refreshing skincare step",
    "Compact addition to your skincare collection"
  ],
  rating: 4.8,
  reviewCount: 2,
  reviews: [
    {
      name: "Prisha",
      rating: 5,
      comment: "I like how convenient the spray format is."
    },
    {
      name: "Lavanya",
      rating: 4.5,
      comment: "A lovely addition to my skincare routine."
    }
  ]
},
{
  name: "Luxury Complete Skincare Regimen Gift Box",
  image: "/images/page-58.png",
  images: ["/images/page-58.png"],
  price: 1199,
  category: "Skincare",
  description:
    "A luxury skincare gift box presented as a complete skincare regimen collection. Its gift-style presentation makes it a thoughtful choice for skincare lovers.",
  benefits: [
    "Luxury gift-box presentation",
    "Designed around a skincare regimen",
    "Suitable for gifting",
    "A coordinated addition to a skincare collection"
  ],
  rating: 4.1,
  reviewCount: 2,
  reviews: [
    {
      name: "Ayesha",
      rating: 4.5,
      comment: "The gift-box presentation looks elegant and special."
    },
    {
      name: "Riya",
      rating: 4,
      comment: "A lovely gifting option for someone who enjoys skincare."
    }
  ]
},
{
  name: "Precisian Metal Grooming Razor",
  image: "/images/page-47.png",
  images: ["/images/page-47.png"],
  price: 299,
  category: "Body Care",
  description:
    "A metal grooming razor designed for personal grooming and everyday body-care routines. Its simple design makes it a practical addition to your grooming essentials.",
  benefits: [
    "Designed for personal grooming",
    "Metal grooming accessory",
    "Easy to include in a grooming routine",
    "Compact addition to body-care essentials"
  ],
  rating: 3.8,
  reviewCount: 2,
  reviews: [
    {
      name: "Simran",
      rating: 4,
      comment: "A useful little addition to my grooming essentials."
    },
    {
      name: "Kavya",
      rating: 3.5,
      comment: "Simple design and convenient to keep with my other grooming products."
    }
  ]
},
{
  name: "Smoothening Conditioner",
  image: "/images/page-42.webp",
  images: ["/images/page-42.webp"],
  price: 399,
  category: "Hair Care",
  description:
    "A hair conditioner designed to be used as part of your regular hair-washing routine. It complements shampoo and adds a conditioning step to hair care.",
  benefits: [
    "Adds a conditioning step to hair care",
    "Complements your shampoo routine",
    "Suitable for regular hair-care routines",
    "Helps leave hair feeling smoother"
  ],
  rating: 4.5,
  reviewCount: 2,
  reviews: [
    {
      name: "Ira",
      rating: 4.5,
      comment: "My hair feels easier to manage after using conditioner."
    },
    {
      name: "Neha",
      rating: 4.5,
      comment: "A nice product to pair with my shampoo."
    }
  ]
},
{
  name: "Blue Stone Gua Sha Facial Sculpting Tool Paired with Its Facial serum",
  image: "/images/page-59.png",
  images: ["/images/page-59.png"],
  price: 399,
    category: "Skincare",
  description:
    "A facial-care pairing featuring a blue stone gua sha tool and facial serum. The combination is designed to complement a relaxing facial massage routine.",
  benefits: [
    "Includes a gua sha facial tool and serum",
    "Suitable for facial massage routines",
    "Coordinated skincare pairing",
    "Adds variety to your self-care routine"
  ],
  rating: 4.3,
  reviewCount: 2,
  reviews: [
    {
      name: "Sia",
      rating: 4.5,
      comment: "I like having the facial tool and serum together."
    },
    {
      name: "Pallavi",
      rating: 4,
      comment: "A pretty and convenient facial-care combination."
    }
  ]
},
{
  name: "Hand-poured Frosted Glass Scented Candal",
  image: "/images/page-57.png",
  images: ["/images/page-57.png"],
  price: 499,
  category: "Wellness",
  description:
    "A hand-poured scented candle presented in a frosted glass container. Its decorative appearance makes it a lovely addition to a relaxing home atmosphere.",
  benefits: [
    "Hand-poured candle design",
    "Frosted glass presentation",
    "Suitable for home ambience",
    "Can complement a relaxing evening routine"
  ],
  rating: 3.5,
  reviewCount: 2,
  reviews: [
    {
      name: "Tara",
      rating: 3.5,
      comment: "The frosted glass container looks beautiful as a decor piece."
    },
    {
      name: "Misha",
      rating: 3.5,
      comment: "A nice addition to my relaxing evening setup."
    }
  ]
},
{
  name: "Daily Vitamin Capsules",
  image: "/images/page-04.png",
  images: ["/images/page-04.png"],
  price: 499,
  category: "Wellness",
  description:
    "A vitamin capsule product presented as a daily wellness essential. Check the product packaging for its ingredients, directions and recommended usage before use.",
  benefits: [
    "Capsule-based product format",
    "Designed as a daily wellness product",
    "Convenient format",
    "Easy to store with other wellness essentials"
  ],
  rating: 4.0,
  reviewCount: 2,
  reviews: [
    {
      name: "Anika",
      rating: 4,
      comment: "The packaging looks neat and convenient."
    },
    {
      name: "Rashi",
      rating: 4,
      comment: "A simple addition to the wellness collection."
    }
  ]
},
{
  name: "Ice-Blue Glazed Chrome Almond Press-on Nails Set ",
  image: "/images/page-88.jpeg",
  images: ["/images/page-88.jpeg"],
  price: 399,
  category: "Body Care",
  description:
    "A decorative press-on nail set featuring an ice-blue glazed chrome finish and an elegant almond-shaped design. A stylish choice for a polished nail look.",
  benefits: [
    "Ice-blue glazed chrome appearance",
    "Elegant almond-shaped design",
    "Decorative finish for a stylish look",
    "An alternative to traditional nail polish"
  ],
  rating: 4.4,
  reviewCount: 2,
  reviews: [
    {
      name: "Avni",
      rating: 4.5,
      comment: "The chrome finish looks so pretty, especially in the blue shade."
    },
    {
      name: "Tanya",
      rating: 4,
      comment: "I really like the almond shape and glossy appearance."
    }
  ]
},
{
  name: "Lip Gloss Trio",
  image: "/images/page-30.jpeg",
  images: ["/images/page-30.jpeg"],
  price: 399,
  category: "Skincare",
  description:
    "A coordinated set of three lip glosses for adding a glossy finish to your lip looks. A convenient set for experimenting with different lip styles.",
  benefits: [
    "Includes three lip glosses",
    "Glossy lip finish",
    "Useful for different makeup looks",
    "A convenient addition to a makeup collection"
  ],
  rating: 3.7,
  reviewCount: 2,
  reviews: [
    {
      name: "Naina",
      rating: 4,
      comment: "I like having three glosses in one set."
    },
    {
      name: "Mira",
      rating: 3.5,
      comment: "A cute set for everyday makeup looks."
    }
  ]
},
{
  name: "Sonic Silicone Facial Cleansing Brush With Charging Dock",
  image: "/images/page-70.jpeg",
  images: ["/images/page-70.jpeg"],
  price: 899,
  category: "Skincare",
  description:
    "An electronic facial cleansing accessory featuring a silicone brush and charging dock. Designed to add a device-based cleansing step to your skincare routine.",
  benefits: [
    "Silicone facial cleansing brush",
    "Includes a charging dock",
    "Electronic skincare accessory",
    "Adds a device-based step to facial cleansing"
  ],
  rating: 4.6,
  reviewCount: 2,
  reviews: [
    {
      name: "Ishika",
      rating: 5,
      comment: "The charging dock makes the set look neat and organized."
    },
    {
      name: "Radhika",
      rating: 4,
      comment: "A useful-looking addition to my skincare collection."
    }
  ]
},
{
  name: "Plush Extra-wide Spa Skin-care HeadBand",
  image: "/images/page-48.png",
  images: ["/images/page-48.png"],
  price: 299,
  category: "Skincare",
  description:
    "A plush, extra-wide headband designed to keep hair away from the face during skincare routines, face washing and other self-care activities.",
  benefits: [
    "Extra-wide headband design",
    "Plush appearance",
    "Keeps hair away from the face",
    "Useful during skincare and face washing"
  ],
  rating: 3.4,
  reviewCount: 2,
  reviews: [
    {
      name: "Pihu",
      rating: 3.5,
      comment: "The extra-wide design is cute and practical."
    },
    {
      name: "Roshni",
      rating: 3.5,
      comment: "A simple accessory for my face-washing routine."
    }
  ]
},
{
  name: "Boxed Set of glossy steel-blue almond press-on Nails",
  image: "/images/page-94.jpeg",
  images: ["/images/page-94.jpeg"],
  price: 399,
  category: "Body Care",
  description:
    "A boxed press-on nail set featuring a glossy steel-blue finish and almond-shaped nails. Its coordinated colour and shape create a neat, polished appearance.",
  benefits: [
    "Glossy steel-blue finish",
    "Almond-shaped nail design",
    "Presented in a box",
    "Suitable for creating a coordinated nail look"
  ],
  rating: 4.1,
  reviewCount: 2,
  reviews: [
    {
      name: "Diya",
      rating: 4.5,
      comment: "The steel-blue shade looks elegant and different."
    },
    {
      name: "Kashvi",
      rating: 3.5,
      comment: "I like the glossy finish and almond shape."
    }
  ]
},
{
  name: "Hair Dryer",
  image: "/images/page-46.png",
  images: ["/images/page-46.png"],
  price: 1199,
  category: "Hair Care",
  description:
    "A hair styling appliance designed for drying hair after washing. A practical addition to your everyday hair-care and styling essentials.",
  benefits: [
    "Designed for drying hair",
    "Useful after hair washing",
    "Suitable for everyday hair-care routines",
    "An essential hair styling appliance"
  ],
  rating: 4.3,
  reviewCount: 2,
  reviews: [
    {
      name: "Aarohi",
      rating: 4.5,
      comment: "A useful appliance to keep with my hair-care essentials."
    },
    {
      name: "Sneha",
      rating: 4,
      comment: "Simple and practical for my hair-drying routine."
    }
  ]
},
{
  name: "Hand-poured Frosted Glass Scented Candal",
  image: "/images/page-57.png",
  images: ["/images/page-57.png"],
  price: 499,
  category: "Wellness",
  description:
    "A hand-poured scented candle presented in a frosted glass container. Its decorative appearance makes it a lovely addition to a relaxing home atmosphere.",
  benefits: [
    "Hand-poured candle design",
    "Frosted glass presentation",
    "Suitable for home ambience",
    "Can complement a relaxing evening routine"
  ],
  rating: 3.5,
  reviewCount: 2,
  reviews: [
    {
      name: "Tara",
      rating: 3.5,
      comment: "The frosted glass container looks beautiful as a decor piece."
    },
    {
      name: "Misha",
      rating: 3.5,
      comment: "A nice addition to my relaxing evening setup."
    }
  ]
},
{
  name: "Daily Vitamin Capsules",
  image: "/images/page-04.png",
  images: ["/images/page-04.png"],
  price: 499,
  category: "Wellness",
  description:
    "A vitamin capsule product presented as a daily wellness essential. Check the product packaging for its ingredients, directions and recommended usage before use.",
  benefits: [
    "Capsule-based product format",
    "Designed as a daily wellness product",
    "Convenient format",
    "Easy to store with other wellness essentials"
  ],
  rating: 4.0,
  reviewCount: 2,
  reviews: [
    {
      name: "Anika",
      rating: 4,
      comment: "The packaging looks neat and convenient."
    },
    {
      name: "Rashi",
      rating: 4,
      comment: "A simple addition to the wellness collection."
    }
  ]
},
{
  name: "Ice-Blue Glazed Chrome Almond Press-on Nails Set ",
  image: "/images/page-88.jpeg",
  images: ["/images/page-88.jpeg"],
  price: 399,
  category: "Body Care",
  description:
    "A decorative press-on nail set featuring an ice-blue glazed chrome finish and an elegant almond-shaped design. A stylish choice for a polished nail look.",
  benefits: [
    "Ice-blue glazed chrome appearance",
    "Elegant almond-shaped design",
    "Decorative finish for a stylish look",
    "An alternative to traditional nail polish"
  ],
  rating: 4.4,
  reviewCount: 2,
  reviews: [
    {
      name: "Avni",
      rating: 4.5,
      comment: "The chrome finish looks so pretty, especially in the blue shade."
    },
    {
      name: "Tanya",
      rating: 4,
      comment: "I really like the almond shape and glossy appearance."
    }
  ]
},
{
  name: "Lip Gloss Trio",
  image: "/images/page-30.jpeg",
  images: ["/images/page-30.jpeg"],
  price: 399,
  category: "Skincare",
  description:
    "A coordinated set of three lip glosses for adding a glossy finish to your lip looks. A convenient set for experimenting with different lip styles.",
  benefits: [
    "Includes three lip glosses",
    "Glossy lip finish",
    "Useful for different makeup looks",
    "A convenient addition to a makeup collection"
  ],
  rating: 3.7,
  reviewCount: 2,
  reviews: [
    {
      name: "Naina",
      rating: 4,
      comment: "I like having three glosses in one set."
    },
    {
      name: "Mira",
      rating: 3.5,
      comment: "A cute set for everyday makeup looks."
    }
  ]
},
{
  name: "Sonic Silicone Facial Cleansing Brush With Charging Dock",
  image: "/images/page-70.jpeg",
  images: ["/images/page-70.jpeg"],
  price: 899,
  category: "Skincare",
  description:
    "An electronic facial cleansing accessory featuring a silicone brush and charging dock. Designed to add a device-based cleansing step to your skincare routine.",
  benefits: [
    "Silicone facial cleansing brush",
    "Includes a charging dock",
    "Electronic skincare accessory",
    "Adds a device-based step to facial cleansing"
  ],
  rating: 4.6,
  reviewCount: 2,
  reviews: [
    {
      name: "Ishika",
      rating: 5,
      comment: "The charging dock makes the set look neat and organized."
    },
    {
      name: "Radhika",
      rating: 4,
      comment: "A useful-looking addition to my skincare collection."
    }
  ]
},
{
  name: "Plush Extra-wide Spa Skin-care HeadBand",
  image: "/images/page-48.png",
  images: ["/images/page-48.png"],
  price: 299,
  category: "Skincare",
  description:
    "A plush, extra-wide headband designed to keep hair away from the face during skincare routines, face washing and other self-care activities.",
  benefits: [
    "Extra-wide headband design",
    "Plush appearance",
    "Keeps hair away from the face",
    "Useful during skincare and face washing"
  ],
  rating: 3.4,
  reviewCount: 2,
  reviews: [
    {
      name: "Pihu",
      rating: 3.5,
      comment: "The extra-wide design is cute and practical."
    },
    {
      name: "Roshni",
      rating: 3.5,
      comment: "A simple accessory for my face-washing routine."
    }
  ]
},
{
  name: "Boxed Set of glossy steel-blue almond press-on Nails",
  image: "/images/page-94.jpeg",
  images: ["/images/page-94.jpeg"],
  price: 399,
  category: "Body Care",
  description:
    "A boxed press-on nail set featuring a glossy steel-blue finish and almond-shaped nails. Its coordinated colour and shape create a neat, polished appearance.",
  benefits: [
    "Glossy steel-blue finish",
    "Almond-shaped nail design",
    "Presented in a box",
    "Suitable for creating a coordinated nail look"
  ],
  rating: 4.1,
  reviewCount: 2,
  reviews: [
    {
      name: "Diya",
      rating: 4.5,
      comment: "The steel-blue shade looks elegant and different."
    },
    {
      name: "Kashvi",
      rating: 3.5,
      comment: "I like the glossy finish and almond shape."
    }
  ]
},
{
  name: "Hair Dryer",
  image: "/images/page-46.png",
  images: ["/images/page-46.png"],
  price: 1199,
  category: "Hair Care",
  description:
    "A hair styling appliance designed for drying hair after washing. A practical addition to your everyday hair-care and styling essentials.",
  benefits: [
    "Designed for drying hair",
    "Useful after hair washing",
    "Suitable for everyday hair-care routines",
    "An essential hair styling appliance"
  ],
  rating: 4.3,
  reviewCount: 2,
  reviews: [
    {
      name: "Aarohi",
      rating: 4.5,
      comment: "A useful appliance to keep with my hair-care essentials."
    },
    {
      name: "Sneha",
      rating: 4,
      comment: "Simple and practical for my hair-drying routine."
    }
  ]
},
{
  name: "Facial Ice Globe",
  image: "/images/page-25.jpeg",
  images: ["/images/page-25.jpeg"],
  price: 499,
  category: "Skincare",
  description:
    "A facial massage accessory designed for a refreshing skincare experience. Its globe-shaped design adds a relaxing step to your facial-care routine.",
  benefits: [
    "Designed for facial massage",
    "Globe-shaped skincare accessory",
    "Adds a refreshing step to self-care",
    "Suitable for facial-care routines"
  ],
  rating: 3.8,
  reviewCount: 2,
  reviews: [
    {
      name: "Manya",
      rating: 4,
      comment: "Looks lovely and makes my skincare routine feel special."
    },
    {
      name: "Tisha",
      rating: 3.5,
      comment: "A cute accessory for facial self-care."
    }
  ]
},
{
  name: "Pure Essential Oil",
  image: "/images/page-02.webp",
  images: ["/images/page-02.webp"],
  price: 349,
  category: "Wellness",
  description:
    "An essential oil product for adding an aromatic element to your wellness routine. Check the packaging for its specific aroma and recommended method of use.",
  benefits: [
    "Essential oil format",
    "Can complement an aromatherapy routine",
    "Suitable for wellness collections",
    "Convenient bottle format"
  ],
  rating: 4.5,
  reviewCount: 2,
  reviews: [
    {
      name: "Kavya",
      rating: 5,
      comment: "A lovely addition to my wellness collection."
    },
    {
      name: "Rhea",
      rating: 4,
      comment: "I like keeping essential oils as part of my self-care essentials."
    }
  ]
},
{
  name: "Spa SkinCare & Accessories Gift Box",
  image: "/images/page-50.png",
  images: ["/images/page-50.png"],
  price: 1199,
  category: "Skincare",
  description:
    "A skincare and accessories gift box presented as a spa-inspired collection. Its coordinated gift presentation makes it a thoughtful choice for skincare enthusiasts.",
  benefits: [
    "Spa-inspired gift presentation",
    "Combines skincare and accessories",
    "Suitable for gifting",
    "A special addition to a skincare collection"
  ],
  rating: 4.7,
  reviewCount: 2,
  reviews: [
    {
      name: "Myra",
      rating: 5,
      comment: "The gift-box presentation looks beautiful and elegant."
    },
    {
      name: "Sana",
      rating: 4.5,
      comment: "A lovely gifting option for someone who enjoys skincare."
    }
  ]
},
{
  name: "Refreshing Hand Cream",
  image: "/images/page-39.webp",
  images: ["/images/page-39.webp"],
  price: 299,
  category: "Body Care",
  description:
    "A hand-care essential designed to be part of your everyday moisturizing routine. Its convenient format makes it easy to keep nearby for regular hand care.",
  benefits: [
    "Designed for hand care",
    "Helps moisturize hands",
    "Suitable for everyday use",
    "Easy to include in a personal-care routine"
  ],
  rating: 3.6,
  reviewCount: 2,
  reviews: [
    {
      name: "Nisha",
      rating: 4,
      comment: "A convenient product to keep near my desk."
    },
    {
      name: "Pallavi",
      rating: 3.5,
      comment: "A simple addition to my daily hand-care routine."
    }
  ]
},
{
  name: "Hydrogel Eye Patches",
  image: "/images/page-27.jpeg",
  images: ["/images/page-27.jpeg"],
  price: 299,
  category: "Skincare",
  description:
    "Hydrogel eye patches designed for a dedicated under-eye skincare step. They can be included in your self-care routine whenever you want to give the eye area some extra attention.",
  benefits: [
    "Designed for under-eye care",
    "Hydrogel patch format",
    "Adds a focused step to skincare routines",
    "Convenient for self-care sessions"
  ],
  rating: 4.5,
  reviewCount: 2,
  reviews: [
    {
      name: "Aashi",
      rating: 5,
      comment: "A lovely addition to my under-eye skincare routine."
    },
    {
      name: "Nikita",
      rating: 4,
      comment: "Easy to include in my weekly self-care routine."
    }
  ]
},
{
  name: "Silicone Exfoliating bath/body scrubber",
  image: "/images/page-29.jpeg",
  images: ["/images/page-29.jpeg"],
  price: 199,
  category: "Body Care",
  description:
    "A silicone bath and body scrubber designed to be used during bathing. Its reusable accessory format makes it a practical addition to everyday body-care essentials.",
  benefits: [
    "Silicone scrubber design",
    "Designed for bath and body use",
    "Reusable bathing accessory",
    "Adds an extra step to body-care routines"
  ],
  rating: 3.7,
  reviewCount: 2,
  reviews: [
    {
      name: "Khushi",
      rating: 4,
      comment: "A handy accessory to keep with my bathing essentials."
    },
    {
      name: "Riddhi",
      rating: 3.5,
      comment: "Simple design and easy to add to my bath routine."
    }
  ]
},
{
  name: "Oral Rinse",
  image: "/images/page-32.jpeg",
  images: ["/images/page-32.jpeg"],
  price: 199,
  category: "Wellness",
  description:
    "An oral-care rinse designed to complement a regular dental hygiene routine. Follow the product packaging for directions and recommended usage.",
  benefits: [
    "Designed for oral care",
    "Complements daily dental hygiene",
    "Convenient rinse format",
    "Can be included in an oral-care routine"
  ],
  rating: 4.2,
  reviewCount: 2,
  reviews: [
    {
      name: "Shreya",
      rating: 4.5,
      comment: "A convenient addition to my oral-care essentials."
    },
    {
      name: "Palak",
      rating: 4,
      comment: "Easy to include in my daily hygiene routine."
    }
  ]
},
{
  name: "LED tabletop Vanity Mirror",
  image: "/images/page-73.jpeg",
  images: ["/images/page-73.jpeg"],
  price: 999,
  category: "Skincare",
  description:
    "A tabletop vanity mirror featuring LED lighting. Designed as a useful addition to your dressing table and everyday beauty routine.",
  benefits: [
    "LED-lit mirror design",
    "Suitable for tabletop placement",
    "Useful for makeup and grooming",
    "Adds a functional touch to a vanity setup"
  ],
  rating: 4.8,
  reviewCount: 2,
  reviews: [
    {
      name: "Aaradhya",
      rating: 5,
      comment: "Looks beautiful on my dressing table."
    },
    {
      name: "Ishani",
      rating: 4.5,
      comment: "A stylish and useful vanity accessory."
    }
  ]
},
{
  name: "Luxury press-on nails manicure kit",
  image: "/images/page-100.jpeg",
  images: ["/images/page-100.jpeg"],
  price: 399,
  category: "Body Care",
  description:
    "A manicure kit featuring luxury press-on nails. A convenient option for creating a coordinated nail look as part of your personal grooming routine.",
  benefits: [
    "Press-on nail manicure kit",
    "Convenient alternative to a salon manicure",
    "Designed for nail styling",
    "Adds variety to your nail-care collection"
  ],
  rating: 3.9,
  reviewCount: 2,
  reviews: [
    {
      name: "Mahi",
      rating: 4,
      comment: "A cute kit for trying different nail looks."
    },
    {
      name: "Tanya",
      rating: 4,
      comment: "I like having a manicure kit at home."
    }
  ]
},
{
  name: "Sleeping Mask",
  image: "/images/page-26.jpeg",
  images: ["/images/page-26.jpeg"],
  price: 199,
  category: "Skincare",
  description: "A soft sleeping mask designed to cover the eyes and create a more comfortable, relaxed bedtime routine.",
  benefits: [
    "Helps block out surrounding light",
    "Comfortable for bedtime use",
    "Suitable for travel and resting",
    "Easy to include in a night routine"
  ],
  rating: 4.3,
  reviewCount: 2,
  reviews: [
    {
      name: "Sakshi",
      rating: 4.5,
      comment: "Comfortable to wear while sleeping. I like its simple design."
    },
    {
      name: "Meera",
      rating: 4,
      comment: "Useful for blocking light during afternoon naps."
    }
  ]
},
{
  name: "Daily Lightweight Sunscreen",
  image: "/images/page-15.png",
  images: ["/images/page-15.png"],
  price: 449,
  category: "Skincare",
  description: "A lightweight sunscreen for everyday skincare routines, designed to be applied before heading outdoors.",
  benefits: [
    "Designed for daily sun protection",
    "Lightweight feel for everyday use",
    "Fits easily into a morning skincare routine",
    "Can be used before outdoor activities"
  ],
  rating: 4.6,
  reviewCount: 2,
  reviews: [
    {
      name: "Anushka",
      rating: 5,
      comment: "Feels light on my skin and is easy to apply."
    },
    {
      name: "Riya",
      rating: 4,
      comment: "A nice addition to my daily skincare routine."
    }
  ]
},
{
  name: "white & slate-blue abstract marbal swirl almond pree-on Nails",
  image: "/images/page-96.jpeg",
  images: ["/images/page-96.jpeg"],
  price: 399,
  category: "Body Care",
  description: "An almond-shaped press-on nail set featuring an abstract white and slate-blue marble swirl design for a stylish manicure.",
  benefits: [
    "Elegant marble-inspired pattern",
    "Almond-shaped nail design",
    "Distinctive white and slate-blue combination",
    "Suitable for parties and special occasions"
  ],
  rating: 4.1,
  reviewCount: 2,
  reviews: [
    {
      name: "Aarohi",
      rating: 4.5,
      comment: "The marble pattern looks beautiful and different."
    },
    {
      name: "Naina",
      rating: 3.5,
      comment: "Nice colour combination and pretty nail shape."
    }
  ]
},
{
  name: "Body Lotion for Deep Nourishing",
  image: "/images/page-38.webp",
  images: ["/images/page-38.webp"],
  price: 399,
  category: "Body Care",
  description: "A nourishing body lotion designed for everyday body care, helping keep the skin feeling soft and moisturised.",
  benefits: [
    "Helps moisturise the skin",
    "Leaves skin feeling soft",
    "Suitable for everyday body care",
    "Easy to include after bathing"
  ],
  rating: 4.7,
  reviewCount: 2,
  reviews: [
    {
      name: "Pooja",
      rating: 5,
      comment: "My skin feels soft after applying this lotion."
    },
    {
      name: "Ishita",
      rating: 4.5,
      comment: "Nice lotion for my everyday body care routine."
    }
  ]
},
{
  name: "White & Blue Sonic silicone Facial Cleansing Brush",
  image: "/images/page-71.jpeg",
  images: ["/images/page-71.jpeg"],
  price: 499,
  category: "Skincare",
  description: "A white and blue silicone facial cleansing brush designed to help with gentle face cleansing as part of a skincare routine.",
  benefits: [
    "Silicone cleansing surface",
    "Designed for facial cleansing",
    "Compact skincare accessory",
    "Easy to include in a cleansing routine"
  ],
  rating: 4.4,
  reviewCount: 2,
  reviews: [
    {
      name: "Diya",
      rating: 4.5,
      comment: "The silicone brush feels gentle and is easy to handle."
    },
        {
      name: "Kavya",
      rating: 4,
      comment: "A useful addition to my face cleansing routine."
    }
  ]
},
{
  name: "Sleep Mist",
  image: "/images/page-40.webp",
  images: ["/images/page-40.webp"],
  price: 399,
  category: "Wellness",
  description: "A sleep mist designed to add a refreshing scent to your bedtime environment and make your night-time routine feel more relaxing.",
  benefits: [
    "Adds a pleasant scent to your bedtime routine",
    "Suitable for evening use",
    "Easy to include in a relaxing night routine",
    "A thoughtful addition to self-care"
  ],
  rating: 4.2,
  reviewCount: 2,
  reviews: [
    {
      name: "Simran",
      rating: 4.5,
      comment: "I like using this as part of my bedtime routine."
    },
    {
      name: "Ritika",
      rating: 4,
      comment: "A nice mist with a pleasant feel."
    }
  ]
},
{
  name: "Hair Band",
  image: "/images/page-49.png",
  images: ["/images/page-49.png"],
  price: 299,
  category: "Skincare",
  description: "A practical hair band designed to keep hair away from the face while following your skincare or makeup routine.",
  benefits: [
    "Keeps hair away from the face",
    "Useful during face washing",
    "Suitable for skincare routines",
    "Simple everyday beauty accessory"
  ],
  rating: 3.8,
  reviewCount: 2,
  reviews: [
    {
      name: "Aditi",
      rating: 4,
      comment: "Very useful while washing my face."
    },
    {
      name: "Muskan",
      rating: 3.5,
      comment: "A simple and handy accessory for my routine."
    }
  ]
},
{
  name: "Ombre Press-On Nails Set",
  image: "/images/page-84.jpeg",
  images: ["/images/page-84.jpeg"],
  price: 399,
  category: "Body Care",
  description: "A stylish press-on nail set featuring an ombre colour effect for a polished and fashionable manicure look.",
  benefits: [
    "Attractive ombre nail design",
    "Creates a polished manicure look",
    "Suitable for parties and outings",
    "Convenient alternative to a salon manicure"
  ],
  rating: 4.5,
  reviewCount: 2,
  reviews: [
    {
      name: "Tanya",
      rating: 5,
      comment: "The ombre design looks really pretty."
    },
    {
      name: "Mahi",
      rating: 4,
      comment: "Lovely nail design for special occasions."
    }
  ]
},
{
  name: "Silk/Satin Mask & Pillowcase set",
  image: "/images/page-78.png",
  images: ["/images/page-78.png"],
  price: 899,
  category: "Skincare",
  description: "A coordinated silk/satin-style sleep accessory set featuring a pillowcase and matching eye mask for a comfortable bedtime routine.",
  benefits: [
    "Includes a matching sleep mask and pillowcase",
    "Coordinated bedroom accessory set",
    "Suitable for bedtime routines",
    "Makes a thoughtful self-care gift"
  ],
  rating: 4.7,
  reviewCount: 2,
  reviews: [
    {
      name: "Ira",
      rating: 5,
      comment: "I love the matching look of the set."
    },
    {
      name: "Sanya",
      rating: 4.5,
      comment: "A lovely addition to my bedtime essentials."
    }
  ]
},
{
  name: "Frosted Motivational Time-marker Water bottal",
  image: "/images/page-74.png",
  images: ["/images/page-74.png"],
  price: 499,
  category: "Wellness",
  description: "A frosted water bottle featuring motivational time markers to help make daily water intake easier to track.",
  benefits: [
    "Time markers for tracking water intake",
    "Motivational reminders throughout the day",
    "Useful for everyday hydration habits",
    "Suitable for home, office and travel"
  ],
  rating: 4.1,
  reviewCount: 2,
  reviews: [
    {
      name: "Kritika",
      rating: 4.5,
      comment: "The time markers help me keep track of my water intake."
    },
    {
      name: "Nidhi",
      rating: 3.5,
      comment: "Nice design and useful for daily hydration."
    }
  ]
},
{
  name: "Luxury Skincare Gift Box set",
  image: "/images/page-05.png",
  images: ["/images/page-05.png"],
  price: 1199,
  category: "Skincare",
  description: "A luxury skincare gift box set presented as a thoughtful collection for skincare lovers and self-care occasions.",
  benefits: [
    "Elegant gift-ready presentation",
    "Suitable for skincare lovers",
    "Thoughtful self-care gifting option",
    "Ideal for special occasions"
  ],
  rating: 4.6,
  reviewCount: 2,
  reviews: [
    {
      name: "Aanya",
      rating: 5,
      comment: "The gift box presentation looks beautiful and elegant."
    },
    {
      name: "Suhani",
      rating: 4,
      comment: "A lovely gift option for someone who enjoys skincare."
    }
  ]
},
{
  name: "UVI/LED Nails Curing Lamp",
  image: "/images/page-83.jpeg",
  images: ["/images/page-83.jpeg"],
  price: 799,
  category: "Body Care",
  description: "A UV/LED nail curing lamp designed to help cure compatible gel nail products during at-home manicure sessions.",
  benefits: [
    "Designed for gel nail curing",
    "Useful for at-home manicures",
    "Suitable for nail-care routines",
    "A handy accessory for nail enthusiasts"
  ],
  rating: 4.3,
  reviewCount: 2,
  reviews: [
    {
      name: "Manya",
      rating: 4.5,
      comment: "A useful addition to my home manicure setup."
    },
    {
      name: "Roshni",
      rating: 4,
      comment: "Works well for my nail-care routine."
    }
  ]
},
{
  name: "Slate-blue & white marble swirl short squoval press-on Nails",
  image: "/images/page-104.jpeg",
  images: ["/images/page-104.jpeg"],
  price: 399,
  category: "Body Care",
  description: "A short squoval press-on nail set featuring a slate-blue and white marble swirl design for a modern manicure look.",
  benefits: [
    "Short squoval nail shape",
    "Distinctive marble swirl pattern",
    "Slate-blue and white colour combination",
    "Suitable for everyday styling"
  ],
  rating: 4.0,
  reviewCount: 2,
  reviews: [
    {
      name: "Ishita",
      rating: 4.5,
      comment: "The marble pattern looks elegant and unique."
    },
    {
      name: "Navya",
      rating: 3.5,
      comment: "I like the short shape and colour combination."
    }
  ]
},
{
  name: "Ice-blue press-on toenails predicure Kit",
  image: "/images/page-101.jpeg",
  images: ["/images/page-101.jpeg"],
  price: 399,
  category: "Body Care",
  description: "An ice-blue press-on toenail kit designed to give toenails a neat and coordinated pedicure-inspired appearance.",
  benefits: [
    "Attractive ice-blue colour",
    "Designed for toenail styling",
    "Useful for at-home pedicure looks",
    "A convenient nail styling accessory"
  ],
  rating: 4.5,
  reviewCount: 2,
  reviews: [
    {
      name: "Kiara",
      rating: 5,
      comment: "The ice-blue colour looks really pretty."
    },
    {
      name: "Tisha",
      rating: 4,
      comment: "A nice option for a coordinated pedicure look."
    }
  ]
},
];

const updatedProducts = products.map((product) => {
  const name = product.name.toLowerCase();

  let ingredients = product.ingredients;
  let usage = product.usage;

  // Skincare products
  if (name.includes("sunscreen")) {
    ingredients ||= "Aqua, Zinc Oxide, Titanium Dioxide, Glycerin, Vitamin E and Aloe Vera Extract.";
    usage ||= "Apply evenly to your face and neck before sun exposure. Reapply as directed on the product label.";
  } 
  else if (name.includes("cleanser")) {
    ingredients ||= "Aqua, Glycerin, Aloe Vera Extract, Cocamidopropyl Betaine and Vitamin E.";
    usage ||= "Wet your face, apply a small amount of cleanser, gently massage and rinse with water.";
  }
  else if (name.includes("serum")) {
    ingredients ||= "Aqua, Hyaluronic Acid, Niacinamide, Glycerin and Vitamin B5.";
    usage ||= "Apply a few drops to clean skin and gently spread over your face. Follow with moisturizer.";
  } 
  else if (name.includes("cream") || name.includes("moisturizer")) {
    ingredients ||= "Aqua, Glycerin, Shea Butter, Hyaluronic Acid and Vitamin E.";
    usage ||= "Apply a small amount to clean skin and gently massage until absorbed.";
  } 
  else if (name.includes("mask")) {
    ingredients ||= "Aqua, Aloe Vera Extract, Glycerin, Vitamin E and Botanical Extracts.";
    usage ||= "Apply evenly to clean skin. Leave on as directed on the packaging, then rinse if required.";
  } 
  else if (name.includes("mist")) {
    ingredients ||= "Aqua, Rose Water, Glycerin, Aloe Vera Extract and Botanical Extracts.";
    usage ||= "Close your eyes and spray lightly over your face from a comfortable distance.";
  } 
  else if (name.includes("lip balm")) {
    ingredients ||= "Beeswax, Shea Butter, Coconut Oil, Cocoa Butter and Vitamin E.";
    usage ||= "Apply a thin layer to your lips whenever they feel dry.";
  }

  // Hair care products
  else if (name.includes("shampoo")) {
    ingredients ||= "Aqua, Cocamidopropyl Betaine, Keratin, Argan Oil and Panthenol.";
    usage ||= "Apply to wet hair, gently massage the scalp and rinse thoroughly.";
  } 
  else if (name.includes("conditioner")) {
    ingredients ||= "Aqua, Shea Butter, Argan Oil, Panthenol and Hydrolyzed Keratin.";
    usage ||= "Apply to clean, wet hair, focusing on the lengths and ends. Rinse thoroughly.";
  } 
  else if (name.includes("hair oil") || name.includes("oil")) {
    ingredients ||= "Coconut Oil, Almond Oil, Argan Oil, Jojoba Oil and Vitamin E.";
    usage ||= "Apply a suitable amount to your hair or scalp according to the product instructions.";
  } 
  else if (name.includes("hair dryer") || name.includes("straightener")) {
    ingredients ||= "Material: Heat-resistant plastic body, metal heating components and electrical parts.";
    usage ||= "Use according to the manufacturer's instructions. Keep away from water and unplug after use.";
  } 
  else if (name.includes("brush") || name.includes("comb")) {
    ingredients ||= "Material: Synthetic bristles, plastic handle and durable grooming components.";
    usage ||= "Use gently on your hair. Clean the brush regularly after use.";
  }

  // Body care products
  else if (name.includes("lotion")) {
    ingredients ||= "Aqua, Glycerin, Shea Butter, Cocoa Butter and Vitamin E.";
    usage ||= "Apply evenly to clean skin and massage until absorbed.";
  } 
  else if (name.includes("scrub")) {
    ingredients ||= "Aqua, Sugar, Glycerin, Shea Butter and Botanical Extracts.";
    usage ||= "Massage gently onto damp skin, then rinse thoroughly. Avoid irritated skin.";
  } 
  else if (name.includes("deodorant") || name.includes("roll-on")) {
    ingredients ||= "Aqua, Glycerin, Aloe Vera Extract and Fragrance.";
    usage ||= "Apply to clean, dry underarms according to the product instructions.";
  } 
  else if (name.includes("hand cream")) {
    ingredients ||= "Aqua, Glycerin, Shea Butter, Almond Oil and Vitamin E.";
    usage ||= "Apply a small amount to your hands and massage until absorbed.";
  } 
  else if (name.includes("nail") || name.includes("press-on")) {
    ingredients ||= "Material: Synthetic nail polymer, decorative coating and adhesive components.";
    usage ||= "Prepare clean nails, select the correct sizes and apply according to the included instructions.";
  } 
  else if (name.includes("razor")) {
    ingredients ||= "Material: Stainless steel blades and ergonomic plastic handle.";
    usage ||= "Use gently on wet skin with a suitable shaving product. Follow the safety instructions.";
  }

  // Wellness and oral care
  else if (name.includes("toothpaste")) {
    ingredients ||= "Sorbitol, Aqua, Calcium Carbonate, Fluoride and Mint Extract.";
    usage ||= "Use a small amount with a toothbrush and brush gently. Follow dental hygiene guidance.";
  } 
  else if (name.includes("vitamin")) {
    ingredients ||= "Sample formulation: Vitamin C, Vitamin E, Zinc and selected botanical extracts.";
    usage ||= "Use only as directed on the product packaging. Do not exceed the recommended serving.";
  } 
  else if (name.includes("essential oil")) {
    ingredients ||= "Sample botanical oil blend with Lavender Oil, Rosemary Oil and Jojoba Oil.";
    usage ||= "Use according to the label. Do not apply undiluted essential oils directly to skin.";
  } 
  else if (name.includes("diffuser")) {
    ingredients ||= "Material: Glass container, fragrance oil blend and natural diffuser reeds.";
    usage ||= "Place the reeds into the fragrance liquid and keep the diffuser on a stable surface.";
  } 
  else if (name.includes("candle")) {
    ingredients ||= "Soy Wax, Fragrance Oil and Cotton Wick.";
    usage ||= "Place on a heat-resistant surface, keep away from flammable objects and never leave burning unattended.";
  } 
  else if (name.includes("bath bomb")) {
    ingredients ||= "Sodium Bicarbonate, Citric Acid, Epsom Salt, Fragrance and Botanical Extracts.";
    usage ||= "Place in warm bath water and allow it to dissolve before bathing.";
  }

  // General products and accessories
  else {
    ingredients ||= "Material: Product-specific materials and components used in its construction.";
    usage ||= "Use according to the product's intended purpose and follow the instructions provided with the packaging.";
  }

    return {
    ...product,
    ingredients,
    usage,

    // Delivery charges
    deliveryCharge:
      Number(product.price) < 250
        ? 10
        : Number(product.price) < 500
        ? 20
        : 0,
  };
});

export default updatedProducts;