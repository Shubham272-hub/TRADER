import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Performance from './components/Performance';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

function App() {
  return (
    <div className="min-h-screen font-poppins">
      <Hero />
      <About />
      <Services />
      <Performance />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
