import { GraduationCap, Briefcase, Target } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 glow-text">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-card p-8 rounded-lg border border-primary/20 shadow-card mb-8">
            <p className="text-lg text-foreground/90 leading-relaxed mb-6">
              I'm a passionate cybersecurity professional with a strong foundation in IT support and ethical hacking.
              My journey began with a fascination for understanding how systems work and, more importantly, how they
              can be secured against threats.
            </p>
            <p className="text-lg text-foreground/90 leading-relaxed">
              With hands-on experience in vulnerability assessment, penetration testing, and network security,
              I'm committed to helping organizations build robust defenses against cyber threats while continuously
              expanding my knowledge in this ever-evolving field.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card p-6 rounded-lg border border-secondary/20 hover:border-secondary/50 transition-all duration-300 hover:shadow-glow">
              <GraduationCap className="w-10 h-10 text-secondary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Education</h3>
              <p className="text-muted-foreground">MCA Graduate</p>
              <p className="text-sm text-muted-foreground">Andhra University</p>
            </div>

            <div className="bg-card p-6 rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-glow">
              <Briefcase className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Experience</h3>
              <p className="text-muted-foreground">Desktop Technician</p>
              <p className="text-sm text-muted-foreground">IT Support & Security</p>
            </div>

            <div className="bg-card p-6 rounded-lg border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-glow">
              <Target className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-2">Focus</h3>
              <p className="text-muted-foreground">Ethical Hacking</p>
              <p className="text-sm text-muted-foreground">Penetration Testing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
