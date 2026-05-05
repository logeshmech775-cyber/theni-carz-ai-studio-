/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import CarList from "./components/CarList";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="min-h-screen bg-sepia-50 selection:bg-heritage-red selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <CarList />
        <BookingForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
