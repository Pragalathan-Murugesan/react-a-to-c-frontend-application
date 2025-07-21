import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { TruckIcon, ShoppingCartIcon, UsersIcon } from "@heroicons/react/24/outline";
import styles from "../styles/LandingPage.module.css";
import fruits from '../assets/fresh-fruit.jpg';
import milk from '../assets/farm-milk.jpg';
// import fruits from '../assets/fresh-fruit.jpg';

const flowSteps = [
  { title: "Join FarmConnect", desc: "Create your profile as a farmer, buyer, or delivery partner." },
  { title: "List or Browse Produce", desc: "Farmers list products, buyers browse fresh local options." },
  { title: "Place & Fulfill Orders", desc: "Buyers place orders, farmers prepare for delivery." },
  { title: "Get Paid & Grow", desc: "Complete the delivery and get paid securely." }
];
 
// const farmImages = [

//   "https://images.unsplash.com/photo-1542838132-92c53300491e",
// ];


const LandingPage: React.FC = () => {
  const farmImages: string[] = ["https://images.unsplash.com/photo-1542838132-92c53300491e", fruits,milk];
  const controls = useAnimation();
  const [flowRef, inView] = useInView({ triggerOnce: true, rootMargin: "-100px" });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <div className={styles.landingPage}>
      {/* Header */}
      <header className={styles.header}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className={styles.logo}>
          🌾 FarmConnect
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className={styles.loginButtons}>
          <button>Login</button>
          <button className={styles.signup}>Sign Up</button>
        </motion.div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }}
          className={styles.heroContent}
        >
          <h1>Connecting Farmers Directly to Consumers</h1>
          <p>Fresh produce. Fair prices. Real connection.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={styles.ctaBtn}>
            Get Started
          </motion.button>
        </motion.div>
      </section>

      {/* Farm Imagery Section */}
      <section className={styles.farmShowcase}>
        {farmImages.map((src, index) => (
          <motion.img
            key={index}
            src={src}
            alt={`Farm showcase ${index + 1}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1, transition: { delay: index * 0.2 } }}
            viewport={{ once: true }}
            className={styles.farmImage}
          />
        ))}
      </section>

      {/* Flow Steps */}
      <section className={styles.flowSection} ref={flowRef}>
        <h2>How It Works</h2>
        <div className={styles.flowSteps}>
          {flowSteps.map((step, index) => (
            <motion.div
              key={index}
              className={styles.step}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: inView ? 1 : 0,
                y: inView ? 0 : 20,
                scale: activeStep === index ? 1.05 : 1,
                transition: { duration: 0.4 }
              }}
              whileHover={{ scale: 1.05 }}
              onMouseEnter={() => setActiveStep(index)}
            >
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              {index < flowSteps.length - 1 && (
                <motion.div className={styles.arrow} animate={{ opacity: index === activeStep ? 1 : 0.7 }}>
                  ↓
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Join Us Section */}
      <motion.section
        className={styles.joinSection}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
        viewport={{ once: true }}
      >
        <h2>Join the FarmConnect Movement</h2>
        <p>Whether you're growing, buying, or delivering — we welcome you.</p>
        <div className={styles.roles}>
          {[
            {
              icon: <UsersIcon className={styles.roleIcon} />,
              title: "Farmer",
              desc: "Reach consumers directly and get fair prices."
            },
            {
              icon: <ShoppingCartIcon className={styles.roleIcon} />,
              title: "Buyer",
              desc: "Support local and get the freshest produce."
            },
            {
              icon: <TruckIcon className={styles.roleIcon} />,
              title: "Delivery",
              desc: "Deliver farm-to-table freshness and earn with every order."
            }
          ].map(({ icon, title, desc }, i) => (
            <motion.div
              key={i}
              className={styles.roleCard}
              whileHover={{ y: -5, boxShadow: "0 8px 24px rgba(46,125,50,0.2)" }}
            >
              {icon}
              <h3>{title}</h3>
              <p>{desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© 2025 FarmConnect. Empowering Local Agriculture.</p>
        <form className={styles.contactForm}>
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required />
          <motion.button 
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={styles.submitBtn}
          >
            Send Message
          </motion.button>
        </form>
      </footer>
    </div>
  );
};

export default LandingPage;
