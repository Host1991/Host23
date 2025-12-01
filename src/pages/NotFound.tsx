import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center space-y-2">
        <p className="text-5xl font-black text-primary">404</p>
        <h1 className="text-3xl font-bold">{t.notFound.heading}</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t.notFound.description}</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          {t.notFound.cta}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
