import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Home as HomeIcon, Users, Heart, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroCarousel } from "@/components/ui/hero-carousel";
import homeCenterGraphic from "@assets/homecentergraphic_1755128594058.png";

export default function Home() {
  const { t } = useTranslation();

  // Define carousel slides including original hero and testimonials from homecentertx.org
  const carouselSlides = [
    {
      id: 'hero',
      type: 'hero' as const,
      title: t("heroTitle"),
      subtitle: t("heroSubtitle"),
      ctaText: t("getHelpNow"),
      ctaAction: () => window.open('/get-involved', '_self')
    },
    {
      id: 'testimonial-jay',
      type: 'testimonial' as const,
      title: t("successStories") + " - Jay",
      content: t("jayStoryFull"),
      author: "Jay",
      mediaUrl: "https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/dd082644-9143-4e23-85a2-9c2d16937ce6/image_50393857.jpg",
      mediaType: 'image' as const
    },
    {
      id: 'testimonial-brenda',
      type: 'testimonial' as const,
      title: t("successStories") + " - Brenda", 
      content: t("brendaStoryFull"),
      author: "Brenda",
      mediaUrl: "https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/8dd98d39-85f8-4559-9a31-6b75ccb04ac9/image_50394369+%282%29.jpg",
      mediaType: 'image' as const
    },
    {
      id: 'video-testimonials',
      type: 'video' as const,
      title: t("veteransOutreachVideo"),
      content: t("veteransVideoDesc"),
      mediaUrl: "https://www.homecentertx.org/testimonials",
      mediaType: 'video' as const,
      ctaText: t("watchFullTestimonials"),
      ctaAction: () => window.open('https://www.homecentertx.org/testimonials', '_blank')
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Carousel Section */}
      <HeroCarousel 
        slides={carouselSlides}
        autoPlay={true}
        interval={8000}
        showControls={true}
      />
      
      {/* Statistics Bar */}
      <section className="bg-white dark:bg-gray-900 py-8 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div data-testid="stat-veterans-housed">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">23</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{t("veteransHoused")}</div>
            </div>
            <div data-testid="stat-individuals-identified">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">210</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{t("individualsIdentified")}</div>
            </div>
            <div data-testid="stat-families-served">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">300+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{t("familiesServed")}</div>
            </div>
            <div data-testid="stat-years-active">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">5+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{t("yearsActive")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Original hero content preserved below carousel */}
      <section className="hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/7c692a3f-7fd6-4ec0-b6f5-c706d3eebadb/IMG_7478.jpg"
                alt="H.O.M.E. Center providing services to community members"
                className="rounded-xl shadow-lg w-full h-48 object-cover"
                data-testid="img-hero-service"
              />
              <img
                src="https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/6394c1c5-d56e-4464-af7b-2818160cc5ed/IMG_7142.jpg"
                alt="H.O.M.E. Center community outreach and assistance"
                className="rounded-xl shadow-lg w-full h-48 object-cover"
                data-testid="img-hero-outreach"
              />
              <img
                src="https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/dd082644-9143-4e23-85a2-9c2d16937ce6/image_50393857.jpg"
                alt="H.O.M.E. Center housing first approach in action"
                className="rounded-xl shadow-lg w-full h-48 object-cover"
                data-testid="img-hero-housing"
              />
              <img
                src="https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/8c9b5d69-942f-41ec-9641-b1d2a5231917/IMG_8342.jpg"
                alt="H.O.M.E. Center veterans housing program"
                className="rounded-xl shadow-lg w-full h-48 object-cover"
                data-testid="img-hero-veterans"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story Section */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-6" data-testid="text-founder-title">
                {t("bornFromExperience")}
              </h2>
              <div className="prose prose-lg dark:prose-invert text-gray-600 dark:text-gray-300">
                <p className="mb-4" data-testid="text-founder-story-1">
                  {t("founderStoryActual1")}
                </p>
                <p className="mb-4" data-testid="text-founder-story-2">
                  {t("founderStoryActual2")}
                </p>
                <p className="mb-6" data-testid="text-founder-story-3">
                  {t("founderStoryActual3")}
                </p>
              </div>
              <div className="bg-hope-50 dark:bg-hope-900/20 p-6 rounded-lg border-l-4 border-hope-500" data-testid="card-founder-quote">
                <p className="text-hope-700 dark:text-hope-400 font-medium mb-2">
                  "{t("founderQuoteActual")}"
                </p>
                <p className="text-hope-600 dark:text-hope-500 text-sm">
                  {t("founderQuoteAuthorActual")}
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div 
                className="cursor-pointer group"
                onClick={() => window.open('/about', '_self')}
                data-testid="clickable-services-overview"
              >
                <img
                  src={homeCenterGraphic}
                  alt="What does H.O.M.E. Center do? - Complete services overview including community connections, case management, motel placement, transportation, education, job assistance, supplies, policy reform, and PIT Count support"
                  className="rounded-xl shadow-lg w-full transition-transform duration-200 group-hover:scale-105 group-hover:shadow-xl"
                  data-testid="img-services-overview"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div 
                  className="cursor-pointer group"
                  onClick={() => window.open('/get-involved', '_self')}
                  data-testid="clickable-community-support"
                >
                  <img
                    src="https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/d32faeb8-68e8-45ca-81b1-16d09d676362/BD99A344-062F-4BE6-ACEB-1515E3D023E9.jpg"
                    alt="H.O.M.E. Center community support and case management"
                    className="rounded-lg shadow-md w-full h-32 object-cover transition-transform duration-200 group-hover:scale-105 group-hover:shadow-lg"
                    data-testid="img-community-support"
                  />
                </div>
                <div 
                  className="cursor-pointer group"
                  onClick={() => window.open('https://www.homecentertx.org/testimonials', '_blank')}
                  data-testid="clickable-resource-coordination"
                >
                  <img
                    src="https://images.squarespace-cdn.com/content/v1/5e8ce32796aab366d11983ca/fcd92cd2-0088-4442-987a-2959bab547de/271655905_995322174411298_6240899332868508492_n.jpg"
                    alt="H.O.M.E. Center resource coordination and assistance"
                    className="rounded-lg shadow-md w-full h-32 object-cover transition-transform duration-200 group-hover:scale-105 group-hover:shadow-lg"
                    data-testid="img-resource-coordination"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Challenges Section */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-6" data-testid="text-challenges-title">
              {t("currentChallenges")}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto" data-testid="text-challenges-subtitle">
              {t("challengesSubtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white dark:bg-gray-800" data-testid="card-funding-crisis">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-emergency-100 dark:bg-emergency-900 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-emergency-600 dark:text-emergency-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  {t("fundingCrisis")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {t("fundingCrisisDesc")}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-800" data-testid="card-growing-demand">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  {t("growingDemand")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {t("growingDemandDesc")}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-800" data-testid="card-limited-resources">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-hope-100 dark:bg-hope-900 rounded-lg flex items-center justify-center mb-4">
                  <HomeIcon className="h-6 w-6 text-hope-600 dark:text-hope-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Limited Shelter Options
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  San Marcos serves as the central hub for Hays County as surrounding cities like Kyle and Buda lack adequate homeless service resources.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Crisis Information Banner */}
          <div className="mt-12 bg-emergency-50 dark:bg-emergency-900/20 border border-emergency-200 dark:border-emergency-800 rounded-xl p-8" data-testid="banner-crisis-info">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-emergency-700 dark:text-emergency-400 mb-4">
                Immediate Help Available
              </h3>
              <p className="text-emergency-600 dark:text-emergency-500 mb-6 max-w-2xl mx-auto">
                While shelter placement is limited due to funding constraints, our veterans program continues to operate and case management services remain available for all who need assistance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+15122708433"
                  className="flex items-center justify-center space-x-2 px-6 py-3 bg-emergency-500 text-white rounded-lg hover:bg-emergency-600 transition-colors"
                  data-testid="button-emergency-call"
                >
                  <Phone className="h-5 w-5" />
                  <span className="font-medium">Call (512) 270-8433</span>
                </a>
                <Link href="/contact">
                  <Button 
                    variant="outline" 
                    className="border-emergency-500 text-emergency-600 hover:bg-emergency-50 dark:hover:bg-emergency-900/20 w-full sm:w-auto"
                    data-testid="button-contact-form"
                  >
                    Contact Form
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facebook Feed Section */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-6" data-testid="text-facebook-title">
              {t("stayConnected")}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto" data-testid="text-facebook-subtitle">
              {t("followLatestUpdates")}
            </p>
          </div>
          
          <div className="flex justify-center">
            <div className="w-full max-w-2xl">
              {/* Facebook Page Plugin */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FHOMECenterSMTX&tabs=timeline&width=500&height=500&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
                  width="500"
                  height="500"
                  style={{ border: 'none', overflow: 'hidden' }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  className="w-full"
                  data-testid="facebook-feed"
                  title="Facebook Feed"
                />
              </div>
              
              {/* Fallback link */}
              <div className="mt-6 text-center">
                <Button
                  onClick={() => window.open('https://www.facebook.com/HOMECenterSMTX', '_blank')}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  data-testid="button-visit-facebook"
                >
                  {t("visitFacebookPage")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
