import { createContext, useContext, useState } from 'react';

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [compareItems, setCompareItems] = useState([]);

  const toggleCompare = (product) => {
    setCompareItems((prev) => {
      if (prev.some((p) => p._id === product._id)) return prev.filter((p) => p._id !== product._id);
      if (prev.length >= 3) return prev;
      return [...prev, product];
    });
  };

  return (
    <CompareContext.Provider value={{ compareItems, toggleCompare, clearCompare: () => setCompareItems([]) }}>
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => useContext(CompareContext);
