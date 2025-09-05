import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer 
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <p>© 2025 TaskFlow. All rights reserved.</p>
    </motion.footer>
  );
}
