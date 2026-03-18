// 1. Importing components
import Navbar from "./components/NavBar/NavBar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Proj from "./components/Projects/Proj"; 
import Experience from "./components/Experience/Experience"; 
import Contact from './components/Contact/Contact';

function App() {
  return (
    <div className="relative min-h-screen w-full bg-slate-900">
      
      {/* 2. Fixed Background Layer */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: "url('/bg-hero.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm" />
      </div>

      {/* 3. Main Content Layer */}
      <Navbar />

      <main className="relative z-10">
        
        {/* Full-screen Hero Section */}
        <section className="h-screen flex items-center justify-center pt-16">
          <Hero />
        </section>

        {/* About Section */}
        <About />

        {/* Projects Section */}
        <Proj />

        {/* Experience Section */}
        <Experience />

        {/* Contact Section */}
        <Contact />

        {/* Bottom Padding */}
        <div className="h-20" /> 
      </main>
    </div>
  );
}

export default App;