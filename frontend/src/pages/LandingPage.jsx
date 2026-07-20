import { useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import PortfolioPreview from "../components/PortfolioPreview/PortfolioPreview";
import SegmentCards from "../components/SegmentCards/SegmentCards";
import DashboardPreview from "../components/DashboardPreview/DashboardPreview";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Footer from "../components/Footer/Footer";

import LoginModal from "../components/LoginModal/LoginModal";
import SignupModal from "../components/SignupModal/SignupModal";

function LandingPage() {

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  return (
    <>
      <Navbar
        openLogin={() => setShowLogin(true)}
        openSignup={() => setShowSignup(true)}
      />

      <Hero
        openSignup={() => setShowSignup(true)}
      />

      <PortfolioPreview />

      <SegmentCards />

      <DashboardPreview />

      <HowItWorks />

      <Footer
        openSignup={() => setShowSignup(true)}
      />

      {showLogin && (
        <LoginModal
          closeModal={() => setShowLogin(false)}
          openSignup={() => {
            setShowLogin(false);
            setShowSignup(true);
          }}
        />
      )}

      {showSignup && (
        <SignupModal
          closeModal={() => setShowSignup(false)}
          openLogin={() => {
            setShowSignup(false);
            setShowLogin(true);
          }}
        />
      )}
    </>
  );
}

export default LandingPage;