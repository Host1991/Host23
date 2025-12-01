import { Globe } from "lucide-react";
import { languageOptions, useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import type { Language } from "@/locales/translations";

type LanguageSwitcherProps = {
  variant?: "floating" | "inline";
  className?: string;
};

const LanguageSwitcher = ({
  variant = "floating",
  className,
}: LanguageSwitcherProps) => {
  const { language, setLanguage, t } = useLanguage();

  const containerClasses =
    variant === "floating"
      ? cn(
          "fixed top-6 right-6 z-50 flex items-center gap-2 rounded-full border border-border",
          "bg-card/90 px-4 py-2 text-sm font-medium shadow-lg backdrop-blur",
          "supports-[backdrop-filter]:bg-card/70",
          className,
        )
      : cn("flex items-center gap-2 text-sm", className);

  const selectClasses =
    variant === "floating"
      ? "bg-transparent text-foreground focus:outline-none"
      : "bg-background border border-border rounded-lg px-3 py-1.5 text-sm focus:outline-none";

  return (
    <div className={containerClasses} aria-label={t.languageSwitcher.ariaLabel}>
      <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
      <span className="hidden text-xs uppercase tracking-wide text-muted-foreground sm:inline">
        {t.languageSwitcher.label}
      </span>
      <label className="sr-only" htmlFor="language-select">
        {t.languageSwitcher.label}
      </label>
      <select
        id="language-select"
        className={selectClasses}
        value={language}
        onChange={(event) => setLanguage(event.target.value as Language)}
      >
        {languageOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSwitcher;

