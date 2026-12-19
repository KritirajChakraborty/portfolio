import { PROJECTS } from "../constants/index";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css/bundle";
import { MdArrowOutward } from "react-icons/md";
import { motion } from "framer-motion";

function Projects() {
  return (
    <section
      id="projects"
      className="mt-10 flex flex-col items-center gap-4 border-b-2 border-neutral-900 pb-16 px-4"
    >
      <motion.h2
        whileInView={{ y: 0, opacity: 1 }}
        initial={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="my-10 text-4xl lg:text-6xl tracking-tight font-thin text-neutral-300"
      >
        Projects
      </motion.h2>

      <motion.div
        whileInView={{ x: 0, opacity: 1 }}
        initial={{ x: -100, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl w-full"
      >
        <Swiper
          slidesPerView={1}
          spaceBetween={10}
          loop={true}
          navigation={true}
          modules={[Navigation]}
        >
          {PROJECTS.map((project) => (
            <SwiperSlide key={project.id}>
              <div className="rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-950/50 p-5 mb-10">
                {/* Project image */}
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={`${project.title} project screenshot`}
                    className="w-full h-auto object-contain"
                  />
                </div>

                {/* Project details */}
                <div className="flex flex-col gap-4 mt-6">
                  <h3 className="text-2xl lg:text-3xl font-semibold text-neutral-200">
                    {project.title}
                  </h3>

                  <p className="text-sm lg:text-base leading-relaxed text-neutral-400">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1 text-xs text-neutral-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Project links */}
                  <div className="flex flex-wrap items-center gap-4 mt-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full bg-neutral-800 text-neutral-100 px-4 py-2 hover:bg-neutral-700 transition"
                    >
                      <span>View Project</span>
                      <MdArrowOutward />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full bg-neutral-800 text-neutral-100 px-4 py-2 hover:bg-neutral-700 transition"
                    >
                      <span>GitHub</span>
                      <MdArrowOutward />
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  );
}

export default Projects;
