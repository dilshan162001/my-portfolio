const Footer = () => {
  return (
    <footer className="py-8 px-6 md:px-16 lg:px-24 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-sm text-muted-foreground">
          © 2026 Portfolio. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
            Twitter
          </a>
          <a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
            LinkedIn
          </a>
          <a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
            Dribbble
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
