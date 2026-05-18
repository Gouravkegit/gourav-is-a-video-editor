import { motion } from "motion/react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Portfolio } from "./components/Portfolio";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Contact } from "./components/Contact";

const portfolioItems = [
  {
    id: 1,
    title: "Tech Startup Launch",
    category: "Commercial",
    thumbnail: "https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    duration: "2:30"
  },
  {
    id: 2,
    title: "Behind the Scenes",
    category: "Documentary",
    thumbnail: "https://images.unsplash.com/photo-1632187981988-40f3cbaeef5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    duration: "15:45"
  },
  {
    id: 3,
    title: "Fashion Collection 2026",
    category: "Fashion Film",
    thumbnail: "https://images.unsplash.com/photo-1496559249665-c7e2874707ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    duration: "3:15"
  },
  {
    id: 4,
    title: "Urban Exploration",
    category: "Short Film",
    thumbnail: "https://images.unsplash.com/photo-1594394489098-74ac04c0fc2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    duration: "8:20"
  },
  {
    id: 5,
    title: "Brand Campaign",
    category: "Commercial",
    thumbnail: "https://images.unsplash.com/photo-1485662543942-9ab24cc0acf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    duration: "1:45"
  },
  {
    id: 6,
    title: "Music Video",
    category: "Music",
    thumbnail: "https://images.unsplash.com/photo-1553166272-e69910ab5ae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    duration: "4:05"
  }
];

export default function App() {
  return (
    <div className="min-h-screen scroll-smooth">
      <Navigation />

      <Hero backgroundImage="https://images.unsplash.com/photo-1625690303837-654c9666d2d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" />

      <div id="work">
        <Portfolio items={portfolioItems} />
      </div>

      <div id="services">
        <Services />
      </div>

      <div id="about">
        <About profileImage="https://images.unsplash.com/photo-1497015289639-54688650d173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" />
      </div>

      <div id="contact">
        <Contact />
      </div>

      <motion.footer
        className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 py-6 text-center text-sm text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.p
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          &copy; 2026 Video Editor Portfolio. All rights reserved.
        </motion.p>
      </motion.footer>
    </div>
  );
}