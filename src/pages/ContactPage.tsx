import Contact from "@/components/Contact";
import Testimonials from "@/components/Testimonials";
import { useLanguage } from "@/context/LanguageContext";

const ContactPage = () => {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-secondary/40 border-b border-border py-12 md:py-16">
        <div className="container mx-auto px-4 space-y-4">
          <p className="text-sm uppercase tracking-wide text-muted-foreground">{t.navigation.contact}</p>
          <h1 className="text-4xl font-bold text-foreground">{t.contact.title}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">{t.contact.subtitle}</p>
        </div>
      </section>

      <Contact />
      <Testimonials />
    </div>
  );
};

export default ContactPage;




