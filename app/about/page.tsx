"use client";

import { siteConfig } from "@/config/site";
import { Card, CardBody } from "@nextui-org/card";
import { Image } from "@nextui-org/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faLocationDot,
  faCalendar,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: faGraduationCap,
    label: "Physics Graduate",
    value: "B.Sc. Physics Hons",
  },
  { icon: faLocationDot, label: "Based in", value: "India" },
  { icon: faCalendar, label: "Experience", value: "7+ Years" },
  { icon: faHeart, label: "Focus", value: "Full-Stack Development" },
];

const interests = [
  "Mobile App Development",
  "Cloud Architecture",
  "System Design",
  "Open Source",
  "Tech Blogging",
  "Mentoring",
];

export default function About() {
  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-3">About Me</h1>
          <p className="text-gray-400 text-lg">Get to know me better</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card className="pro-card sticky top-24">
              <CardBody className="p-6 text-center">
                <div className="w-40 h-40 mx-auto mb-6 rounded-2xl overflow-hidden border-2 border-gray-700">
                  <Image
                    src={siteConfig.icon}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-xl font-semibold text-white mb-1">
                  {siteConfig.name}
                </h2>
                <p className="text-accent mb-4">{siteConfig.alias}</p>

                {/* Quick Info */}
                <div className="space-y-3 text-left">
                  {highlights.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center">
                        <FontAwesomeIcon
                          icon={item.icon}
                          className="text-accent text-sm"
                        />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">{item.label}</p>
                        <p className="text-sm text-gray-300">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <p className="text-xs text-gray-500 mb-3">Connect with me</p>
                  <div className="flex justify-center gap-4">
                    {siteConfig.links.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-accent hover:bg-gray-700 transition-colors"
                      >
                        <span className="capitalize text-xs">
                          {link.name[0]}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </CardBody>
            </Card>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* My Story */}
            <Card className="pro-card">
              <CardBody className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  My Story
                </h3>
                <div className="space-y-4 text-gray-400 leading-relaxed">
                  <p>{siteConfig.intro}</p>
                  <p>{siteConfig.about}</p>
                </div>
              </CardBody>
            </Card>

            {/* What I Do */}
            <Card className="pro-card">
              <CardBody className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  What I Do
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Full-Stack Development",
                      desc: "Building end-to-end applications with modern technologies",
                    },
                    {
                      title: "Mobile Apps",
                      desc: "Creating cross-platform mobile experiences",
                    },
                    {
                      title: "Cloud Solutions",
                      desc: "Designing scalable and reliable cloud infrastructure",
                    },
                    {
                      title: "Technical Leadership",
                      desc: "Guiding teams and architecting solutions",
                    },
                  ].map((item, i) => (
                    <div key={i} className="p-4 bg-gray-800/50 rounded-lg">
                      <h4 className="text-white font-medium mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Interests */}
            <Card className="pro-card">
              <CardBody className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Interests & Passions
                </h3>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-gray-800 text-gray-400 rounded-lg text-sm"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Fun Facts */}
            <Card className="pro-card">
              <CardBody className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Fun Facts
                </h3>
                <div className="space-y-3 text-gray-400">
                  <p>
                    • Self-taught programmer - started with WordPress in 2016
                  </p>
                  <p>• Physics graduate who fell in love with coding</p>
                  <p>
                    • Built and released apps on both Play Store & App Store
                  </p>
                  <p>• Love solving complex problems and learning new tech</p>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
