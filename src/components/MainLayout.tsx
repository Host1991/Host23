import { Link, useNavigate, Outlet } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { NavLink as RouterNavLink } from "@/components/NavLink";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const MainLayout = () => {
  const { t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { to: "/", label: t.navigation.home },
    { to: "/services", label: t.navigation.services },
    { to: "/portfolio", label: t.navigation.portfolio },
    { to: "/about", label: t.navigation.about },
    { to: "/contact", label: t.navigation.contact },
  ];

  const handleSelect = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/" className="text-xl font-semibold tracking-tight">
            Анатолий
          </Link>

          <nav className="hidden md:flex items-center gap-6 ml-8">
            {navItems.map((item) => (
              <RouterNavLink
                key={item.to}
                to={item.to}
                className="text-sm text-muted-foreground transition-colors"
                activeClassName="text-foreground font-semibold"
              >
                {item.label}
              </RouterNavLink>
            ))}
          </nav>

          <div className="ml-auto hidden md:block">
            <LanguageSwitcher variant="inline" />
          </div>

          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label="Toggle navigation menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background px-4 pb-4">
            <nav className="flex flex-col gap-3 py-3">
              {navItems.map((item) => (
                <button
                  key={item.to}
                  className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => handleSelect(item.to)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <LanguageSwitcher variant="inline" className="w-full justify-between" />
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-secondary/50 py-8 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>{t.footer.rights}</p>
            <p className="mt-2">{t.footer.services}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;




