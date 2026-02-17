import { useCallback, useState } from "react";

export const useAddBookDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDialog = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    isOpen,
    toggleDialog,
  };
};
