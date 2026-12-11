import { motion } from 'framer-motion'
import {
  FaReact,
  FaNode,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaDatabase,
  FaCode,
  FaPython,
  FaJava,
  FaDocker,
  FaAws,
  FaGitAlt,
  FaFigma,
  FaBootstrap,
} from 'react-icons/fa'
import {
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiTypescript,
  SiExpress,
  SiNestjs,
  SiFastify,
  SiFastapi,
  SiPostman,
  SiGit,
  SiGithub,
  SiPostgresql,
  SiRedis,
  SiGraphql,
  SiNextdotjs,
  SiVuedotjs,
  SiAngular,
  SiDjango,
  SiFlask,
  SiSpringboot,
  SiKubernetes,
  SiJenkins,
  SiVercel,
  SiNetlify,
  SiHeroku,
  SiFirebase,
  SiSupabase,
} from 'react-icons/si'
import { useLanguage } from "../context/LanguageContext";
import { translations as t } from "../translations";
import { usePortfolioData } from "../context/PortfolioDataContext";

// Icon mapping for different skills
const getSkillIcon = (skillName) => {
  const name = skillName.toLowerCase();
  
  // Frontend
  if (name.includes('react')) return { icon: FaReact, color: 'text-blue-400' };
  if (name.includes('html')) return { icon: FaHtml5, color: 'text-orange-400' };
  if (name.includes('css')) return { icon: FaCss3Alt, color: 'text-blue-500' };
  if (name.includes('javascript') || name === 'js') return { icon: FaJs, color: 'text-yellow-400' };
  if (name.includes('typescript')) return { icon: SiTypescript, color: 'text-blue-500' };
  if (name.includes('tailwind')) return { icon: SiTailwindcss, color: 'text-cyan-400' };
  if (name.includes('bootstrap')) return { icon: FaBootstrap, color: 'text-purple-500' };
  if (name.includes('next')) return { icon: SiNextdotjs, color: 'text-gray-800' };
  if (name.includes('vue')) return { icon: SiVuedotjs, color: 'text-green-500' };
  if (name.includes('angular')) return { icon: SiAngular, color: 'text-red-500' };
  
  // Backend
  if (name.includes('node')) return { icon: FaNode, color: 'text-green-400' };
  if (name.includes('express')) return { icon: SiExpress, color: 'text-gray-400' };
  if (name.includes('nest')) return { icon: SiNestjs, color: 'text-red-400' };
  if (name.includes('fastify')) return { icon: SiFastify, color: 'text-cyan-400' };
  if (name.includes('fastapi')) return { icon: SiFastapi, color: 'text-teal-400' };
  if (name.includes('python')) return { icon: FaPython, color: 'text-blue-400' };
  if (name.includes('django')) return { icon: SiDjango, color: 'text-green-700' };
  if (name.includes('flask')) return { icon: SiFlask, color: 'text-gray-600' };
  if (name.includes('java')) return { icon: FaJava, color: 'text-red-500' };
  if (name.includes('spring')) return { icon: SiSpringboot, color: 'text-green-500' };
  
  // Databases
  if (name.includes('mongo')) return { icon: SiMongodb, color: 'text-green-500' };
  if (name.includes('mysql')) return { icon: SiMysql, color: 'text-blue-600' };
  if (name.includes('postgres')) return { icon: SiPostgresql, color: 'text-blue-700' };
  if (name.includes('redis')) return { icon: SiRedis, color: 'text-red-500' };
  if (name.includes('database')) return { icon: FaDatabase, color: 'text-purple-400' };
  if (name.includes('graphql')) return { icon: SiGraphql, color: 'text-pink-500' };
  
  // DevOps & Tools
  if (name.includes('docker')) return { icon: FaDocker, color: 'text-blue-500' };
  if (name.includes('kubernetes') || name.includes('k8s')) return { icon: SiKubernetes, color: 'text-blue-600' };
  if (name.includes('jenkins')) return { icon: SiJenkins, color: 'text-red-600' };
  if (name.includes('git') && !name.includes('github')) return { icon: FaGitAlt, color: 'text-orange-500' };
  if (name.includes('github')) return { icon: SiGithub, color: 'text-gray-400' };
  if (name.includes('postman')) return { icon: SiPostman, color: 'text-orange-400' };
  if (name.includes('figma')) return { icon: FaFigma, color: 'text-purple-500' };
  
  // Cloud & Hosting
  if (name.includes('aws')) return { icon: FaAws, color: 'text-orange-500' };
  if (name.includes('vercel')) return { icon: SiVercel, color: 'text-gray-800' };
  if (name.includes('netlify')) return { icon: SiNetlify, color: 'text-teal-500' };
  if (name.includes('heroku')) return { icon: SiHeroku, color: 'text-purple-500' };
  if (name.includes('firebase')) return { icon: SiFirebase, color: 'text-yellow-500' };
  if (name.includes('supabase')) return { icon: SiSupabase, color: 'text-green-500' };
  
  // MERN Stack
  if (name.includes('mern')) return { icon: FaReact, color: 'text-purple-400' };
  
  // Default
  return { icon: FaCode, color: 'text-blue-400' };
};

