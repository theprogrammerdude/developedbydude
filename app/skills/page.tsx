"use client";

import { siteConfig } from "@/config/site";
import { Card, CardBody, CardHeader } from "@nextui-org/card";
import { Image } from "@nextui-org/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMobileAlt,
  faCode,
  faServer,
  faCloud,
  faDatabase,
  faTools,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const skillCategories = [
  {
    name: "Mobile Development",
    icon: faMobileAlt,
    techs: ["Flutter", "Android", "iOS", "React Native", "Ionic"],
    color: "blue",
  },
  {
    name: "Frontend",
    icon: faCode,
    techs: ["React", "Next.js", "Angular", "Vue", "Tailwind"],
    color: "purple",
  },
  {
    name: "Backend",
    icon: faServer,
    techs: ["Node.js", "Express", "REST APIs", "GraphQL"],
    color: "green",
  },
  {
    name: "Databases",
    icon: faDatabase,
    techs: ["MongoDB", "RethinkDB", "Firebase", "PostgreSQL"],
    color: "yellow",
  },
  {
    name: "Cloud & DevOps",
    icon: faCloud,
    techs: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    color: "orange",
  },
  {
    name: "Tools",
    icon: faTools,
    techs: ["Git", "VS Code", "Figma", "Linux", "NPM"],
    color: "pink",
  },
];

const techLogos: Record<string, string> = {
  flutter: "/flutter.png",
  android: "/android.png",
  ios: "/apple.png",
  "react native": "/android.png",
  ionic: "/ionic.png",
  react: "/node.png",
  "next.js": "/next.svg",
  angular: "/angular.png",
  vue: "/node.png",
  tailwind: "/tailwind.png",
  "node.js": "/node.png",
  express: "/node.png",
  mongodb: "/mongodb.png",
  rethinkdb: "/rethinkdb.png",
  firebase: "/firebase.png",
  aws: "/aws.png",
  git: "/node.png",
  linux: "/linux.png",
};

const getColorClass = (color: string) => {
  const colors: Record<string, string> = {
    blue: "from-blue-500/20 to-blue-600/10 border-blue-500/30",
    purple: "from-purple-500/20 to-purple-600/10 border-purple-500/30",
    green: "from-green-500/20 to-green-600/10 border-green-500/30",
    yellow: "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30",
    orange: "from-orange-500/20 to-orange-600/10 border-orange-500/30",
    pink: "from-pink-500/20 to-pink-600/10 border-pink-500/30",
  };
  return colors[color] || colors.blue;
};

const getTextColor = (color: string) => {
  const colors: Record<string, string> = {
    blue: "text-blue-400",
    purple: "text-purple-400",
    green: "text-green-400",
    yellow: "text-yellow-400",
    orange: "text-orange-400",
    pink: "text-pink-400",
  };
  return colors[color] || colors.blue;
};

export default function Skills() {
  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-3">Skills</h1>
          <p className="text-gray-400 text-lg">
            Technologies and tools I work with
          </p>
        </motion.div>

        {/* Tech Stack Images */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-lg font-medium text-white mb-6">Technologies</h2>
          <div className="flex flex-wrap gap-4">
            {siteConfig.skills.tech.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 px-4 py-3 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
              >
                <Image
                  src={`/${tech}.png`}
                  className="w-8 h-8 object-contain"
                />
                <span className="text-gray-300 capitalize">{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Platform Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-lg font-medium text-white mb-6">Platforms</h2>
          <div className="flex flex-wrap gap-4">
            {siteConfig.os.map((os, i) => (
              <motion.div
                key={os}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3 px-4 py-3 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
              >
                <Image src={`/${os}.png`} className="w-6 h-6 object-contain" />
                <span className="text-gray-300 capitalize">{os}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skill Categories Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-medium text-white mb-6">By Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, i) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <Card
                  className={`pro-card bg-gradient-to-br ${getColorClass(category.color)}`}
                >
                  <CardBody className="p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-gray-800/50 flex items-center justify-center">
                        <FontAwesomeIcon
                          icon={category.icon}
                          className={getTextColor(category.color)}
                        />
                      </div>
                      <h3 className="text-white font-medium">
                        {category.name}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.techs.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-gray-800/50 text-gray-400 text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Learning & Interests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <Card className="pro-card">
            <CardBody className="p-6">
              <h3 className="text-lg font-medium text-white mb-4">
                Currently Learning
              </h3>
              <div className="flex flex-wrap gap-2">
                {["TypeScript", "GraphQL", "Redis", "gRPC", "WebSockets"].map(
                  (tech, i) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-accent/10 text-accent text-sm rounded-lg"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6"
        >
          <Card className="pro-card">
            <CardBody className="p-6">
              <h3 className="text-lg font-medium text-white mb-4">
                My Approach
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {siteConfig.skills.heading}
              </p>
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
