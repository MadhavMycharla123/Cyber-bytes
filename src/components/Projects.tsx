import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Web Vulnerability Scanner",
      description:
        "Automated tool for detecting common web vulnerabilities including XSS, SQL injection, and security misconfigurations. Built with Python and integrated with OWASP standards.",
      tech: ["Python", "Selenium", "BeautifulSoup", "OWASP"],
      gradient: "from-primary/20 to-secondary/20",
    },
    {
      title: "Encryption/Decryption App",
      description:
        "Simple yet effective encryption tool implementing various cipher algorithms. Features a user-friendly interface for encrypting and decrypting text using multiple encryption methods.",
      tech: ["Python", "Cryptography", "AES", "RSA"],
      gradient: "from-secondary/20 to-accent/20",
    },
    {
      title: "Password Strength Checker",
      description:
        "Interactive tool that analyzes password security and provides real-time feedback. Evaluates complexity, entropy, and common vulnerability patterns with actionable recommendations.",
      tech: ["JavaScript", "Regex", "Security", "HTML/CSS"],
      gradient: "from-accent/20 to-primary/20",
    },
    {
      title: "Simple Network Scanner",
      description:
        "Lightweight network scanning utility for discovering devices and open ports on local networks. Provides quick insights into network topology and potential security gaps.",
      tech: ["Python", "Socket", "Threading", "Network Analysis"],
      gradient: "from-primary/20 to-accent/20",
    },
    {
      title: "Information Gathering Based OSINT Website",
      description:
        "Comprehensive OSINT platform for gathering and analyzing publicly available information. Integrates multiple data sources for reconnaissance and intelligence gathering with ethical considerations.",
      tech: ["Python", "APIs", "Web Scraping", "Data Analysis"],
      gradient: "from-secondary/20 to-primary/20",
    },
    {
      title: "Personal Portfolio",
      description:
        "Modern and responsive portfolio website showcasing cybersecurity projects and skills. Built with React and features smooth animations, dark mode, and optimized performance.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      gradient: "from-accent/20 to-secondary/20",
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 glow-text">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Real-world cybersecurity solutions and tools I've built
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-card rounded-lg border border-primary/20 overflow-hidden hover:shadow-glow-lg transition-all duration-300 group"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/50 text-primary hover:bg-primary/10"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-secondary/50 text-secondary hover:bg-secondary/10"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
