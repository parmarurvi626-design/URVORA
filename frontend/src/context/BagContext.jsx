
import { createContext, useContext, useEffect, useState } from "react";

const BagContext = createContext();

export function BagProvider({ children }) {
  const [bag, setBag] = useState(() => {
    const savedBag = localStorage.getItem("urvora-bag");
    return savedBag ? JSON.parse(savedBag) : [];
  });

  useEffect(() => {
    localStorage.setItem("urvora-bag", JSON.stringify(bag));
  }, [bag]);

  const addToBag = (product, quantity = 1) => {
    setBag((previousBag) => {
      const existingProduct = previousBag.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousBag.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...previousBag, { ...product, quantity }];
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

  const clearBag = () => setBag([]);

  const bagCount = bag.reduce(
    (total, item) => total + item.quantity,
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
      }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBag() {
  return useContext(BagContext);
}
