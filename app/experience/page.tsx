"use client";

import { siteConfig } from "@/config/site";
import { Card, CardBody } from "@nextui-org/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase, faCalendarAlt } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-3">Experience</h1>
          <p className="text-gray-400 text-lg">
            My professional journey over the years
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gray-700 transform md:-translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-8">
            {siteConfig.timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-accent rounded-full transform -translate-x-1/2 z-10" />

                {/* Content Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}
                >
                  <Card className="pro-card">
                    <CardBody className="p-5">
                      {/* Date Badge */}
                      <div
                        className={`flex items-center gap-2 mb-3 ${i % 2 === 0 ? "md:justify-end" : ""}`}
                      >
                        <FontAwesomeIcon
                          icon={faCalendarAlt}
                          className="text-gray-500 text-xs"
                        />
                        <span className="text-xs px-2 py-0.5 bg-accent/20 text-accent rounded">
                          {item.date}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-accent text-sm mb-3">
                        {item.subtitle}
                      </p>

                      {/* Description */}
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </CardBody>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-800"
        >
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-white">
                {siteConfig.timeline.length}
              </p>
              <p className="text-sm text-gray-500">Roles</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">7+</p>
              <p className="text-sm text-gray-500">Years</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">5</p>
              <p className="text-sm text-gray-500">Companies</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
