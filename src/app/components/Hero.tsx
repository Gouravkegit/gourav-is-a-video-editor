import { motion } from "motion/react";
import { Play, Briefcase } from "lucide-react";
import { FloatingShapes } from "./FloatingShapes";

interface HeroProps {
  backgroundImage: string;
}

export function Hero({ backgroundImage }: HeroProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      <FloatingShapes />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ backgroundSize: "200% 200%" }}
          >
            Crafting Visual Stories
          </motion.h1>
          <motion.p
            className="mx-auto mb-8 max-w-2xl text-xl text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Professional video editing that brings your vision to life. From concept to final cut,
            I create compelling narratives that captivate audiences.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 px-8 py-3 font-semibold text-white shadow-lg transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                y: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              <Briefcase className="h-5 w-5" />
              Hire Me
            </motion.a>
            <motion.button
              className="inline-flex items-center gap-2 rounded-full border-2 border-purple-400 bg-white/80 px-8 py-3 font-semibold text-purple-600 backdrop-blur-sm transition-all"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 1)" }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Play className="h-5 w-5" />
              </motion.div>
              View Showreel
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
