import Image from "next/image";

export default function Intro() {
  return (
    <section id="about" className="pt-32 pb-16 md:pt-48 md:pb-32 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        {/* Left Column: Text */}
        <div className="md:col-span-2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-8">
            Zhexi Zhu
          </h1>
          
          <div className="text-[17px] leading-[1.6] text-gray-800 space-y-5 font-serif">
            <p>
              I am an AI Product Manager and Developer, passionate about building products that solve real-world problems. 
              Currently, I am focusing on <a href="#" className="text-blue-600 hover:underline font-medium">Generative AI</a> applications and Human-Computer Interaction.
            </p>
            <p>
              Previously, I worked at [Company Name] where I led the development of [Project Name]. 
              I received my Master&apos;s degree in Computer Science from [University Name].
            </p>
            <p>
              Besides my professional career, I enjoy photography, hiking, and contributing to open-source projects.
            </p>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="md:col-span-1">
          <div className="relative aspect-[3/4] w-full max-w-sm mx-auto md:mr-0 bg-gray-100 overflow-hidden rounded-lg shadow-sm">
             <Image 
               src="/profile.png" 
               alt="Zhexi Zhu" 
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
