import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import {
  FaTrophy,
  FaAward,
  FaMedal,
  FaGraduationCap,
  FaCheckCircle,
  FaStar,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";
import { translations as t } from "../translations";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { assetUrl } from "../lib/api";

const Achievements = ({ darkMode }) => {
  const { translate } = useLanguage();
  const { data } = usePortfolioData();
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  const staticAchievements = [
    {
      title: "SuccessBridge Platform Creator",
      description:
        "Developed and launched SuccessBridge, a comprehensive student management platform connecting students, teachers, and parents.",
      icon: FaAward,
      color: "from-blue-500 to-purple-600",
      year: "2024",
    },
    {
      title: "YouTube Content Creator",
      description:
        'Founded "Tolman Tube" YouTube channel, creating educational content and tutorials for students and developers.',
      icon: FaTrophy,
      color: "from-red-500 to-pink-600",
      year: "2023",
    },
    {
      title: "1K Subscribers Milestone",
      description:
        "Reached 1,000 subscribers on YouTube, marking a significant milestone in content creation journey.",
      icon: FaMedal,
      color: "from-yellow-400 to-orange-500",
      year: "2024",
    },
    {
      title: "Software Engineering Student",
      description:
        "Pursuing Bachelor's degree in Software Engineering at Haramaya University, maintaining strong academic performance.",
      icon: FaGraduationCap,
      color: "from-green-400 to-emerald-600",
      year: "2021 - Present",
    },
    {
      title: "Team Project Leadership",
      description:
        "Led the EAGLES TEAM project, demonstrating teamwork, leadership, and collaborative development skills.",
      icon: FaCheckCircle,
      color: "from-cyan-400 to-blue-600",
      year: "2024",
    },
  ];

  // Load achievements from API (filtered by type="achievement")
  const achievements = useMemo(() => {
    if (!Array.isArray(data?.certificates) || data.certificates.length === 0) {
      return staticAchievements;
    }
    
    // Filter to only show achievements
    const achievementsOnly = data.certificates.filter(cert => cert.type === "achievement");
    
    if (achievementsOnly.length === 0) {
      return staticAchievements;
    }
    
    return achievementsOnly.map((achievement) => {
      let imageUrl = null;
      
      // Get first image from images array or use fileKey
      if (achievement.images && achievement.images.length > 0) {
        imageUrl = assetUrl(achievement.images[0].imageKey);
      } else if (achievement.fileKey) {
        imageUrl = assetUrl(achievement.fileKey);
      }
      
      return {
        ...achievement,
        year: achievement.issueDate || "",
        image: imageUrl,
        icon: FaTrophy,
        color: "from-yellow-400 to-orange-500"
      };
    });
  }, [data?.certificates]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section
      id="achievements"
      className={`py-20 px-4 sm:px-6 lg:px-8 ${
        darkMode
          ? "bg-slate-800/30"
          : "bg-gradient-to-br from-white via-slate-50/50 to-indigo-50/30"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}
          >
            Achievements & Milestones
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-orange-600 mx-auto mb-4"></div>
          <p
            className={`text-lg ${darkMode ? "text-slate-400" : "text-slate-600"}`}
          >
            Notable accomplishments and professional milestones
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  y: -5,
                  scale: 1.02,
                  boxShadow: "0 15px 30px rgba(234, 179, 8, 0.2)",
                }}
                className={`group relative backdrop-blur-sm rounded-xl overflow-hidden border transition-all duration-300 ${
                  darkMode
                    ? "bg-gray-800/50 border-gray-700 hover:border-yellow-500/50"
                    : "bg-white/95 border-gray-200/80 hover:border-yellow-400 shadow-xl hover:shadow-2xl"
                }`}
              >
                {/* Card Header with gradient and icon or image */}
                <div
                  className={`relative h-32 bg-gradient-to-br ${achievement.color} flex items-center justify-center overflow-hidden`}
                >
                  {achievement.image ? (
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className="relative z-10" style={{ display: achievement.image ? 'none' : 'flex' }}>
                    <Icon className="text-6xl text-white/90 drop-shadow-lg" />
                  </div>
                  <span className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm z-10">
                    {achievement.year}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3
                    className={`text-lg font-semibold mb-3 ${darkMode ? "text-white" : "text-gray-900"}`}
                  >
                    {achievement.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                  >
                    {achievement.description}
                  </p>

                  {/* View Details Button */}
                  <motion.button
                    onClick={() => setSelectedAchievement(achievement)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`mt-4 w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      darkMode
                        ? "bg-gray-700/50 text-gray-300 hover:bg-gray-600/50 hover:text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    <span>View Details</span>
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Achievement Modal */}
      {selectedAchievement && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedAchievement(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl rounded-2xl overflow-hidden border ${
              darkMode
                ? "bg-gray-900 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            {/* Achievement Header */}
            <div
              className={`h-48 bg-gradient-to-br ${selectedAchievement.color} flex flex-col items-center justify-center relative overflow-hidden`}
            >
              {selectedAchievement.image ? (
                <img
                  src={selectedAchievement.image}
                  alt={selectedAchievement.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div className="flex flex-col items-center justify-center absolute inset-0" style={{ display: selectedAchievement.image ? 'none' : 'flex' }}>
                <selectedAchievement.icon className="text-8xl text-white/90 drop-shadow-lg" />
                <span className="mt-4 text-sm font-semibold px-4 py-2 rounded-full bg-white/20 text-white backdrop-blur-sm">
                  {selectedAchievement.year}
                </span>
              </div>
              {selectedAchievement.image && (
                <span className="absolute top-3 right-3 text-sm font-semibold px-4 py-2 rounded-full bg-white/20 text-white backdrop-blur-sm z-10">
                  {selectedAchievement.year}
                </span>
              )}
            </div>

            {/* Achievement Details */}
            <div className="p-8">
              <h3
                className={`text-3xl font-bold mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
              >
                {selectedAchievement.title}
              </h3>
              <p
                className={`text-lg leading-relaxed mb-6 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
              >
                {selectedAchievement.description}
              </p>

              {/* Close Button */}
              <button
                onClick={() => setSelectedAchievement(null)}
                className={`w-full px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  darkMode
                    ? "bg-gray-700/50 text-gray-300 hover:bg-gray-600/50 hover:text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Achievements;
