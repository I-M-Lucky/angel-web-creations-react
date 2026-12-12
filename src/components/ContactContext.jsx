import { createContext, useContext, useState } from "react";

const Ctx = createContext(null);

export function ContactProvider({ children }) {
  const [isContactOpen, setOpen] = useState(false);
  return (
    <Ctx.Provider value={{ isContactOpen, openContact: () => setOpen(true), closeContact: () => setOpen(false) }}>
      {children}
    </Ctx.Provider>
  );
}

export const useContact = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useContact must be used within ContactProvider");
  return c;
};
