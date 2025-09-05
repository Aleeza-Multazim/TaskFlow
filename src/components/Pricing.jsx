import { motion } from "framer-motion";

export default function Pricing() {
  const plans = [
    { title: "Free", price: "$0", features: ["Basic task management", "1 Project", "Limited Support"] },
    { title: "Pro", price: "$9/mo", features: ["Unlimited Projects", "Collaboration Tools", "Priority Support"] },
    { title: "Enterprise", price: "$29/mo", features: ["Team Management", "Advanced Analytics", "Dedicated Support"] },
  ];

  return (
    <motion.section 
      className="pricing"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <h2>Pricing Plans</h2>
      <div className="pricing-cards">
        {plans.map((p, i) => (
          <motion.div 
            className="pricing-card"
            key={i}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
          >
            <h3>{p.title}</h3>
            <h4>{p.price}</h4>
            <ul>
              {p.features.map((f, j) => <li key={j}>{f}</li>)}
            </ul>
            <button className="btn">Choose Plan</button>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
