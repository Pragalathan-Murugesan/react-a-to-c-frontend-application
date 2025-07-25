import React, { useEffect, useState, useRef, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import {
  Agriculture as FarmIcon,
  ShoppingCart as CartIcon,
  LocalShipping as DeliveryIcon,
  Email as PaymentIcon,
  ArrowDownward as DownArrow,
} from "@mui/icons-material";
import { Menu, MenuItem, Button } from "@mui/material";
import styles from "../styles/LandingPage.module.css";

// Image imports
import milkImage from "../assets/farm-milk.jpg";
import groceryImage from "../assets/grocery-products.jpg";
import fruitImage from "../assets/fresh-fruit.jpg";
import logo from "../assets/a-to-c_logo.png";

const LandingPage: React.FC = () => {
const [signInAnchorEl, setSignInAnchorEl] = useState<null | HTMLElement>(null);
const [signUpAnchorEl, setSignUpAnchorEl] = useState<null | HTMLElement>(null);

const isSignInMenuOpen = Boolean(signInAnchorEl);
const isSignUpMenuOpen = Boolean(signUpAnchorEl);
  const [highlightedStep, setHighlightedStep] = useState<number | null>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const [stepsInViewRef, areStepsInView] = useInView({ triggerOnce: true, rootMargin: "-100px" });

  // How it works steps
  const steps = [
    {
      title: "Join FarmConnect",
      description: "Create your profile as a farmer, buyer, or delivery partner.",
      icon: <FarmIcon className={styles.stepIcon} />,
    },
    {
      title: "List or Browse Produce",
      description: "Farmers list products, buyers browse fresh local options.",
      icon: <CartIcon className={styles.stepIcon} />,
    },
    {
      title: "Place & Fulfill Orders",
      description: "Buyers place orders, farmers prepare for delivery.",
      icon: <DeliveryIcon className={styles.stepIcon} />,
    },
    {
      title: "Get Paid & Grow",
      description: "Complete the delivery and get paid securely.",
      icon: <PaymentIcon className={styles.stepIcon} />,
    },
  ];

  // Farm image gallery
  const images = [milkImage, groceryImage, fruitImage, "https://images.unsplash.com/photo-1542838132-92c53300491e"];

  // Menu handlers
  const openSignInAuthMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setSignInAnchorEl(event.currentTarget);
  };

  const closeSignInAuthMenu = () => {
    setSignInAnchorEl(null);
  };

   const openSignUpAuthMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setSignUpAnchorEl(event.currentTarget);
  };

  const closeSighUpAuthMenu = () => {
    setSignUpAnchorEl(null);
  };

  // Dynamic role card props
  const roles = [
    {
      title: "Farmer",
      icon: <FarmIcon fontSize="large" />,
      action: "Get Started",
    },
    {
      title: "Customer",
      icon: <CartIcon fontSize="large" />,
      action: "Start Shopping",
    },
  ];

  return (
    <div className={styles.landingPage}>
      {/* Header Section */}
      <header className={styles.header}>
        <div className={styles.logo}>
             <Link to="/" className={styles.logoWrapper}>
          <img src={logo} alt="FarmConnect Logo" className={styles.logoIcon} />
          </Link>
         <span className={styles.logoAccent}>Farm</span>Connect
        </div>
        <div className={styles.headerButtons}>
          <Button
            variant="contained"
            className={styles.signInButton}
            onClick={openSignInAuthMenu}
            endIcon={<DownArrow />}
          >
            Sign In
          </Button>
          <Menu
            anchorEl={signInAnchorEl}
            open={isSignInMenuOpen}
            onClose={closeSignInAuthMenu}
          >
           <MenuItem onClick={closeSignInAuthMenu}>Farmer</MenuItem>
            <MenuItem onClick={closeSignInAuthMenu}>Customer</MenuItem>
          </Menu> 
          <Button variant="outlined" className={styles.signUpButton}
          onClick={openSignUpAuthMenu}
           endIcon={<DownArrow />}>

            Sign Up
            </Button>
              <Menu
            anchorEl={signUpAnchorEl}
            open={isSignUpMenuOpen}
            onClose={closeSighUpAuthMenu}
          >
            <MenuItem onClick={closeSighUpAuthMenu}>Farmer</MenuItem>
            <MenuItem onClick={closeSighUpAuthMenu}>Customer</MenuItem>
          </Menu>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className={styles.hero}
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(46, 125, 50, 0.8), rgba(219, 180, 0, 0.6))`,
        }}
      >
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Bridging the Gap Between{" "}
            <span className={styles.textHighlight}>Local Farmers</span> &{" "}
            <span className={styles.textHighlight}>Consumers</span>
          </h1>
          <div className={styles.roleCards}>
            {roles.map((role, index) => (
              <motion.div
                key={index}
                className={styles.roleCard}
                whileHover={{ y: -8, boxShadow: "0 16px 32px rgba(0, 0, 0, 0.2)" }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.div
                  className={styles.roleIcon}
                  animate={{
                    rotate: [-5, 5, -5],
                    y: [0, -4, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    repeatType: "reverse",
                  }}
                >
                  {role.icon}
                </motion.div>
                <h3>{role.title}</h3>
                <motion.button
                  className={styles.cardButton}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {role.action}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          className={styles.scrollIndicator}
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <DownArrow />
        </motion.div>
      </section>

      {/* Farm Image Showcase */}
      <section className={styles.farmShowcase}>
        {images.map((src, index) => (
          <motion.div
            key={index}
            className={styles.farmImageWrapper}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, delay: index * 0.15 },
            }}
            viewport={{ once: true }}
          >
            <img
              src={src}
              alt={`Farm product ${index + 1}`}
              className={styles.farmImage}
            />
            <div className={styles.farmImageOverlay} />
          </motion.div>
        ))}
      </section>

      {/* How It Works Section */}
      <section className={styles.flowSection} ref={stepsInViewRef}>
        <motion.h2
          className={styles.flowTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8 },
          }}
          viewport={{ once: true }}
        >
          How It Works
        </motion.h2>
        <div className={styles.flowSteps} ref={stepsRef}>
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className={styles.step}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: areStepsInView ? 1 : 0,
                y: areStepsInView ? 0 : 20,
                transition: { delay: index * 0.2, duration: 0.5 },
              }}
              whileHover={{
                scale: 1.05,
                zIndex: 2,
                boxShadow: "0 12px 24px rgba(0, 0, 0, 0.15)",
              }}
              onMouseEnter={() => setHighlightedStep(index)}
              onMouseLeave={() => setHighlightedStep(null)}
            >
              <div>{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <AnimatePresence>
                {index < steps.length - 1 && (
                  <motion.div
                    className={styles.arrowWrapper}
                    animate={{
                      opacity: highlightedStep === index ? 0.9 : 0.5,
                      scale: highlightedStep === index ? 1.1 : 1,
                      y: [0, 6, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.5,
                      ease: "easeInOut",
                    }}
                  >
                    <DownArrow className={styles.arrow} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        <motion.div
          className={styles.ctaAfterSteps}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8 },
          }}
          viewport={{ once: true }}
        >
          <Button
            variant="contained"
            className={styles.ctaButton}
            size="large"
            sx={{ fontSize: "1.25rem", fontWeight: 600 }}
          >
            Join Now
          </Button>
        </motion.div>
      </section>

      {/* Footer Section */}
      <footer className={styles.footer}>
        <motion.p
          whileHover={{ translateX: 4 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          © 2025 <span className={styles.footerAccent}>FarmConnect</span>. Empowering Local Agriculture.
        </motion.p>
        <motion.form
          className={styles.contactForm}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
          }}
          viewport={{ once: true }}
        >
          <motion.div
            className={styles.inputWrapper}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <input
              type="email"
              placeholder="Your Email"
              className={styles.formInput}
              required
            />
          </motion.div>
          <motion.div
            className={styles.inputWrapper}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <textarea
              placeholder="Your Message"
              className={styles.formTextarea}
              required
            />
          </motion.div>
          <motion.button
            type="submit"
            className={styles.submitBtn}
            whileHover={{
              scale: 1.03,
              boxShadow: "0 6px 20px rgba(255, 213, 79, 0.3)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            Send Message
          </motion.button>
        </motion.form>
      </footer>
    </div>
  );
};

export default memo(LandingPage);
