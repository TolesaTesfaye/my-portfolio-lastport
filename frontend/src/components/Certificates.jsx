import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import {
  FaCertificate,
  FaTrophy,
  FaAward,
  FaCode,
  FaExternalLinkAlt,
  FaMedal,
  FaGraduationCap,
  FaCheckCircle,
} from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";
import { translations as t } from "../translations";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { assetUrl } from "../lib/api";

const Certificates = ({ darkMode }) => {
  const { translate } = useLanguage();
  const { data } = usePortfolioData();
  const [activeTab, setActiveTab] = useState("certificates");
  const [selectedCert, setSelectedCert] = useState(null);

  const staticCertificates = [
    {
      title: translate(t.certFullStack),
      issuer: "Udemy",
      year: "2024",
      icon: FaCode,
      color: "from-blue-500 to-purple-600",
      description:
        "Comprehensive full-stack web development course covering MERN stack, REST APIs, authentication, and deployment.",
      skills: ["React", "Node.js", "Express", "MongoDB"],
    },
    {
      title: "AWS AI Practitioner Challenge",
      issuer: "AWS",
      year: "2026",
      icon: FaCertificate,
      color: "from-orange-500 to-amber-600",
      description:
        "Certificate recognizing completion of the AWS AI Practitioner Challenge.",
      skills: ["AWS", "Artificial Intelligence", "Cloud"],
    },
    {
      title: "Leadership Excellence Award",
      issuer: "Leadership Excellence Award",
      year: "2026",
      icon: FaAward,
      color: "from-purple-500 to-pink-600",
      description:
        "Recognition for demonstrating leadership excellence and a strong commitment to achievement.",
      skills: ["Leadership", "Excellence", "Achievement"],
    },
  ];

  const certificates = useMemo(() => {
    if (!Array.isArray(data?.certificates) || data.certificates.length === 0) {
      return staticCertificates;
    }
    
    // Filter to only show certificates (not achievements)
    const certificatesOnly = data.certificates.filter(cert => cert.type === "certificate" || !cert.type);
    
    return certificatesOnly.map((certificate) => {
      let imageUrl = null;
      
      // Get first image from images array or use fileKey
      if (certificate.images && certificate.images.length > 0) {
        imageUrl = assetUrl(certificate.images[0].imageKey);
      } else if (certificate.fileKey) {
        imageUrl = assetUrl(certificate.fileKey);
      }
      
      return {
        ...certificate,
        issuer: certificate.issuer,
        year: certificate.issueDate || "",
        image: imageUrl,
        skills: [],
        icon: FaCertificate,
        color: "from-blue-500 to-purple-600"
      };
    });
  }, [data?.certificates]);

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
      id="certificates"
      className={`py-20 px-4 sm:px-6 lg:px-8 ${
        darkMode
          ? ""
          : "bg-gradient-to-br from-slate-50/50 via-white to-purple-50/20"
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
            {translate(t.certTitle)}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-4"></div>
          <p
            className={`text-lg ${darkMode ? "text-slate-400" : "text-slate-600"}`}
          >
            {translate(t.certSubtitle)}
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div
            className={`inline-flex rounded-full p-1 backdrop-blur-sm border ${
              darkMode
                ? "bg-gray-800/50 border-gray-700"
                : "bg-white/80 border-gray-200"
            }`}
          >
            <button
              onClick={() => setActiveTab("certificates")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === "certificates"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                  : darkMode
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-blue-600"
              }`}
            >
              <FaCertificate />
              <span>{translate(t.certTabCert)}</span>
            </button>
            <button
              onClick={() => setActiveTab("achievements")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === "achievements"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                  : darkMode
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-blue-600"
              }`}
            >
              <FaTrophy />
              <span>{translate(t.certTabAchieve)}</span>
            </button>
          </div>
        </div>

        {/* Content based on active tab */}
        <AnimatePresence mode="wait">
          {activeTab === "certificates" ? (
            <motion.div
              key="certificates"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {certificates.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <motion.div
                    key={cert.id || index}
                    variants={itemVariants}
                    whileHover={{
                      y: -5,
                      scale: 1.02,
                      boxShadow: "0 15px 30px rgba(59, 130, 246, 0.2)",
                    }}
                    className={`group relative backdrop-blur-sm rounded-xl overflow-hidden border transition-all duration-300 ${
                      darkMode
                        ? "bg-gray-800/50 border-gray-700 hover:border-blue-500/50"
                        : "bg-white/95 border-gray-200/80 hover:border-blue-400 shadow-xl hover:shadow-2xl"
                    }`}
                  >
                    {/* Card Header - Simple image like Projects */}
                    <div className={`relative h-32 bg-gradient-to-br ${cert.color} flex items-center justify-center overflow-hidden`}>
                      {cert.image ? (
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextElementSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div className="flex items-center justify-center w-full h-full" style={{ display: cert.image ? 'none' : 'flex' }}>
                        <Icon className="text-6xl text-white/90 drop-shadow-lg" />
                      </div>
                      <span className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm z-10">
                        {cert.year}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <h3
                        className={`text-lg font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}
                      >
                        {cert.title}
                      </h3>
                      <p
                        className={`text-sm mb-3 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                      >
                        {cert.issuer}
                      </p>
                      <p
                        className={`text-sm mb-4 line-clamp-3 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                      >
                        {cert.description}
                      </p>

                      {/* Skills */}
                      {cert.skills && cert.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {cert.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className={`text-xs px-2 py-1 rounded ${
                                darkMode
                                  ? "bg-gray-700/50 text-gray-300"
                                  : "bg-gray-200 text-gray-700"
                              }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* View Certificate Button */}
                      <motion.button
                        onClick={() => setSelectedCert(cert)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                          darkMode
                            ? "bg-gray-700/50 text-gray-300 hover:bg-gray-600/50 hover:text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        <FaExternalLinkAlt className="text-xs" />
                        <span>{translate(t.certView)}</span>
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="achievements"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.id || index}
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
                    <div className={`relative h-32 bg-gradient-to-br ${achievement.color} flex items-center justify-center overflow-hidden`}>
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
                      <div className="flex items-center justify-center w-full h-full" style={{ display: achievement.image ? 'none' : 'flex' }}>
                        <Icon className="text-6xl text-white/90 drop-shadow-lg" />
                      </div>
                      <span className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm z-10">
                        {achievement.year}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <h3
                        className={`text-lg font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}
                      >
                        {achievement.title}
                      </h3>
                      <p
                        className={`text-sm mb-3 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                      >
                        {achievement.issuer || achievement.description}
                      </p>

                      {/* View Details Button */}
                      <motion.button
                        onClick={() => setSelectedCert(achievement)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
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
          )}
        </AnimatePresence>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-4xl rounded-2xl overflow-hidden border ${
                darkMode
                  ? "bg-gray-900 border-gray-700"
                  : "bg-white border-gray-200"
              }`}
            >
              {/* Certificate Image */}
              {selectedCert.image ? (
                <div className="relative bg-gray-100">
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="w-full max-h-[70vh] object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div 
                    className={`w-full h-64 bg-gradient-to-br ${selectedCert.color} flex items-center justify-center`}
                    style={{ display: 'none' }}
                  >
                    <selectedCert.icon className="text-8xl text-white/90 drop-shadow-lg" />
                  </div>
                </div>
              ) : (
                <div className={`h-64 bg-gradient-to-br ${selectedCert.color} flex items-center justify-center`}>
                  <selectedCert.icon className="text-8xl text-white/90 drop-shadow-lg" />
                </div>
              )}

              {/* Certificate Details */}
              <div className="p-6">
                <h3
                  className={`text-2xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}
                >
                  {selectedCert.title}
                </h3>
                <p
                  className={`text-sm mb-4 ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                >
                  {selectedCert.issuer} • {selectedCert.year}
                </p>
                <p
                  className={`mb-4 ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                >
                  {selectedCert.description}
                </p>

                {/* Skills */}
                {selectedCert.skills && selectedCert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedCert.skills.map((skill, index) => (
                      <span
                        key={index}
                        className={`text-xs px-3 py-1 rounded-full ${
                          darkMode
                            ? "bg-gray-700/50 text-gray-300"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  {selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                        darkMode
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "bg-blue-500 text-white hover:bg-blue-600"
                      }`}
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      <span>View Credential</span>
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedCert(null)}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      darkMode
                        ? "bg-gray-700/50 text-gray-300 hover:bg-gray-600/50 hover:text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
