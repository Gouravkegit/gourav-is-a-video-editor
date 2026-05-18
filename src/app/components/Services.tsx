import { motion } from "motion/react";
import { Film, Scissors, Palette, Sparkles } from "lucide-react";

const services = [
  {
    icon: Film,
    title: "Commercial Editing",
    description: "High-impact commercial content that drives engagement and converts viewers into customers."
  },
  {
    icon: Scissors,
    title: "Documentary",
    description: "Compelling storytelling that captures authentic moments and weaves them into powerful narratives."
  },
  {
    icon: Palette,
    title: "Color Grading",
    description: "Professional color correction and grading to establish mood and enhance visual consistency."
  },
  {
    icon: Sparkles,
    title: "Motion Graphics",
    description: "Dynamic animations and visual effects that elevate your content to the next level."
  }
];

export function Services() {
  return (
    <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Services</h2>
          <p className="text-gray-600">Comprehensive video editing solutions tailored to your needs</p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                y: -10,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="rounded-2xl border border-purple-200 bg-white/70 p-6 backdrop-blur-sm transition-all hover:border-purple-400 hover:shadow-xl"
            >
              <motion.div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <service.icon className="h-6 w-6 text-white" />
              </motion.div>
              <h3 className="mb-2 text-xl text-gray-800">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
