"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Intro() {
  const { t } = useLanguage();

  return (
    <section id="about" className="pt-32 pb-16 md:pt-48 md:pb-32 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        {/* Left Column: Text */}
        <div className="md:col-span-2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-8">
            {t.name}
          </h1>
          
          <div className="text-[17px] leading-[1.6] text-gray-800 space-y-5 font-serif">
            <p>
              {t.intro.role}
            </p>
            <p>
              {t.intro.tencent}
            </p>
            <p>
              {t.intro.xingtu_prefix}
              <a 
                href="https://www.gachafun.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-blue-600 hover:underline font-medium"
              >
                {t.intro.xingtu_link}
              </a>
              {t.intro.xingtu_suffix}
            </p>
            <p>
              {t.intro.interests}
            </p>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="md:col-span-1">
          <div className="relative aspect-[3/4] w-full max-w-sm mx-auto md:mr-0 bg-gray-100 overflow-hidden rounded-lg shadow-sm">
             <Image 
               src="/profile.jpg" 
               alt={t.name}
               fill 
               className="object-cover"
               priority
             />
          </div>
        </div>
      </div>
    </section>
  );
}
