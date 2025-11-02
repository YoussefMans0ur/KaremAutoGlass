import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import HeroSection from './components/HeroSection/HeroSection';
import ChooseUsSection from './components/ChooseUsSection/ChooseUsSection';
import ServicesSection from './components/ServicesSection/ServicesSection';
import BeforeAfterSection from './components/BeforeAfterSection/BeforeAfterSection';
import ReviewsSection from './components/Reviews/ReviewsSection';
import AboutUsSection from './components/AboutUsSection/AboutUsSection';
import ContactSection from './components/ContactSection/ContactSection';
import Footer from './components/Footer/Footer';
import GallerySection from './components/GallerySection/GallerySection';
import WorkSliderSection from './components/WorkSliderSection/WorkSliderSection';

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ChooseUsSection />
      <ServicesSection />
      <BeforeAfterSection />
      <AboutUsSection />
      <ReviewsSection />
      <WorkSliderSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </>
  );
}

export default App;
