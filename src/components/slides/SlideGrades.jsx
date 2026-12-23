import { motion } from "framer-motion";
import SectionHeader from "../SectionHeader";
import { grades } from "../../data/presentation";

export default function SlideGrades() {
  const totalScore = grades.reduce((sum, g) => sum + g.score, 0);
  const averageScore = (totalScore / grades.length).toFixed(1);
  const numberOfSubjects = grades.length;

  return (
    <>
      <div className="slide-motif slide-motif-base" aria-hidden="true" />
      <SectionHeader
        eyebrow="Academic Progress"
        title={
          <>
            My <em>Academic Report</em>
          </>
        }
      />
      <motion.div
        className="grades-table-wrapper"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <table className="grades-table">
          <thead>
            <tr>
              <th className="th-subject">Subject</th>
              <th className="th-score">Score</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g, i) => (
              <tr key={i} className="grade-row">
                <td className="td-subject">{g.subject}</td>
                <td className="td-score">{g.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="grades-summary">
          <div className="summary-item">
            <span className="summary-label">Total Score</span>
            <span className="summary-value">{totalScore}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Average Score</span>
            <span className="summary-value">{averageScore}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Number of Subjects</span>
            <span className="summary-value">{numberOfSubjects}</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}
