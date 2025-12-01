import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/Reveal";

const Testimonials = () => {
  const { t } = useLanguage();
  const section = t.testimonials;

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16 space-y-4" variant="up">
          <h2 className="text-4xl font-bold text-foreground">{section.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{section.subtitle}</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {section.items.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={0.1 * index} className="h-full" variant="up">
              <Card className="border-border hover:shadow-hover transition-all duration-300 bg-card h-full">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  <div className="pt-4 border-t border-border">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
