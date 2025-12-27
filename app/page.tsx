import About from "@/src/components/About";
import Background3D from "@/src/components/Background3D";
import Contact from "@/src/components/Contact";
import Footer from "@/src/components/Footer";
import Hero from "@/src/components/Hero";
import Navbar from "@/src/components/Navbar";
import Projects from "@/src/components/Projects";
import Skills from "@/src/components/Skills";

export default function Home() {
  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      {/* Immersive Background */}
      <Background3D />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col gap-20 sm:gap-32">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>

      {/* Footer */}
      <div className="relative z-20">
        <Footer />
      </div>
    </main>
  );
}