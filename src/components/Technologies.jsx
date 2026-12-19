import { motion } from "framer-motion";
import { FaJava } from "react-icons/fa6";
import {
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiMongodb,
  SiJavascript,
  SiReact,
  SiAngular,
  SiHtml5,
  SiCss,
  SiTailwindcss,
} from "react-icons/si";

const technologies = [
  // Backend
  { name: "Java", icon: FaJava, color: "text-orange-500" },
  { name: "Spring Boot", icon: SiSpringboot, color: "text-green-500" },
  { name: "Hibernate", icon: SiHibernate, color: "text-yellow-500" },
  { name: "MySQL", icon: SiMysql, color: "text-blue-400" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },

  // Frontend
  { name: "React", icon: SiReact, color: "text-blue-400" },
  { name: "Angular", icon: SiAngular, color: "text-red-500" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
  { name: "CSS3", icon: SiCss, color: "text-blue-500" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
];

const iconVariant = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

function Technologies() {
  return (
    <div id="techstack" className="border-b border-neutral-800 pb-20">
      <motion.h2
        whileInView={{ y: 0, opacity: 1 }}
        initial={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-4xl sm:text-6xl text-neutral-300 tracking-tight font-thin text-center"
      >
        TechStack
      </motion.h2>

      <motion.div
        whileInView={{ x: 0, opacity: 1 }}
        initial={{ x: -100, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-5 px-4"
      >
        {technologies.map((tech, index) => {
          const Icon = tech.icon;

          return (
            <motion.div
              key={tech.name}
              variants={iconVariant(2 + (index % 4) * 0.5)}
              initial="initial"
              animate="animate"
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-neutral-800 p-5 w-28 h-28 hover:border-neutral-500 transition-colors"
            >
              <Icon className={`text-4xl ${tech.color}`} />
              <span className="text-xs text-neutral-300 text-center">
                {tech.name}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default Technologies;
