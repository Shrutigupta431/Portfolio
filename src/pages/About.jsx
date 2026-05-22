import React from "react";
import { motion } from "framer-motion";
import {
  FaUniversity,
  FaSchool,
  FaGraduationCap,
  FaIdBadge,
  FaUncharted,
  FaUssunnah,
} from "react-icons/fa";

const AboutMe = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #0d0d0d, #000)",
        color: "white",
        padding: "3rem 1rem",
      }}
    >
      {/* --- About Me + Education Section --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        style={{
          width: "100%",
          maxWidth: "1100px",
          textAlign: "left",
          marginTop: "1rem",
          lineHeight: 1.8,
          background: "rgba(255,255,255,0.04)",
          padding: "3rem 3.5rem",
          borderRadius: "18px",
          boxShadow: "0 0 25px rgba(0,255,200,0.08)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* --- Header --- */}
        <h2
          style={{
            fontSize: "1.9rem",
            marginBottom: "1.2rem",
            background:
              "linear-gradient(90deg, var(--accent), var(--accent-2))",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          About Me
        </h2>

        {/* --- Description --- */}
        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.85)",
            marginBottom: "1rem",
          }}
        >
          Hi, I’m <strong>Shruti Gupta</strong> — an aspiring{" "}
          <strong>Mern-Stack Developer</strong> who loves turning ideas into
          clean, functional, and user-friendly digital experiences. I enjoy
          building systems that blend logical structure with thoughtful design.
        </p>

        <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)" }}>
          Beyond code, I enjoy exploring design, experimenting with motion and
          interaction, and finding ways to combine{" "}
          <strong>artistic creativity</strong> with{" "}
          <strong>technical precision</strong>. My goal is to build solutions
          that not only work smoothly — but also feel intuitive and inspiring.
        </p>

        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.75)",
            marginTop: "1rem",
          }}
        >
          I’m a <strong>2025 post graduate</strong> with hands-on experience in
          React, HTML, CSS,NextJs, Redux , NodeJs, Mongo DB and JavaScript . I
          enjoy creating full-stack applications from scratch and turning ideas
          into meaningful, real-world products. Currently seeking opportunities
          to grow and contribute as a developer.
        </p>
      </motion.div>
    </div>
  );
};

export default AboutMe;
