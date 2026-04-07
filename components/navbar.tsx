"use client";

import {
  Navbar as NextUINavbar,
  NavbarContent,
  NavbarBrand,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@nextui-org/navbar";
import { Link } from "@nextui-org/link";
import NextLink from "next/link";
import { useState } from "react";

import { Button } from "@nextui-org/button";
import { siteConfig } from "@/config/site";
import { Image } from "@nextui-org/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

const navItems = [
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <NextUINavbar
      maxWidth="xl"
      position="sticky"
      className="bg-black/80 backdrop-blur-md"
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <NextLink className="flex justify-start items-center gap-2" href="/">
            <div className="h-8 w-8 rounded-lg overflow-hidden">
              <Image
                src={siteConfig.icon}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-bold text-white">{siteConfig.name}</p>
          </NextLink>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop Navigation */}
      <NavbarContent className="hidden md:flex basis-1/5" justify="center">
        {navItems.map((item) => (
          <NavbarItem key={item.name}>
            <NextLink
              href={item.href}
              className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
            >
              {item.name}
            </NextLink>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent className="basis-1/5" justify="end">
        <Button
          as={Link}
          href="https://docs.google.com/document/d/1kGPC5AgCv93KYQnjqGTialauNItIJ1j0ohscnGqKaaQ/edit?usp=sharing"
          target="_blank"
          size="sm"
          className="hidden md:flex bg-accent text-white"
        >
          <FontAwesomeIcon icon={faDownload} className="mr-2" />
          CV
        </Button>

        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden text-gray-400"
        />
      </NavbarContent>

      {/* Mobile Menu */}
      <NavbarMenu className="bg-black/95 pt-6">
        {navItems.map((item) => (
          <NavbarMenuItem key={item.name}>
            <NextLink
              href={item.href}
              className="w-full text-lg text-gray-300 hover:text-white py-2 block"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </NextLink>
          </NavbarMenuItem>
        ))}
        <NavbarMenuItem className="mt-4">
          <Button
            as={Link}
            href="https://docs.google.com/document/d/1kGPC5AgCv93KYQnjqGTialauNItIJ1j0ohscnGqKaaQ/edit?usp=sharing"
            target="_blank"
            size="sm"
            className="bg-accent text-white"
          >
            <FontAwesomeIcon icon={faDownload} className="mr-2" />
            Download CV
          </Button>
        </NavbarMenuItem>
      </NavbarMenu>
    </NextUINavbar>
  );
};
