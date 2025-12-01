import { Badge } from "@/components/ui/badge";
import { Code2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/Reveal";

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Git",
  "Figma",
];

const About = () => {
  const { t } = useLanguage();
  const section = t.about;

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <Reveal className="space-y-6" variant="left" rootMargin="-10% 0px">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full">
              <Code2 className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-accent-foreground">{section.badge}</span>
            </div>
            
            <h2 className="text-4xl font-bold text-foreground">{section.title}</h2>

            <div className="space-y-4 text-muted-foreground">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Technologies */}
          <Reveal className="space-y-6" variant="right" rootMargin="-10% 0px">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-card">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                {section.technologiesTitle}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {technologies.map((tech, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="px-4 py-2 text-sm font-medium bg-accent hover:bg-accent/80 text-accent-foreground"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground">{section.technologiesNote}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
