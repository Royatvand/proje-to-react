import type React from "react";
import Header from "../header/header";

type loa = {
  children: React.ReactNode;
};

function Layout({ children }: loa) {
  return (
    <div>
      <Header />
      {children}
    </div>
  );
}

export default Layout;