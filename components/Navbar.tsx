"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "zh" : "en");
  };

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Left: Name */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900">
              Zhexi Zhu
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden sm:flex sm:space-x-8">
            <Link
              href="#about"
              className="border-transparent text-gray-600 hover:text-blue-600 inline-flex items-center px-1 pt-1 border-b-2 hover:border-blue-600 text-[15px] font-medium transition-colors"
            >
              {t.navbar.about}
            </Link>
            <Link
              href="#projects"
              className="border-transparent text-gray-600 hover:text-blue-600 inline-flex items-center px-1 pt-1 border-b-2 hover:border-blue-600 text-[15px] font-medium transition-colors"
            >
              {t.navbar.projects}
            </Link>
            <Link
              href="#blog"
              className="border-transparent text-gray-600 hover:text-blue-600 inline-flex items-center px-1 pt-1 border-b-2 hover:border-blue-600 text-[15px] font-medium transition-colors"
            >
              {t.navbar.blog}
            </Link>
          </div>

          {/* Right: Social Icons & Language Switcher */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium mr-2"
            >
              <Globe size={18} />
              <span>{language === "en" ? "中文" : "English"}</span>
            </button>
            <div className="h-4 w-px bg-gray-300 mx-2 hidden sm:block"></div>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">
              <Github size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="mailto:hello@example.com" className="text-gray-400 hover:text-blue-500 transition-colors">
              <Mail size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-700 transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
