import { motion } from "framer-motion";
import { student } from "../../data/presentation";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.25 } },
};

const item = {
  hidden: { opacity: 0, y: 34, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function SlideOpening() {
  return (
    <>
      <motion.div
        className="opening-logo"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        style={{ top: "1rem", left: "1rem" }}
      >
        <div
          className="logo-mark"
          style={{
            padding: "0.35rem 0.55rem",
            boxShadow: "none",
            marginTop: "0.6rem",
            marginBottom: "0.6rem",
          }}
        >
          <img
            src={student.logo}
            alt="AIS logo"
            style={{
              width: "48px",
              height: "34px",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          />
        </div>
      </motion.div>

      <motion.div
        className="opening-layout"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          className="opening-title opening-title-back"
          variants={item}
        >
          <span>A Semester</span>
          <em>of Growth</em>
        </motion.h1>

        <motion.div
          className="opening-portrait"
          variants={item}
          style={{ bottom: "0%", right: "4rem" }}
        >
          <img
            src={student.portrait}
            alt={student.name}
            style={{ objectFit: "contain", objectPosition: "center right" }}
          />
        </motion.div>

        <div className="opening-copy">
          <motion.p className="eyebrow" variants={item}>
            Semester Report Presentation
          </motion.p>
          <motion.p className="opening-name" variants={item}>
            {student.name}
          </motion.p>
          <motion.p className="opening-school" variants={item}>
            {student.school}
          </motion.p>
        </div>

        <motion.h1
          className="opening-title opening-title-front"
          aria-hidden="true"
          variants={item}
        >
          <span>A Semester</span>
          <em>of Growth</em>
        </motion.h1>
      </motion.div>
    </>
  );
}
