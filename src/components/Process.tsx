import { FileText, Layout, Palette, Code, Rocket } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/Reveal";

const Process = () => {
  const { t } = useLanguage();
  const section = t.process;
  const icons = [FileText, Layout, Palette, Code, Rocket];

  return (
    <section id="process" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16 space-y-4" variant="up">
          <h2 className="text-4xl font-bold text-foreground">{section.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{section.subtitle}</p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {section.steps.map((step, index) => {
            const Icon = icons[index] ?? FileText;
            return (
              <Reveal
                key={step.title}
                className="relative group h-full"
                delay={0.05 * index}
                variant="up"
              >
                <div className="bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-hover transition-all duration-300 h-full">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-xs font-bold text-white">{step.number}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>

                {/* Connector line - hidden on mobile, shown on lg+ */}
                {index < section.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-3 w-6 h-0.5 bg-border" />
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
