import { motion } from "framer-motion";

export default function Features() {
  const features = [
    "Easy task management",
    "Real-time collaboration",
    "Customizable workflows",
  ];

  return (
    <motion.section 
      className="features"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <h2>Features</h2>
      <ul>
        {features.map((f, i) => (
          <motion.li 
            key={i}
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
          >
            {f}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}
