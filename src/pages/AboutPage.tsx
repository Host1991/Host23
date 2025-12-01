import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import { useLanguage } from "@/context/LanguageContext";

const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-secondary/40 border-b border-border py-12 md:py-16">
        <div className="container mx-auto px-4 space-y-4">
          <p className="text-sm uppercase tracking-wide text-muted-foreground">{t.navigation.about}</p>
          <h1 className="text-4xl font-bold text-foreground">{t.about.title}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">{t.about.paragraphs[0]}</p>
        </div>
      </section>

      <About />
      <Process />
      <Services />
    </div>
  );
};

export default AboutPage;




