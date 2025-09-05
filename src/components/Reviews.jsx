import { motion } from "framer-motion";

export default function Reviews() {
  const reviews = [
    { name: "Aleeza", text: "TaskFlow made my work so much easier!" },
    { name: "Multazim", text: "Collaboration has never been smoother." },
    { name: "Zara", text: "Best productivity app I've ever used." },
  ];

  return (
    <motion.section 
      className="reviews"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <h2>User Reviews</h2>
      <div className="review-list">
        {reviews.map((r, i) => (
          <motion.div 
            className="review-card"
            key={i}
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.3 }}
          >
            <p>"{r.text}"</p>
            <h4>- {r.name}</h4>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