const Skills = ({ darkMode }) => {
  const { translate } = useLanguage();
  const { data } = usePortfolioData();
  const staticSkillCategories = [
    {
      title: translate(t.skillsFrontend),
      skills: [
        { name: 'React', icon: FaReact, level: 90, color: 'text-blue-400' },
        { name: 'HTML5', icon: FaHtml5, level: 95, color: 'text-orange-400' },
        { name: 'CSS3', icon: FaCss3Alt, level: 90, color: 'text-blue-500' },
        { name: 'JavaScript', icon: FaJs, level: 88, color: 'text-yellow-400' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 85, color: 'text-cyan-400' },
        { name: 'TypeScript', icon: SiTypescript, level: 82, color: 'text-blue-500' },
      ],
    },
    {
      title: translate(t.skillsBackend),
      skills: [
        { name: 'Node.js', icon: FaNode, level: 85, color: 'text-green-400' },
        { name: 'Express.js', icon: SiExpress, level: 88, color: 'text-gray-400' },
        { name: 'NestJS', icon: SiNestjs, level: 80, color: 'text-red-400' },
        { name: 'Fastify', icon: SiFastify, level: 80, color: 'text-cyan-400' },
        { name: 'FastAPI', icon: SiFastapi, level: 80, color: 'text-teal-400' },
        { name: 'MERN Stack', icon: FaReact, level: 88, color: 'text-purple-400' },
      ],
    },
    {
      title: translate(t.skillsOther),
      skills: [
        { name: 'MongoDB', icon: SiMongodb, level: 85, color: 'text-green-500' },
        { name: 'MySQL', icon: SiMysql, level: 82, color: 'text-blue-600' },
        { name: 'Database Design', icon: FaDatabase, level: 85, color: 'text-purple-400' },
        { name: 'Postman', icon: SiPostman, level: 82, color: 'text-orange-400' },
        { name: 'Git', icon: SiGit, level: 85, color: 'text-orange-500' },
        { name: 'GitHub', icon: SiGithub, level: 85, color: 'text-gray-400' },
      ],
    },
  ];
  const skillCategories = data?.skills?.length
    ? Object.entries(data.skills.reduce((groups, skill) => ({ 
        ...groups, 
        [skill.category]: [...(groups[skill.category] || []), skill] 
      }), {})).map(([title, values]) => ({ 
        title, 
        skills: values.map((skill) => {
          const { icon, color } = getSkillIcon(skill.name);
          return {
            ...skill,
            level: skill.proficiency,
            icon: icon,
            color: color,
          };
        })
      }))
    : staticSkillCategories;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className={`py-20 px-4 sm:px-6 lg:px-8 ${
      darkMode 
        ? 'bg-slate-800/30' 
        : 'bg-gradient-to-br from-white via-slate-50/50 to-blue-50/30'
    }`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {translate(t.skillsTitle)}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-4"></div>
          <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            {translate(t.skillsSubtitle)}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              className={`backdrop-blur-sm rounded-xl p-6 border transition-all duration-300 ${
                darkMode 
                  ? 'bg-gray-800/50 border-gray-700 hover:border-blue-500/50' 
                  : 'bg-white/90 border-gray-200/80 hover:border-blue-400 shadow-xl hover:shadow-2xl'
              }`}
            >
              <h3 className="text-2xl font-semibold mb-6 text-gradient">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: skillIndex * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <skill.icon className={`text-2xl ${skill.color}`} />
                        <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                          {skill.name}
                        </span>
                      </div>
                      <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className={`w-full rounded-full h-2.5 overflow-hidden ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-200'
                    }`}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        className={`h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <h3 className="text-2xl font-semibold mb-6 text-center text-gradient">
            {translate(t.skillsAdditional)}
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['RESTful APIs', 'Git & GitHub', 'Responsive Design', 'Problem Solving', 'Team Collaboration', 'MERN Stack'].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className={`px-4 py-2 border rounded-lg hover:border-blue-500/50 transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gray-800/50 border-gray-700 text-gray-300' 
                    : 'bg-white/90 border-gray-200/80 text-gray-800 shadow-md hover:shadow-lg'
                }`}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
