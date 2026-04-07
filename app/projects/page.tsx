"use client";

import { siteConfig } from "@/config/site";
import { Card, CardBody } from "@nextui-org/card";
import { Image } from "@nextui-org/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

export default function Projects() {
  // Get unique technologies count
  const uniqueTechs = Array.from(
    new Set(siteConfig.projects.flatMap((p) => p.tech)),
  ).length;

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-3">Projects</h1>
          <p className="text-gray-400 text-lg">
            A collection of my work and side projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.projects.map((project, i) => (
            <motion.div
              key={project.name + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <Card
                isPressable
                className="proj-card h-full"
                onPress={() => window.open(project.url, "_blank")}
              >
                {/* Project Image */}
                <div className="h-44 overflow-hidden rounded-t-lg relative group flex items-center justify-center bg-gray-800/50">
                  <Image
                    removeWrapper
                    className="max-h-full max-w-full object-contain p-3 rounded-xl"
                    src={project.img}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* External Link Icon */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <FontAwesomeIcon
                      icon={faExternalLinkAlt}
                      className="text-white text-xs"
                    />
                  </div>
                </div>

                {/* Project Info */}
                <CardBody className="p-5">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {project.name}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                    {project.desc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 bg-gray-800 text-gray-400 rounded capitalize"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-800"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-white">
                {siteConfig.projects.length}
              </p>
              <p className="text-sm text-gray-500">Total Projects</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{uniqueTechs}</p>
              <p className="text-sm text-gray-500">Technologies</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">2</p>
              <p className="text-sm text-gray-500">Published Apps</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">1</p>
              <p className="text-sm text-gray-500">Open Source</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
