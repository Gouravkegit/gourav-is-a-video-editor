import { motion } from "motion/react";
import { Mail, Phone, Instagram, Twitter, Linkedin } from "lucide-react";

const socialLinks = [
  { icon: Instagram, label: "Instagram", url: "#", gradient: "from-purple-500 to-pink-500" },
  { icon: Twitter, label: "Twitter", url: "#", gradient: "from-blue-400 to-blue-600" },
  { icon: Linkedin, label: "LinkedIn", url: "#", gradient: "from-blue-600 to-blue-800" }
];

export function Contact() {
  return (
    <section className="bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">Let's Work Together</h2>
          <p className="text-gray-700">Have a project in mind? Get in touch and let's create something amazing.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-white/70 p-8 backdrop-blur-sm md:p-12"
        >
          <h3 className="mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-center text-2xl text-transparent">Contact Information</h3>

          <div className="mb-8 space-y-6">
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ x: 10 }}
            >
              <motion.div
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <Mail className="h-6 w-6 text-white" />
              </motion.div>
              <div>
                <p className="mb-1 text-sm text-gray-600">Email</p>
                <a href="mailto:contact@videoeditor.com" className="text-lg text-gray-800 transition-colors hover:text-purple-600">contact@videoeditor.com</a>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ x: 10 }}
            >
              <motion.div
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-blue-500 shadow-lg"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <Phone className="h-6 w-6 text-white" />
              </motion.div>
              <div>
                <p className="mb-1 text-sm text-gray-600">Phone</p>
                <a href="tel:+918986712275" className="text-lg text-gray-800 transition-colors hover:text-purple-600">+91 8986712275</a>
              </div>
            </motion.div>
          </div>

          <div className="border-t border-purple-200 pt-8">
            <motion.p
              className="mb-4 text-center text-sm text-gray-600"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Follow me on social media
            </motion.p>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${social.gradient} shadow-lg`}
                  aria-label={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                    boxShadow: "0 15px 30px rgba(168, 85, 247, 0.4)",
                    transition: { duration: 0.5 }
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="h-6 w-6 text-white" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
