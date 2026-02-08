import { useContext } from "react";
import { PostOfficeContext } from "./context";

export const usePostOffice = () => {
  const ctx = useContext(PostOfficeContext);
  if (!ctx) {
    throw new Error(
      "usePostOffice can only be called inside of PostOfficeProvider",
    );
  }
  return ctx;
};
