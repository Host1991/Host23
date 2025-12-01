import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Laptop, Users, Wrench, MessageSquare } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/Reveal";

const Services = () => {
  const { t } = useLanguage();
  const section = t.services;
  const icons = [Laptop, Users, Wrench, MessageSquare];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16 space-y-4" variant="up">
          <h2 className="text-4xl font-bold text-foreground">{section.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{section.subtitle}</p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {section.items.map((service, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={service.title} delay={0.1 * index} className="h-full" variant="up">
                <Card className="border-border hover:shadow-hover transition-all duration-300 hover:-translate-y-1 bg-card h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
