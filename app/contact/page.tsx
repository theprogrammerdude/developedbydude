"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Card, CardBody } from "@nextui-org/card";
import { Image } from "@nextui-org/image";
import { Button } from "@nextui-org/button";
import { Input, Textarea } from "@nextui-org/input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faYoutube,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";

const socialLinks = [
  {
    name: "github",
    icon: faGithub,
    url: siteConfig.links.find((l) => l.name === "github")?.url,
  },
  {
    name: "linkedin",
    icon: faLinkedin,
    url: siteConfig.links.find((l) => l.name === "linkedin")?.url,
  },
  {
    name: "youtube",
    icon: faYoutube,
    url: siteConfig.links.find((l) => l.name === "youtube")?.url,
  },
  {
    name: "instagram",
    icon: faInstagram,
    url: siteConfig.links.find((l) => l.name === "instagram")?.url,
  },
];

const contactInfo = [
  {
    icon: faPhone,
    label: "Phone",
    value: siteConfig.contact.phone[0],
    href: `tel:${siteConfig.contact.phone[0]}`,
  },
  {
    icon: faEnvelope,
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: faMapMarkerAlt,
    label: "Location",
    value: "India",
    href: null,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleSendMessage = () => {
    const { name, email, subject, message } = formData;

    // Validation - check all fields are filled
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError("Please fill in all fields before sending");
      return;
    }

    setError("");

    // Build WhatsApp message
    const whatsappMessage = `Hi Shashank! 👋%0A%0AName: ${name}%0AEmail: ${email}%0ASubject: ${subject}%0A%0AMessage: ${message}`;

    // Open WhatsApp with message (using first phone number)
    const phoneNumber = siteConfig.contact.phone[0].replace(/\D/g, "");
    const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${whatsappMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-3">Contact</h1>
          <p className="text-gray-400 text-lg">
            Let's get in touch - I'd love to hear from you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Profile Card */}
            <Card className="pro-card">
              <CardBody className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-gray-700">
                    <Image
                      src={siteConfig.icon}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">
                      {siteConfig.name}
                    </h2>
                    <p className="text-accent">{siteConfig.alias}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Feel free to reach out for collaborations, opportunities, or
                  just to say hello. I'll try my best to get back to you as soon
                  as possible!
                </p>
              </CardBody>
            </Card>

            {/* Contact Methods */}
            <Card className="pro-card">
              <CardBody className="p-6 space-y-4">
                {contactInfo.map((info, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-4 ${info.href ? "cursor-pointer hover:text-accent" : ""}`}
                    onClick={() => info.href && window.open(info.href)}
                  >
                    <div className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={info.icon}
                        className="text-accent"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">{info.label}</p>
                      <p className="text-gray-300">{info.value}</p>
                    </div>
                  </div>
                ))}
              </CardBody>
            </Card>

            {/* Social Links */}
            <Card className="pro-card">
              <CardBody className="p-6">
                <h3 className="text-white font-medium mb-4">Connect with me</h3>
                <div className="flex gap-3">
                  {socialLinks.map((social, i) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-accent hover:bg-gray-700 transition-colors"
                    >
                      <FontAwesomeIcon icon={social.icon} />
                    </a>
                  ))}
                </div>
              </CardBody>
            </Card>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="pro-card">
              <CardBody className="p-6">
                <h3 className="text-xl font-semibold text-white mb-6">
                  Send a Message
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      isRequired
                      type="text"
                      label="Name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      classNames={{
                        input: "bg-gray-800",
                        inputWrapper:
                          "bg-gray-800 border-gray-700 hover:border-gray-600",
                      }}
                    />
                    <Input
                      isRequired
                      type="email"
                      label="Email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      classNames={{
                        input: "bg-gray-800",
                        inputWrapper:
                          "bg-gray-800 border-gray-700 hover:border-gray-600",
                      }}
                    />
                  </div>
                  <Input
                    isRequired
                    type="text"
                    label="Subject"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    classNames={{
                      input: "bg-gray-800",
                      inputWrapper:
                        "bg-gray-800 border-gray-700 hover:border-gray-600",
                    }}
                  />
                  <Textarea
                    isRequired
                    label="Message"
                    placeholder="Write your message here..."
                    minRows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    classNames={{
                      input: "bg-gray-800",
                      inputWrapper:
                        "bg-gray-800 border-gray-700 hover:border-gray-600",
                    }}
                  />
                  {error && (
                    <p className="text-red-400 text-sm text-center">{error}</p>
                  )}
                  <Button
                    type="button"
                    color="primary"
                    size="lg"
                    className="w-full font-medium"
                    onClick={handleSendMessage}
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="mr-2" />
                    Send via WhatsApp
                  </Button>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
