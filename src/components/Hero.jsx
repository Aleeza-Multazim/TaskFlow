import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section 
      className="hero"
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h1>TaskFlow</h1>
      <p>Organize your tasks, boost your productivity.</p>
      <button className="btn">Get Started</button>
    </motion.section>
  );
}
