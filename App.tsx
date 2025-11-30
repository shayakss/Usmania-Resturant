
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import ContactPage from './pages/ContactPage';
import ChatWidget from './components/ChatWidget';
import GalleryPage from './pages/GalleryPage';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AboutPlaceholder = () => (
  <div className="pt-32 pb-20 container mx-auto px-4 text-center">
    <h1 className="text-4xl font-serif font-bold mb-6">Our Story</h1>
    <p className="max-w-2xl mx-auto text-gray-600 mb-8">
      Established with a passion for authentic flavors, Usmania Restaurant has been serving Quetta for decades. 
      Our mission is to provide premium quality food in a traditional environment. We source the freshest ingredients 
      from local markets to ensure every dish, from our signature Rosh to our Tandoori Fish, meets the highest standards of taste.
    </p>
    <img src="https://picsum.photos/800/400" alt="Restaurant Interior" className="mx-auto rounded-xl shadow-lg" />
  </div>
);

const ReviewsPlaceholder = () => (
    <div className="pt-32 pb-20 container mx-auto px-4 text-center">
        <h1 className="text-4xl font-serif font-bold mb-6">Customer Reviews</h1>
        <p className="text-xl text-brand-orange font-bold mb-8">4.1 Stars (2,706 Google Reviews)</p>
        <div className="max-w-3xl mx-auto grid gap-6">
            <div className="p-6 bg-white shadow rounded-lg text-left">
                <p className="font-bold text-gray-900">Arsalan K.</p>
                <p className="text-yellow-500 text-sm">★★★★★</p>
                <p className="text-gray-600 mt-2">"Best place for Mutton Rosh. The meat was so tender it fell off the bone."</p>
            </div>
             <div className="p-6 bg-white shadow rounded-lg text-left">
                <p className="font-bold text-gray-900">Fatima Z.</p>
                <p className="text-yellow-500 text-sm">★★★★☆</p>
                <p className="text-gray-600 mt-2">"Family hall is very spacious. Good for large gatherings."</p>
            </div>
        </div>
    </div>
);


const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPlaceholder />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/reviews" element={<ReviewsPlaceholder />} />
          </Routes>
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </Router>
  );
};

export default App;
