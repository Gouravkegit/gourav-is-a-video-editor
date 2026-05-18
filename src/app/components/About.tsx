import { motion } from "motion/react";
import { Award, Users, Video } from "lucide-react";

interface AboutProps {
  profileImage: string;
}

const stats = [
  { icon: Video, value: "500+", label: "Projects Completed" },
  { icon: Users, value: "200+", label: "Happy Clients" },
  { icon: Award, value: "15+", label: "Awards Won" }
];

export function About({ profileImage }: AboutProps) {
  return (
    <section className="bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">About Me</h2>
            <p className="mb-4 text-gray-600">
              With over a decade of experience in video editing, I've had the privilege of working
              with brands, filmmakers, and content creators across the globe. My passion lies in
              transforming raw footage into captivating stories that resonate with audiences.
            </p>
            <p className="mb-8 text-gray-600">
              I specialize in narrative-driven editing, bringing technical expertise and creative
              vision to every project. Whether it's a commercial, documentary, or short film,
              I approach each piece with fresh eyes and meticulous attention to detail.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{
                    y: -5,
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(168, 85, 247, 0.3)",
                    transition: { duration: 0.3 }
                  }}
                  className="rounded-xl bg-white/70 p-4 text-center shadow-lg backdrop-blur-sm"
                >
                  <motion.div
                    className="mb-2 flex justify-center"
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.2,
                      ease: "easeInOut"
                    }}
                  >
                    <stat.icon className="h-8 w-8 text-purple-600" />
                  </motion.div>
                  <motion.div
                    className="mb-1 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-3xl text-transparent"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 200 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              className="aspect-square overflow-hidden rounded-3xl shadow-2xl"
              whileHover={{ scale: 1.02, rotate: 2 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={profileImage}
                alt="Video editor workspace"
                className="h-full w-full object-cover"
              />
            </motion.div>
            <motion.div
              className="absolute -bottom-6 -right-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 p-6 text-white shadow-2xl"
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <p className="mb-1 text-sm uppercase tracking-wider text-purple-100">Experience</p>
              <p className="text-3xl">10+ Years</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
