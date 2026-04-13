import { Mail, ArrowUpRight } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto text-center">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground">
          Get in Touch
        </p>
        <h2 className="font-heading text-4xl md:text-6xl font-bold mt-4">
          Let's work <span className="text-primary">together</span>
        </h2>
        <p className="font-body text-lg text-muted-foreground mt-6 max-w-lg mx-auto">
          Have a project in mind? I'd love to hear about it. Let's create something amazing.
        </p>
        <a
          href="mailto:dtharusha888@gmail.com"
          className="inline-flex items-center gap-3 mt-10 px-8 py-4 bg-primary text-primary-foreground font-body text-sm font-medium tracking-wider uppercase rounded-full hover:opacity-90 transition-opacity"
        >
          <Mail size={18} />
          Say Hello
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
};

export default Contact;
