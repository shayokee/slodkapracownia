import React from 'react';
import About from './components/About';
import Bestsellers from './components/Bestsellers';
import Categories from './components/Categories';
import Contact from './components/Contact';
import CustomCakes from './components/CustomCakes';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuCatalog from './components/MenuCatalog';
import OrderForm from './components/OrderForm';
import Testimonials from './components/Testimonials';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Bestsellers />
        <Categories />
        <CustomCakes />
        <MenuCatalog />
        <Gallery />
        <Testimonials />
        <OrderForm />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
