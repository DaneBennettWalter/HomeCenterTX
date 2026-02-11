import { useTranslation } from "react-i18next";
import { Home as HomeIcon, Medal, HandHeart, TrendingUp, Users, Baby, Phone, MapPin, Clock, AlertTriangle, Heart, Stethoscope, Building2, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function About() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("about");

  const boardMembers = [
    {
      name: "Joyce Berryman",
      title: t("president"),
      image: "https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/e38c8b28-9cd0-4730-9ff9-846e823bec12/IMG_9014.jpg",
      description: t("joyceBerrymanDesc")
    },
    {
      name: "Scott Cove",
      title: t("vicePresident"),
      image: "https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/8670be2e-844c-494b-b49f-04aa5539597b/IMG_9012.jpg",
      description: t("scottCoveDesc")
    },
    {
      name: "Kaycee Baker",
      title: t("secretary"),
      image: "https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/1ddf8c7f-9c28-4aa8-8548-f00f14603ab4/PXL_20240227_175417373%7E2.jpg",
      description: t("kayceeBakerDesc")
    },
    {
      name: "James Summers",
      title: t("treasurer"),
      image: "https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/b2493b9f-9578-44f7-8b32-44e3a99f4c27/IMG_9006-preview+2.jpg",
      description: t("jamesSummersDesc")
    },
    {
      name: "Anita Ingle",
      title: t("committeeChair"),
      image: "https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/84742fe1-7266-495d-a005-5c765a224f64/IMG_7074.jpg",
      description: t("anitaIngleDesc")
    }
  ];

  const dataPoints = [
    { year: "2020", value: "103", description: t("unshelteredFirstCount") },
    { year: "2022", value: "32", description: t("childrenUnsheltered") },
    { year: "2024", value: "210", description: t("unhoused2024") },
    { year: "2023", value: "6", description: t("familiesRehoused") },
    { year: "2023", value: "13", description: t("veteransServed") },
    { year: "2022", value: "300", description: t("familiesServedYear") }
  ];

  const emergencyContacts = [
    { name: "H.O.M.E. Center", phone: "(512) 270-8433", href: "tel:+15122708433" },
    { name: t("mentalHealthCrisis"), phone: "988", href: "tel:988" },
    { name: t("crisisHotline"), phone: "1-877-466-0660", href: "tel:+18774660660" }
  ];

  const foodUtilitiesResources = [
    {
      name: "Southside Community Center",
      phone: "(512) 392-6694",
      address: "518 Guadalupe St, San Marcos",
      description: "Daily hot meal at 5 PM • Rental & Utility Assistance, Family Shelter",
      website: "www.southsidecommunitycenter.org"
    },
    {
      name: "Hays County Food Bank",
      phone: "(512) 392-8300", 
      address: "220 Herndon Street, San Marcos",
      description: "Food assistance twice weekly max",
      website: "www.haysfoodbank.org"
    },
    {
      name: "Community Action Inc.",
      phone: "(512) 392-1161",
      address: "215 Reimer Avenue, Suite 130", 
      description: "Utility assistance, education, health services",
      website: "www.communityaction.com"
    },
    {
      name: "Senior Nutrition Program",
      phone: "(512) 353-5018",
      address: "1201 Thorpe Lane, San Marcos",
      description: "Nutrition services for seniors"
    },
    {
      name: "Salvation Army of Hays County",
      phone: "(512) 754-8541",
      address: "300 S. CM Allen Pkwy, Ste 200 A",
      description: "Emergency services when funds available"
    }
  ];

  const housingResources = [
    {
      name: "Hays-Caldwell Women's Center", 
      phone: "(512) 396-3404",
      description: "Battered women's shelter • Trauma/abuse counseling (all genders)"
    },
    {
      name: "San Marcos Housing Authority",
      phone: "(512) 353-5058",
      address: "1201 Thorpe Ln, San Marcos",
      description: "Public housing assistance",
      website: "www.smpha.org"
    }
  ];

  const healthResources = [
    {
      name: "Scheib Mental Health Center",
      phone: "(512) 392-7151",
      address: "1200 N. Bishop St, San Marcos", 
      description: "Mental health, medical, veterans services • Medicare/Medicaid accepted",
      website: "www.scheibcenter.org",
      hours: "Monday-Friday 8-11 AM and 1-3 PM for intake"
    },
    {
      name: "CommuniCare",
      phone: "(512) 978-9015", 
      address: "2000 Medical Dr, San Marcos",
      description: "Medical services • Sliding scale fees"
    }
  ];

  return (
    <div className="min-h-screen py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl lg:text-4xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-6" data-testid="text-page-title">
            {t("aboutServices")}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto" data-testid="text-page-subtitle">
            {t("aboutServicesSubtitle")}
          </p>
        </div>

        {/* Section Navigation Buttons */}
        <div className="mb-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant={activeTab === "about" ? "default" : "outline"}
            onClick={() => setActiveTab("about")}
            className="flex items-center gap-2 px-6 py-3 text-base"
            data-testid="button-about"
          >
            <Info className="w-4 h-4" />
            <span>About</span>
          </Button>
          <Button
            variant={activeTab === "resources" ? "default" : "outline"}
            onClick={() => setActiveTab("resources")}
            className="flex items-center gap-2 px-6 py-3 text-base"
            data-testid="button-services"
          >
            <Building2 className="w-4 h-4" />
            <span>Services</span>
          </Button>
        </div>

        {/* About Section */}
        {activeTab === "about" && (
          <div className="space-y-16">

        {/* H.O.M.E. Acronym */}
        <div className="mb-16">
          <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 text-center" data-testid="text-home-acronym">
            {t("homeAcronymTitle")}
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white dark:bg-gray-800" data-testid="card-homeless">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
                  <HomeIcon className="text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  H - {t("homeless")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t("homelessDefinition")}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white dark:bg-gray-800" data-testid="card-outreach">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-hope-100 dark:bg-hope-900 rounded-lg flex items-center justify-center mb-4">
                  <HandHeart className="text-hope-600 dark:text-hope-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  O - {t("outreach")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t("outreachDefinition")}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white dark:bg-gray-800" data-testid="card-mitigation">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-emergency-100 dark:bg-emergency-900 rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-emergency-600 dark:text-emergency-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  M - {t("mitigation")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t("mitigationDefinition")}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white dark:bg-gray-800" data-testid="card-emergency">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  E - {t("emergency")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t("emergencyDefinition")}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Core Programs */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-white dark:bg-gray-800" data-testid="card-case-management">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-6">
                <HomeIcon className="text-primary-600 dark:text-primary-400 text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                {t("caseManagement")}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t("caseManagementDesc")}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800" data-testid="card-veterans-program">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-hope-100 dark:bg-hope-900 rounded-lg flex items-center justify-center mb-6">
                <Medal className="text-hope-600 dark:text-hope-400 text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                {t("veteransProgram")}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t("veteransProgramDesc")}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800" data-testid="card-emergency-response">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-emergency-100 dark:bg-emergency-900 rounded-lg flex items-center justify-center mb-6">
                <HandHeart className="text-emergency-600 dark:text-emergency-400 text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                {t("emergencyResponse")}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t("emergencyResponseDesc")}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Board of Directors */}
        <div className="mb-16">
          <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-12 text-center" data-testid="text-board-title">
            {t("meetOurBoard")}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {boardMembers.map((member, index) => (
              <Card key={index} className="bg-white dark:bg-gray-800 overflow-hidden" data-testid={`card-board-member-${index}`}>
                <img
                  src={member.image}
                  alt={`${member.name}, ${member.title} of H.O.M.E. Center Board of Directors`}
                  className="w-full h-64 object-cover"
                  data-testid={`img-board-member-${index}`}
                />
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2" data-testid={`text-board-name-${index}`}>
                    {member.name}
                  </h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-3" data-testid={`text-board-title-${index}`}>
                    {member.title}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm" data-testid={`text-board-description-${index}`}>
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Organizational History */}
        <div className="mb-16 bg-gray-50 dark:bg-gray-900 rounded-xl p-8">
          <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 text-center" data-testid="text-history-title">
            {t("organizationalHistory")}
          </h2>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="border-l-4 border-primary-500 pl-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{t("foundationPeriod")}</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t("foundationDesc")}
                </p>
              </div>
              <div className="border-l-4 border-hope-500 pl-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{t("formationPeriod")}</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t("formationDesc")}
                </p>
              </div>
              <div className="border-l-4 border-emergency-500 pl-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{t("growthPeriod")}</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t("growthDesc")}
                </p>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">{t("missionFocusAreas")}</h4>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <HomeIcon className="h-5 w-5 text-primary-500" />
                  <span className="text-gray-600 dark:text-gray-300">{t("unhoused")}</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-hope-500" />
                  <span className="text-gray-600 dark:text-gray-300">{t("lowIncome")}</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Medal className="h-5 w-5 text-primary-500" />
                  <span className="text-gray-600 dark:text-gray-300">{t("veterans")}</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-hope-500" />
                  <span className="text-gray-600 dark:text-gray-300">{t("elderly")}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Housing First Approach */}
        <div className="mb-16 bg-white dark:bg-gray-800 rounded-xl p-8">
          <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 text-center" data-testid="text-housing-first-title">
            {t("housingFirstApproach")}
          </h2>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <p className="text-gray-600 dark:text-gray-300">
                {t("housingFirstDesc1")}
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                {t("housingFirstDesc2")}
              </p>
            </div>
            <div className="bg-hope-50 dark:bg-hope-900/20 rounded-lg p-6 border-l-4 border-hope-500">
              <h3 className="text-lg font-semibold text-hope-900 dark:text-hope-100 mb-4">{t("racialEqualityTitle")}</h3>
              <p className="text-hope-800 dark:text-hope-200 text-sm mb-3">
                {t("racialEqualityDesc1")}
              </p>
              <p className="text-hope-800 dark:text-hope-200 text-sm">
                {t("racialEqualityDesc2")}
              </p>
            </div>
          </div>
        </div>

        {/* Point in Time Data */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center" data-testid="text-data-title">
            {t("homelessnessDataImpact")}
          </h3>
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:items-center">
            <div className="order-2 lg:order-1">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6" data-testid="text-pit-results">
                {t("pointInTimeResults")}
              </h4>
              <div className="space-y-4">
                {dataPoints.map((point, index) => (
                  <div key={index} className="flex items-center space-x-4" data-testid={`data-point-${index}`}>
                    <div className="flex items-center space-x-2">
                      {index === 0 && <TrendingUp className="text-primary-500 h-5 w-5" />}
                      {index === 1 && <Baby className="text-emergency-500 h-5 w-5" />}
                      {index === 2 && <Users className="text-hope-500 h-5 w-5" />}
                      {index === 3 && <HomeIcon className="text-primary-500 h-5 w-5" />}
                    </div>
                    <div className="flex-1">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">
                        {point.year}: {point.value}
                      </span>
                      <span className="text-gray-600 dark:text-gray-300 ml-2">
                        {point.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4 order-1 lg:order-2">
              <img
                src="https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/72b8fcd8-34d4-4485-a17d-bb14e40fba0d/State-PIT-Data.jpg"
                alt="Texas Point in Time Count data showing rising homelessness trends"
                className="rounded-lg shadow-md w-full object-contain max-h-64 md:max-h-full"
                data-testid="img-pit-data-chart"
              />
              <img
                src="https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/3345d30a-353e-4b50-8a20-11da47bf0426/IMG_7362.jpg"
                alt="H.O.M.E. Center community outreach and advocacy efforts"
                className="rounded-lg shadow-md w-full object-cover max-h-64 md:max-h-80"
                data-testid="img-community-advocacy"
              />
            </div>
          </div>
        </div>


          </div>
        )}

        {/* Resources Section */}
        {activeTab === "resources" && (
          <div className="space-y-12">
            {/* Emergency Contacts */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 flex items-center" data-testid="text-emergency-contacts">
                <AlertTriangle className="w-8 h-8 text-emergency-600 dark:text-emergency-400 mr-3" />
                {t("emergencyContacts")}
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {emergencyContacts.map((contact, index) => (
                  <Card key={index} className="bg-emergency-50 dark:bg-emergency-950 border-emergency-200 dark:border-emergency-800" data-testid={`card-emergency-${index}`}>
                    <CardContent className="p-6 text-center">
                      <Phone className="w-8 h-8 text-emergency-600 dark:text-emergency-400 mx-auto mb-4" />
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2" data-testid={`text-emergency-name-${index}`}>
                        {contact.name}
                      </h3>
                      <a href={contact.href} className="text-2xl font-bold text-emergency-600 dark:text-emergency-400 hover:text-emergency-800 dark:hover:text-emergency-300" data-testid={`link-emergency-${index}`}>
                        {contact.phone}
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Food & Utilities */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 flex items-center" data-testid="text-food-utilities">
                <Heart className="w-8 h-8 text-hope-600 dark:text-hope-400 mr-3" />
                {t("foodUtilities")}
              </h2>
              <div className="grid lg:grid-cols-2 gap-6">
                {foodUtilitiesResources.map((resource, index) => (
                  <Card key={index} className="bg-white dark:bg-gray-800" data-testid={`card-food-${index}`}>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3" data-testid={`text-food-name-${index}`}>
                        {resource.name}
                      </h3>
                      <div className="space-y-2 text-gray-600 dark:text-gray-300">
                        <div className="flex items-center" data-testid={`text-food-phone-${index}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          <a href={`tel:${resource.phone}`} className="hover:text-primary-600 dark:hover:text-primary-400">
                            {resource.phone}
                          </a>
                        </div>
                        {resource.address && (
                          <div className="flex items-center" data-testid={`text-food-address-${index}`}>
                            <MapPin className="w-4 h-4 mr-2" />
                            <span>{resource.address}</span>
                          </div>
                        )}
                        <p className="text-sm" data-testid={`text-food-desc-${index}`}>{resource.description}</p>
                        {resource.website && (
                          <a href={`https://${resource.website}`} target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 text-sm" data-testid={`link-food-website-${index}`}>
                            {resource.website}
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Housing & Shelter */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 flex items-center" data-testid="text-housing-shelter">
                <HomeIcon className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
                {t("housingShelter")}
              </h2>
              <div className="grid lg:grid-cols-2 gap-6">
                {housingResources.map((resource, index) => (
                  <Card key={index} className="bg-white dark:bg-gray-800" data-testid={`card-housing-${index}`}>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3" data-testid={`text-housing-name-${index}`}>
                        {resource.name}
                      </h3>
                      <div className="space-y-2 text-gray-600 dark:text-gray-300">
                        <div className="flex items-center" data-testid={`text-housing-phone-${index}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          <a href={`tel:${resource.phone}`} className="hover:text-primary-600 dark:hover:text-primary-400">
                            {resource.phone}
                          </a>
                        </div>
                        {resource.address && (
                          <div className="flex items-center" data-testid={`text-housing-address-${index}`}>
                            <MapPin className="w-4 h-4 mr-2" />
                            <span>{resource.address}</span>
                          </div>
                        )}
                        <p className="text-sm" data-testid={`text-housing-desc-${index}`}>{resource.description}</p>
                        {resource.website && (
                          <a href={`https://${resource.website}`} target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 text-sm" data-testid={`link-housing-website-${index}`}>
                            {resource.website}
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Health Services */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 flex items-center" data-testid="text-health-services">
                <Stethoscope className="w-8 h-8 text-hope-600 dark:text-hope-400 mr-3" />
                {t("healthServices")}
              </h2>
              <div className="grid lg:grid-cols-2 gap-6">
                {healthResources.map((resource, index) => (
                  <Card key={index} className="bg-white dark:bg-gray-800" data-testid={`card-health-${index}`}>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3" data-testid={`text-health-name-${index}`}>
                        {resource.name}
                      </h3>
                      <div className="space-y-2 text-gray-600 dark:text-gray-300">
                        <div className="flex items-center" data-testid={`text-health-phone-${index}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          <a href={`tel:${resource.phone}`} className="hover:text-primary-600 dark:hover:text-primary-400">
                            {resource.phone}
                          </a>
                        </div>
                        {resource.address && (
                          <div className="flex items-center" data-testid={`text-health-address-${index}`}>
                            <MapPin className="w-4 h-4 mr-2" />
                            <span>{resource.address}</span>
                          </div>
                        )}
                        <p className="text-sm" data-testid={`text-health-desc-${index}`}>{resource.description}</p>
                        {resource.hours && (
                          <div className="flex items-center text-sm" data-testid={`text-health-hours-${index}`}>
                            <Clock className="w-4 h-4 mr-2" />
                            <span>{resource.hours}</span>
                          </div>
                        )}
                        {resource.website && (
                          <a href={`https://${resource.website}`} target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 text-sm" data-testid={`link-health-website-${index}`}>
                            {resource.website}
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Access Instructions */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-8">
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 text-center" data-testid="text-how-to-access">
                {t("howToAccess")}
              </h2>
              <div className="grid lg:grid-cols-2 gap-8">
                <Card className="bg-white dark:bg-gray-800" data-testid="card-home-services">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4" data-testid="text-home-services-title">
                      {t("homeServicesTitle")}
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center" data-testid="text-home-phone">
                        <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3" />
                        <a href="tel:+15122708433" className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 font-medium">
                          (512) 270-8433
                        </a>
                      </div>
                      <div className="flex items-center" data-testid="text-home-email">
                        <Building2 className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3" />
                        <span className="text-gray-600 dark:text-gray-300">{t("serviceArea")}: Hays County</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white dark:bg-gray-800" data-testid="card-general-requirements">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4" data-testid="text-general-requirements">
                      {t("generalRequirements")}
                    </h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      <li data-testid="text-photo-id">• {t("photoId")}</li>
                      <li data-testid="text-proof-income">• {t("proofOfIncome")}</li>
                      <li data-testid="text-proof-residency">• {t("proofOfResidency")}</li>
                    </ul>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 italic" data-testid="text-services-regardless">
                      {t("servicesRegardless")}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
