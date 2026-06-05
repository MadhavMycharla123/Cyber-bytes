import { Shield, Terminal, Search, Lock, Network, Code } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Shield,
      title: "Security Tools",
      skills: ["Kali Linux", "Burp Suite", "Metasploit", "Nmap"],
      color: "primary",
    },
    {
      icon: Network,
      title: "Network Analysis",
      skills: ["Wireshark", "Nessus", "Snort", "TCPdump"],
      color: "secondary",
    },
    {
      icon: Search,
      title: "Penetration Testing",
      skills: ["OWASP Top 10", "SQLMap", "Hydra", "John the Ripper"],
      color: "accent",
    },
    {
      icon: Code,
      title: "Programming",
      skills: ["Python", "Bash", "JavaScript", "SQL"],
      color: "primary",
    },
    {
      icon: Lock,
      title: "Cryptography",
      skills: ["AES", "RSA", "SSL/TLS", "Hashing"],
      color: "secondary",
    },
    {
      icon: Terminal,
      title: "Operating Systems",
      skills: ["Linux", "Windows", "macOS", "Virtual Machines"],
      color: "accent",
    },
  ];

  const getColorClass = (color: string) => {
    const colors = {
      primary: "text-primary border-primary/30 hover:border-primary",
      secondary: "text-secondary border-secondary/30 hover:border-secondary",
      accent: "text-accent border-accent/30 hover:border-accent",
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 glow-text">
          Technical <span className="text-primary">Arsenal</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A comprehensive toolkit for identifying vulnerabilities and securing systems
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className={`bg-card p-6 rounded-lg border-2 transition-all duration-300 hover:shadow-glow ${getColorClass(
                  category.color
                )}`}
              >
                <Icon className={`w-10 h-10 mb-4 ${getColorClass(category.color).split(" ")[0]}`} />
                <h3 className="text-xl font-semibold mb-3">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-background/50 rounded-full text-sm border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
