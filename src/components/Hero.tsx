import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import heroPhoto from "@/assets/portfolio-1.jpg";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/Reveal";

const Hero = () => {
  const { t } = useLanguage();
  const hero = t.hero;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-secondary overflow-hidden">
      {/* Animated background: microbes vs vitamins */}
      <div className="hero-lab-layer">
        <div className="hero-lab-ring" />

        <div
          className="hero-lab-bubble hero-lab-bubble-microbe"
          style={{
            width: "220px",
            height: "220px",
            top: "8%",
            left: "4%",
            position: "absolute",
          }}
        >
          <span className="text-4xl md:text-5xl">🦠</span>
        </div>

        <div
          className="hero-lab-bubble hero-lab-bubble-vitamin"
          style={{
            width: "200px",
            height: "200px",
            bottom: "6%",
            right: "8%",
            position: "absolute",
          }}
        >
          <span className="text-4xl md:text-5xl">💊</span>
        </div>

        <div
          className="hero-lab-bubble hero-lab-bubble-microbe"
          style={{
            width: "140px",
            height: "140px",
            bottom: "16%",
            left: "40%",
            position: "absolute",
            opacity: 0.8,
          }}
        >
          <span className="text-3xl">🦠</span>
        </div>

        <div
          className="hero-lab-bubble hero-lab-bubble-vitamin"
          style={{
            width: "110px",
            height: "110px",
            top: "22%",
            right: "32%",
            position: "absolute",
            opacity: 0.9,
          }}
        >
          <span className="text-2xl">💊</span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <Reveal className="space-y-8" variant="up">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                {hero.greeting}{" "}
                <span className="text-primary">{hero.highlight}</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl">{hero.subtitle}</p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-hover transition-all duration-300 hover:scale-105"
              >
                {hero.primaryCta}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("portfolio")}
                className="border-2 border-primary text-primary hover:bg-accent"
              >
                {hero.secondaryCta}
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              {hero.stats.map((stat, index) => (
                <Reveal
                  as="div"
                  key={stat}
                  className="flex items-center gap-2"
                  delay={0.1 * index}
                  variant="up"
                >
                  <Check className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">{stat}</span>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Photo */}
          <Reveal className="relative" variant="scale" delay={0.1}>
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-3xl opacity-20" />
              <img
                src={heroPhoto}
                alt="Анатолий — Веб-разработчик"
                className="relative rounded-3xl shadow-hover w-full h-auto object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/30 rounded-full blur-3xl" />
    </section>
  );
};

export default Hero;
