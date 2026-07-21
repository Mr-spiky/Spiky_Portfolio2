import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CommunityImpact from "@/components/CommunityImpact";
import FeaturedProjects from "@/components/FeaturedProjects";
import Skills from "@/components/Skills";
import GitHubHeatmap from "@/components/GitHubHeatmap";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="community">
        <CommunityImpact />
      </div>
      <div id="featured">
        <FeaturedProjects />
      </div>
      <div id="skills">
        <Skills />
      </div>
      <div id="github">
        <GitHubHeatmap />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
