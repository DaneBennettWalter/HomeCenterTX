import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Phone, Mail, Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  const { t } = useTranslation();

  const navigation = [
    { name: t("home"), href: "/" },
    { name: t("about"), href: "/about" },
    { name: t("resources"), href: "/resources" },
    { name: t("contact"), href: "/contact" },
  ];

  const emergencyContacts = [
    { name: "Crisis Hotline: 988", href: "tel:988" },
    { name: "Mental Health: 1-877-466-0660", href: "tel:+18774660660" },
    { name: "Southside Center: (512) 392-6694", href: "tel:+15123926694" },
    { name: "Women's Center: (512) 396-3404", href: "tel:+15123963404" },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4" data-testid="text-footer-title">
              H.O.M.E. Center
            </h3>
            <p className="text-gray-400 mb-6 max-w-md" data-testid="text-footer-description">
              {t("footerDesc")}
            </p>
            <div className="space-y-2">
              <p className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary-400" />
                <a 
                  href="tel:+15122708433" 
                  className="hover:text-primary-400 transition-colors"
                  data-testid="link-footer-phone"
                >
                  (512) 270-8433
                </a>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary-400" />
                <a 
                  href="mailto:homecenter@homecentertx.com" 
                  className="hover:text-primary-400 transition-colors"
                  data-testid="link-footer-email"
                >
                  homecenter@homecentertx.com
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4" data-testid="text-footer-quick-links">
              {t("quickLinks")}
            </h4>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <div 
                      className="hover:text-primary-400 transition-colors cursor-pointer"
                      data-testid={`link-footer-${item.href.replace("/", "") || "home"}`}
                    >
                      {item.name}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4" data-testid="text-footer-resources">
              {t("resources")}
            </h4>
            <ul className="space-y-2 text-sm">
              {emergencyContacts.map((contact, index) => (
                <li key={index}>
                  <a 
                    href={contact.href} 
                    className="hover:text-primary-400 transition-colors"
                    data-testid={`link-footer-emergency-${index}`}
                  >
                    {contact.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm" data-testid="text-footer-copyright">
              {t("copyright")}
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">{t("followImpact")}</span>
              <div className="flex space-x-3">
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                  data-testid="link-footer-facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                  data-testid="link-footer-twitter"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                  data-testid="link-footer-instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
