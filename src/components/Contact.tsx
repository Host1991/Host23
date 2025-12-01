import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/Reveal";

const Contact = () => {
  const { toast } = useToast();
  const { t, language } = useLanguage();
  const section = t.contact;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: section.toastErrorTitle,
        description: section.toastErrorDescription,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || "/api/message";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          language,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      toast({
        title: section.toastSuccessTitle,
        description: section.toastSuccessDescription,
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Failed to send contact form:", error);
      toast({
        title: section.toastSendErrorTitle,
        description: section.toastSendErrorDescription,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-12 space-y-4" variant="up">
            <h2 className="text-4xl font-bold text-foreground">{section.title}</h2>
            <p className="text-lg text-muted-foreground">{section.subtitle}</p>
          </Reveal>

          <Reveal className="bg-card border border-border rounded-2xl p-8 shadow-card" variant="up" delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  {section.nameLabel}
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder={section.namePlaceholder}
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-background border-input"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  {section.emailLabel}
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder={section.emailPlaceholder}
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-background border-input"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  {section.messageLabel}
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder={section.messagePlaceholder}
                  value={formData.message}
                  onChange={handleChange}
                  className="bg-background border-input min-h-[150px]"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-hover transition-all duration-300"
              >
                <Send className="mr-2 h-5 w-5" />
                {isSubmitting ? section.sendingLabel : section.button}
              </Button>
            </form>

            <div className="mt-8 pt-8 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-4">{section.telegramHint}</p>
              <a
                href={section.telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
              >
                <Mail className="h-5 w-5" />
                {section.telegramHandle}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
