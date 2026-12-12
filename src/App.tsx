import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Blog from './components/Blog';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg font-sans text-txt">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Blog />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
