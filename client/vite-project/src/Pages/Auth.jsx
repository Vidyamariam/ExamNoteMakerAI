import React from "react";
import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineStars, MdOutlineFileDownload } from "react-icons/md";
import { auth } from "../utils/firebase";
import { signInWithPopup } from "firebase/auth";

const Cards = [
  {
    icon: "🎁",
    title: "100 Free Credits",
    desc: "Start instantly — no card required. Credits refresh on every plan.",
    accent: "#f5c542",
  },
  {
    icon: "📝",
    title: "Exam Notes",
    desc: "AI-generated, topic-wise notes tailored to your syllabus.",
    accent: "#60a5fa",
  },
  {
    icon: "📓",
    title: "Project Notes",
    desc: "Structured notes for assignments, research, and lab reports.",
    accent: "#a78bfa",
  },
  {
    icon: "📈",
    title: "Charts & Graphs",
    desc: "Auto-generated visuals to understand complex data at a glance.",
    accent: "#34d399",
  },
  {
    icon: "⬇️",
    title: "Free PDF Download",
    desc: "Export any note as a clean, print-ready PDF — always free.",
    accent: "#fb923c",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

function Auth() {
  const handleLogin = async () => {
    try {
      const response = await signInWithPopup(auth);
      console.log("Logged In User Detail: ", user);

      const user = response.user;

      // Here, you can redirect the user or send their details to your MERN backend API!
      alert(`Welcome, ${user.displayName}!`);
    } catch (error) {
      alert("Authentication failed. Please try again.", error);
    }
  };
  return (
    <div className="min-h-screen overflow-hidden bg-white text-black px-8">
      {/* HEADER */}
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-7xl mx-auto mt-8 rounded-2xl bg-black/80 backdrop-blur-2xl border border-white/10 px-8 py-6 shadow-[0_20px_45px_rgba(0,0,0,0.6)]"
      >
        <h1 className="text-2xl font-bold text-white">ExamNotes AI</h1>
        <p className="text-gray-300 mt-1">AI-powered Exam notes and revision</p>
      </motion.header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-6"
        >
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-black">
            Unlock Smart <br /> AI Notes
          </h1>

          {/* Google Button */}
          <motion.button
            type="button"
            onClick={handleLogin}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl text-lg font-semibold w-fit shadow-lg"
          >
            <FcGoogle size={24} />
            Continue with Google
          </motion.button>

          {/* Supporting text */}
          <div className="flex flex-col gap-3 mt-2">
            <p className="text-gray-700 text-base leading-relaxed max-w-sm">
              Join thousands of students using AI to generate precise exam
              notes, chapter summaries, and revision guides — in seconds.
            </p>

            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 text-sm font-semibold px-4 py-2 rounded-xl w-fit">
              <MdOutlineStars size={18} className="text-amber-500" />
              🎉 Get{" "}
              <span className="text-amber-600 font-bold mx-1">
                100 free credits
              </span>{" "}
              on sign-up — no card needed
            </div>

            <p className="text-gray-400 text-sm max-w-xs">
              By continuing, you agree to our Terms of Service and Privacy
              Policy.
            </p>
          </div>
        </motion.div>

        {/* RIGHT — Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {Cards.map((card, index) => (
            <Feature
              key={index}
              icon={card.icon}
              title={card.title}
              desc={card.desc}
              accent={card.accent}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export function Feature({ icon, title, desc, accent }) {
  return (
    <motion.div
      variants={containerVariants}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative rounded-2xl p-6 bg-gradient-to-br from-black/90 via-black/80 to-black/90 backdrop-blur-2xl border border-white/10"
    >
      {/* Icon badge */}
      <div
        className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
        style={{
          backgroundColor: accent + "20",
          color: accent,
        }}
      >
        {icon}
      </div>

      <div>
        <p className="font-semibold text-white">{title}</p>
        <p className="text-gray-500 text-sm mt-0.5 leading-snug">{desc}</p>
      </div>
    </motion.div>
  );
}

export default Auth;
