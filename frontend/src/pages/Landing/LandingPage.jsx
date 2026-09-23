import Navbar from "../../components/landing/Navbar";
import Hero from "../../components/landing/Hero";
import Features from "../../components/landing/Features";
import HowItWorks from "../../components/landing/HowItWorks";
import Security from "../../components/landing/Security";
import Footer from "../../components/landing/Footer";

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Security />
      </main>

      <Footer />
    </div>
  );
}

export default LandingPage;