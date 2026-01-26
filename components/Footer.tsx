"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-500 text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} Zhexi Zhu. {t.footer.rights}
        </p>
        <div className="mt-4 md:mt-0 flex space-x-6">
           <a href="#" className="text-gray-400 hover:text-gray-500 text-sm">Twitter</a>
           <a href="#" className="text-gray-400 hover:text-gray-500 text-sm">GitHub</a>
           <a href="#" className="text-gray-400 hover:text-gray-500 text-sm">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
