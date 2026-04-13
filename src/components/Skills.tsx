const skills = [
    { name: "UI/UX Design", level: 95 },
    { name: "React / TypeScript", level: 75 },
    { name: "Brand Identity", level: 85 },
    { name: "Photoshop", level: 75 },
    { name: "Docker", level: 25 },
    { name: "Flutter", level: 55 },
];

const Skills = () => {
    return (
        <section id="skills" className="section-padding bg-section-alt">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-sm font-medium tracking-[0.15em] uppercase text-primary mb-4">
                        Expertise
                    </p>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
                        Skills & Tools
                    </h2>
                </div>

                <div className="grid gap-6">
                    {skills.map((skill) => (
                        <div key={skill.name}>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-foreground">
                                    {skill.name}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    {skill.level}%
                                </span>
                            </div>
                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary rounded-full transition-all duration-1000"
                                    style={{ width: `${skill.level}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;