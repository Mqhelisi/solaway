import React from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Nav from "./Nav";
import Footer from "./Footer";
import WhatsAppFAB from "./WhatsAppFAB";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFAB />
      <ScrollRestoration />
    </div>
  );
}
