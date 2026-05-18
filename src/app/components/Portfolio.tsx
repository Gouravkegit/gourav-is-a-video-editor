import { motion } from "motion/react";
import { Play } from "lucide-react";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  duration: string;
}

interface PortfolioProps {
  items: PortfolioItem[];
}

export function Portfolio({ items }: PortfolioProps) {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Featured Work</h2>
          <p className="text-gray-600">A selection of my recent projects</p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative overflow-hidden rounded-lg"
            >
              <div className="aspect-video relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 shadow-lg">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-pink-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Play className="h-8 w-8 text-purple-600" fill="currentColor" />
                    </motion.div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white/95 to-transparent p-4">
                  <span className="text-xs uppercase tracking-wider text-purple-600">{item.category}</span>
                  <h3 className="text-lg text-gray-800">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.duration}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
