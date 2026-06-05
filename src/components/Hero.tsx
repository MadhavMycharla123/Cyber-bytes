import { useEffect, useState } from "react";
import { Shield, Terminal, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const [text, setText] = useState("");
  const fullText = "Cybersecurity Analyst & Ethical Hacker";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 cyber-grid opacity-10"></div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon cluster */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="animate-bounce" style={{ animationDelay: "0s" }}>
              <Shield className="w-12 h-12 text-primary" />
            </div>
            <div className="animate-bounce" style={{ animationDelay: "0.2s" }}>
              <Terminal className="w-12 h-12 text-secondary" />
            </div>
            <div className="animate-bounce" style={{ animationDelay: "0.4s" }}>
              <Lock className="w-12 h-12 text-accent" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4 glow-text">
            Hi, I'm <span className="text-primary">Madhav</span>
          </h1>

          <div className="h-16 mb-8">
            <p className="text-2xl md:text-3xl text-secondary font-mono">
              {text}
              <span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Desktop Technician | MCA Graduate | Passionate about securing digital infrastructures
            and uncovering vulnerabilities through ethical hacking and penetration testing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-lg"
            >
              View Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="border-primary text-primary hover:bg-primary/10"
            >
              Contact Me
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-16 max-w-2xl mx-auto">
            {[
              { value: "4+", label: "Projects" },
              { value: "5+", label: "Certifications" },
              { value: "2+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label} className="bg-card/50 backdrop-blur p-4 rounded-lg border border-primary/20">
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
