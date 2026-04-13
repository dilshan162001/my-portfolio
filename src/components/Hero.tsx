import { ArrowUpRight } from "lucide-react";
import heroArt from "@/assets/my1.png";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center px-6 md:px-16 lg:px-24 py-20">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground animate-fade-up">
            STUDENT & ASPIRING DEVELOPER
          </p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mt-6 leading-[0.95] animate-fade-up-delay">
            Hi, I'm
            <br />
            Tharusha
            <br />
            <span className="text-primary">Dilshan</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground mt-8 max-w-md leading-relaxed animate-fade-up-delay-2">
            I am learning web development and building projects to improve my skills in React,Flutter JavaScript, and UI design.
          </p>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 mt-10 font-body text-sm font-medium tracking-wider uppercase border-b-2 border-primary pb-1 text-foreground hover:text-primary transition-colors animate-fade-up-delay-2"
          >
            View Projects <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="relative animate-fade-up-delay">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={heroArt}
              alt="Abstract art"
              width={1024}
              height={1024}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-primary opacity-20" />
          <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full border-2 border-primary opacity-30" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
