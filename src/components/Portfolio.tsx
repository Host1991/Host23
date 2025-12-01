import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/Reveal";

const Portfolio = () => {
  const { t } = useLanguage();
  const section = t.portfolio;

  return (
    <section id="portfolio" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16 space-y-4" variant="up">
          <h2 className="text-4xl font-bold text-foreground">{section.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{section.subtitle}</p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {section.projects.map((project, index) => (
            <Reveal key={project.title} delay={0.1 * index} className="h-full" variant="up">
              <Card className="overflow-hidden border-border hover:shadow-hover transition-all duration-300 hover:-translate-y-1 bg-card">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
