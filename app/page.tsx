"use client";

import { Link } from "@nextui-org/link";
import { siteConfig } from "@/config/site";
import { Card, CardBody } from "@nextui-org/card";
import { Image } from "@nextui-org/image";
import { Button } from "@nextui-org/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCode,
  faBriefcase,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  const featuredProjects = siteConfig.projects.slice(0, 3);
  const recentExperience = siteConfig.timeline.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col md:flex-row items-center gap-12"
        >
          <motion.div
            variants={item}
            className="flex-1 text-center md:text-left"
          >
            <p className="text-accent text-sm font-medium mb-3">Hello, I'm</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
              {siteConfig.name}
            </h1>
            <p className="text-xl text-gray-400 mb-6">{siteConfig.alias}</p>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-xl">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Button
                as={Link}
                href="/projects"
                color="primary"
                size="lg"
                className="font-medium"
              >
                View My Work
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Button>
              <Button
                as={Link}
                href="/contact"
                variant="bordered"
                size="lg"
                className="border-gray-600 text-gray-300"
              >
                Get In Touch
              </Button>
            </div>
          </motion.div>

          <motion.div variants={item} className="shrink-0">
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden border-2 border-gray-700">
                <Image
                  src={siteConfig.icon}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/20 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500/20 rounded-full blur-xl" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Stats */}
      <section className="border-y border-gray-800 bg-gray-900/30">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Years Experience", value: "7+" },
              { label: "Projects Built", value: "10+" },
              { label: "Companies Worked", value: "5+" },
              { label: "Tech Stack", value: "15+" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-white">
            Featured Projects
          </h2>
          <Button
            as={Link}
            href="/projects"
            variant="light"
            size="sm"
            className="text-accent"
          >
            View All <FontAwesomeIcon icon={faArrowRight} className="ml-1" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card
                isPressable
                className="proj-card"
                onPress={() => window.open(project.url, "_blank")}
              >
                <div className="h-40 overflow-hidden rounded-t-lg flex items-center justify-center bg-gray-800/50">
                  <Image
                    removeWrapper
                    className="max-h-full max-w-full object-contain p-3 rounded-xl"
                    src={project.img}
                  />
                </div>
                <CardBody className="p-4">
                  <h3 className="text-lg font-medium text-white mb-2">
                    {project.name}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.slice(0, 3).map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 bg-gray-800 text-gray-400 rounded"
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
      </section>

      {/* Recent Experience */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-white">
            Recent Experience
          </h2>
          <Button
            as={Link}
            href="/experience"
            variant="light"
            size="sm"
            className="text-accent"
          >
            View All <FontAwesomeIcon icon={faArrowRight} className="ml-1" />
          </Button>
        </div>
        <div className="space-y-4">
          {recentExperience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="pro-card">
                <CardBody className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-base font-medium text-white">
                          {exp.title}
                        </h3>
                        <span className="text-xs px-2 py-0.5 bg-accent/20 text-accent rounded">
                          {exp.date}
                        </span>
                      </div>
                      <p className="text-sm text-accent mb-2">{exp.subtitle}</p>
                      <p className="text-sm text-gray-500">{exp.desc}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Stack Preview */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-white">Tech I Use</h2>
          <Button
            as={Link}
            href="/skills"
            variant="light"
            size="sm"
            className="text-accent"
          >
            See All <FontAwesomeIcon icon={faArrowRight} className="ml-1" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-4 justify-center">
          {siteConfig.skills.tech.slice(0, 8).map((tech, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-2 p-4 pro-card min-w-[80px]"
            >
              <Image
                src={`/${tech}.png`}
                className="w-10 h-10 object-contain"
              />
              <span className="text-xs text-gray-400 capitalize">{tech}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <Card className="pro-card bg-gradient-to-r from-gray-900 to-gray-800">
          <CardBody className="p-10 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Let's Work Together
            </h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>
            <Button
              as={Link}
              href="/contact"
              size="lg"
              className="bg-accent text-white font-medium"
            >
              Get In Touch
            </Button>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
