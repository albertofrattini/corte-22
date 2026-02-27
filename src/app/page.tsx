"use client";

import { I18nProvider } from "@/lib/i18n-context";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Buildings from "@/components/Buildings";
import Rooms from "@/components/Rooms";
import Welcome from "@/components/Welcome";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <I18nProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Buildings />
        <Rooms />
        <Welcome />
        <Location />
        <Contact />
      </main>
      <Footer />
    </I18nProvider>
  );
}
