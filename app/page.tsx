import Navbar from "@/components/Navbar";
import Intro from "@/components/Intro";
import Projects from "@/components/Projects";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <div className="flex flex-col">
        <Intro />
        <Projects />
        <Blog />
        <Footer />
      </div>
    </main>
  );
}
