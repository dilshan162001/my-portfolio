const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-16 lg:px-24 py-6 flex items-center justify-between bg-background/80 backdrop-blur-md">
      <a href="#" className="font-heading text-xl font-bold">
        Portfolio<span className="text-primary">.</span>
      </a>
      <div className="hidden md:flex items-center gap-8">
        <a href="#about" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
          About
        </a>
        <a href="#projects" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
          Projects
        </a>
        <a href="#contact" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
