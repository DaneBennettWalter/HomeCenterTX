import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { Moon, Sun, Globe, Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ui/theme-provider";
import { useLanguage } from "@/components/ui/language-provider";

export function Header() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: t("home"), href: "/" },
    { name: t("aboutServices"), href: "/about" },
    { name: t("getInvolved"), href: "/get-involved" },
  ];

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "es" : "en");
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <div 
                className="text-2xl font-bold text-primary-600 dark:text-primary-400 cursor-pointer" 
                data-testid="logo-home"
              >
                H.O.M.E.
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                <div
                  className={`text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-pointer ${
                    location === item.href ? "text-primary-600 dark:text-primary-400 font-medium" : ""
                  }`}
                  data-testid={`nav-${item.href.replace("/", "") || "home"}`}
                >
                  {item.name}
                </div>
              </Link>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center space-x-1"
              data-testid="button-language-toggle"
            >
              <Globe className="h-4 w-4" />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </Button>

            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>

            {/* Emergency Contact */}
            <a
              href="tel:+15122708433"
              className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-emergency-500 text-white rounded-md hover:bg-emergency-600 transition-colors"
              data-testid="link-emergency-phone"
            >
              <Phone className="h-4 w-4" />
              <span className="font-medium">{t("emergencyPhone")}</span>
            </a>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="px-4 py-3 space-y-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                <div
                  className={`block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 py-2 cursor-pointer ${
                    location === item.href ? "text-primary-600 dark:text-primary-400 font-medium" : ""
                  }`}
                  onClick={closeMobileMenu}
                  data-testid={`nav-mobile-${item.href.replace("/", "") || "home"}`}
                >
                  {item.name}
                </div>
              </Link>
            ))}
            <a
              href="tel:+15122708433"
              className="flex items-center space-x-2 px-4 py-2 bg-emergency-500 text-white rounded-md w-fit"
              onClick={closeMobileMenu}
              data-testid="link-mobile-emergency-phone"
            >
              <Phone className="h-4 w-4" />
              <span>{t("emergencyPhone")}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
