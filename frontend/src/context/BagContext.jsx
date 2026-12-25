
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const BagContext = createContext();

const COUPONS = {
  FIRST10: { type: "percent", value: 10 },
  URVORA200: { type: "fixed", value: 200, minimum: 1499 },
  BEAUTY15: { type: "percent", value: 15, minimum: 999 },
  EXTRA20: { type: "eligiblePercent", value: 20 },
  GLOWB2G1: { type: "b2g1" },
};

const getDeliveryCharge = (price) => {
  const productPrice = Number(price);

  if (productPrice < 299) return 10;
  if (productPrice < 500) return 5;

  return 0;
};

const getCustomerEmail = () => {
  try {
    const user = JSON.parse(localStorage.getItem("urvoraUser"));
    return user?.email?.toLowerCase() || "guest";
  } catch {
    return "guest";
  }
};

const getOrdersStorageKey = () => {
  return `urvora-orders-${getCustomerEmail()}`;
};

export function BagProvider({ children }) {
  const [bag, setBag] = useState(() => {
    try {
      const savedBag =
        JSON.parse(localStorage.getItem("urvora-bag")) || [];

      return savedBag.map((item) => ({
        ...item,
        deliveryCharge: getDeliveryCharge(item.price),
      }));
    } catch {
      return [];
    }
  });

  const [coupon, setCoupon] = useState(() => {
    return localStorage.getItem("urvora-coupon") || "";
  });

  useEffect(() => {
    localStorage.setItem("urvora-bag", JSON.stringify(bag));
  }, [bag]);

  useEffect(() => {
    if (coupon) {
      localStorage.setItem("urvora-coupon", coupon);
    } else {
      localStorage.removeItem("urvora-coupon");
    }
  }, [coupon]);

  const subtotal = bag.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity || 1),
    0
  );

  const normalDeliveryCharges = bag.reduce(
    (total, item) =>
      total +
      getDeliveryCharge(item.price) * Number(item.quantity || 1),
    0
  );

  const deliveryCharges =
    bag.length > 4
      ? 0
      : bag.length > 2
      ? Math.ceil(normalDeliveryCharges * 0.5)
      : normalDeliveryCharges;

  const eligibleItems = bag.filter(
    (item) => item.offerEligible !== false
  );

  const eligibleSubtotal = eligibleItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity || 1),
    0
  );

  const calculateDiscount = (code) => {
    const offer = COUPONS[code];

    if (!offer || bag.length === 0) return 0;
    if (offer.minimum && subtotal < offer.minimum) return 0;

    if (offer.type === "percent") {
      return Math.round((subtotal * offer.value) / 100);
    }

    if (offer.type === "fixed") {
      return Math.min(offer.value, subtotal);
    }

    if (offer.type === "eligiblePercent") {
      return Math.round((eligibleSubtotal * offer.value) / 100);
    }

    if (offer.type === "b2g1") {
      const prices = [];

      eligibleItems.forEach((item) => {
        for (
          let i = 0;
          i < Number(item.quantity || 1);
          i++
        ) {
          prices.push(Number(item.price));
        }
      });

      prices.sort((a, b) => a - b);

      const freeItems = Math.floor(prices.length / 3);

      return prices
        .slice(0, freeItems)
        .reduce((total, price) => total + price, 0);
    }

    return 0;
  };

  const discount = useMemo(
    () => calculateDiscount(coupon),
    [coupon, bag, subtotal, eligibleSubtotal]
  );

  const totalAmount = Math.max(
    0,
    subtotal - discount + deliveryCharges
  );

  const applyCoupon = (enteredCode) => {
    const code = enteredCode.trim().toUpperCase();
    const offer = COUPONS[code];

    if (!code) {
      return {
        success: false,
        message: "Please enter a coupon code.",
      };
    }

    if (!offer) {
      return {
        success: false,
        message: "Invalid coupon code.",
      };
    }

    if (bag.length === 0) {
      return {
        success: false,
        message: "Your bag is empty.",
      };
    }

    if (
      code === "FIRST10" &&
      localStorage.getItem("urvora-has-ordered") === "true"
    ) {
      return {
        success: false,
        message: "This coupon is only valid on your first order.",
      };
    }

    if (offer.minimum && subtotal < offer.minimum) {
      return {
        success: false,
        message: `Add ₹${offer.minimum - subtotal} more to use this coupon.`,
      };
    }

    if (
      offer.type === "eligiblePercent" &&
      eligibleSubtotal <= 0
    ) {
      return {
        success: false,
        message: "No eligible products in your bag.",
      };
    }

    if (offer.type === "b2g1") {
      const quantity = eligibleItems.reduce(
        (total, item) =>
          total + Number(item.quantity || 1),
        0
      );

      if (quantity < 3) {
        return {
          success: false,
          message: "Add at least 3 eligible products to use this offer.",
        };
      }
    }

    localStorage.setItem("urvora-coupon", code);
    setCoupon(code);

    return {
      success: true,
      message: `${code} applied successfully!`,
    };
  };

  const removeCoupon = () => {
    localStorage.removeItem("urvora-coupon");
    setCoupon("");
  };

  const addToBag = (product, quantity = 1) => {
    setBag((previousBag) => {
      const existingProduct = previousBag.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousBag.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  Number(item.quantity || 1) + Number(quantity),
                deliveryCharge: getDeliveryCharge(product.price),
              }
            : item
        );
      }

      return [
        ...previousBag,
        {
          ...product,
          quantity: Number(quantity),
          deliveryCharge: getDeliveryCharge(product.price),
        },
      ];
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    setBag((previousBag) =>
      previousBag.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeFromBag = (productId) => {
    setBag((previousBag) =>
      previousBag.filter((item) => item.id !== productId)
    );
  };

  const clearBag = () => {
    setBag([]);
    setCoupon("");
    localStorage.removeItem("urvora-coupon");
  };

  // Save completed order before clearing the bag.
  const markOrderPlaced = (orderDetails = {}) => {
    const order = {
      id: `URV-${Date.now()}`,
      date: new Date().toISOString(),
      items: bag.map((item) => ({ ...item })),
      subtotal,
      discount,
      coupon,
      deliveryCharges,
      totalAmount,
      status: "Order Placed",
      ...orderDetails,
    };

    const storageKey = getOrdersStorageKey();

    let existingOrders = [];

    try {
      existingOrders =
        JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch {
      existingOrders = [];
    }

    localStorage.setItem(
      storageKey,
      JSON.stringify([order, ...existingOrders])
    );

    localStorage.setItem("urvora-has-ordered", "true");

    return order;
  };
  const getOrders = () => {
  try {
    const email = getCustomerEmail();
    const savedOrders = localStorage.getItem(`urvora-orders-${email}`);

    return savedOrders ? JSON.parse(savedOrders) : [];
  } catch {
    return [];
  }
};

  const bagCount = bag.reduce(
    (total, item) =>
      total + Number(item.quantity || 1),
    0
  );

  return (
    <BagContext.Provider
      value={{
        bag,
        addToBag,
        updateQuantity,
        removeFromBag,
        clearBag,
        bagCount,
        coupon,
        applyCoupon,
        removeCoupon,
        subtotal,
        discount,
        deliveryCharges,
        totalAmount,
        markOrderPlaced,
        getOrders,
      }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBag() {
  return useContext(BagContext);
}
