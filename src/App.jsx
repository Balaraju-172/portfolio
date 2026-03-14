import './index.css';
import StarBackground from './components/StarBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SocialLinks from './components/SocialLinks';
import SkillsSection from './components/SkillsSection';
import GitHubStats from './components/GitHubStats';
import SupportSection from './components/SupportSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen">
      {/* Fixed star background */}
      <StarBackground />

      {/* Content */}
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SocialLinks />
          <SkillsSection />
          <GitHubStats />
          <SupportSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
