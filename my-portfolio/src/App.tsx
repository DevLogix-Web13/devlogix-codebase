import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/NavBar/NavBar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Proj from "./components/Projects/Proj"; 
import Experience from "./components/Experience/Experience"; 
import Contact from './components/Contact/Contact';
import Success from './components/Contact/Success';

function App() {
  return (
    <Router>
      <Routes>
        {/* --- ROUTE 1: THE MAIN PORTFOLIO --- */}
        <Route path="/" element={
          <div className="relative min-h-screen w-full bg-slate-900">
            
            {/* Fixed Background Layer */}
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

            {/* Main Content Layer */}
            <Navbar />

            <main className="relative z-10">
              <section className="h-screen flex items-center justify-center pt-16">
                <Hero />
              </section>

              <About />
              <Proj />
              <Experience />
              <Contact />

              <div className="h-20" /> 
            </main>
          </div>
        } />

        {/* --- ROUTE 2: THE SUCCESS PAGE --- */}
        {/* We keep this outside the fixed BG so it has its own clean design */}
        <Route path="/success" element={<Success />} />

      </Routes>
    </Router>
  );
}

export default App;