import { Award, CheckCircle } from "lucide-react";

const Certifications = () => {
  const certifications = [
    {
      title: "Cyber Security and Privacy",
      issuer: "NPTEL",
      year: "2024",
      color: "primary",
    },
    {
      title: "ISEA Certified Cyber Hygiene Practitioner",
      issuer: "MEITY",
      year: "2023",
      color: "secondary",
    },
    {
      title: "Artificial Intelligence (Cognizant)",
      issuer: "Forage",
      year: "2024",
      color: "accent",
    },
    {
      title: "Introduction to Cyber Security",
      issuer: "CISCO",
      year: "2023",
      color: "primary",
    },
    {
      title: "Introduction to Network and Cloud Computing",
      issuer: "MICROSOFT",
      year: "2025",
      color: "secondary",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      primary: "border-primary/30 hover:border-primary bg-primary/5",
      secondary: "border-secondary/30 hover:border-secondary bg-secondary/5",
      accent: "border-accent/30 hover:border-accent bg-accent/5",
    };
    return colors[color as keyof typeof colors];
  };

  const getIconColor = (color: string) => {
    const colors = {
      primary: "text-primary",
      secondary: "text-secondary",
      accent: "text-accent",
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="certifications" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 glow-text">
          Certifications & <span className="text-primary">Credentials</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Professional certifications validating my expertise in cybersecurity and technology
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg border-2 transition-all duration-300 hover:shadow-glow ${getColorClasses(
                cert.color
              )}`}
            >
              <div className="flex items-start justify-between mb-4">
                <Award className={`w-10 h-10 ${getIconColor(cert.color)}`} />
                <CheckCircle className={`w-6 h-6 ${getIconColor(cert.color)}`} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
              <p className="text-muted-foreground text-sm mb-1">{cert.issuer}</p>
              <p className={`text-sm font-semibold ${getIconColor(cert.color)}`}>{cert.year}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Continuously pursuing additional certifications in cybersecurity
          </p>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
