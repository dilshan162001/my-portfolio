const About = () => {
  return (
    <section id="about" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground">
            About Me
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 leading-tight">
            Passionate about creating <span className="text-primary">meaningful</span> work
          </h2>
        </div>
        <div className="space-y-6">
          <p className="font-body text-muted-foreground leading-relaxed text-lg">
            I am an undergraduate at General Sir John Kotelawala Defence University, currently pursuing a Bachelor of Technology (Hons) in Information and Communication Technology. I am passionate about learning new technologies and improving my knowledge in the field of ICT
          </p>
          <p className="font-body text-muted-foreground leading-relaxed text-lg">
            I enjoy developing my skills in problem-solving, communication, and teamwork, and I am eager to gain practical experience to build a successful career in the technology industry.
          </p>
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
            <div>
              <p className="font-heading text-3xl font-bold text-primary">5+</p>
              <p className="font-body text-sm text-muted-foreground mt-1">Projects</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-primary">6+</p>
              <p className="font-body text-sm text-muted-foreground mt-1">Months</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-primary">3</p>
              <p className="font-body text-sm text-muted-foreground mt-1">Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
