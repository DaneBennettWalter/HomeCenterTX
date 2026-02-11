import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, Heart, HandHeart, Handshake, Users, Gift, MessageCircle, ExternalLink, Star, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useLanguage } from "@/components/ui/language-provider";

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function GetInvolved() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormValues & { language: string }) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you as soon as possible.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: (error) => {
      toast({
        title: "Error sending message",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
      console.error("Contact form error:", error);
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    contactMutation.mutate({ ...data, language });
  };

  const subjectOptions = [
    { value: "general", label: t("generalInquiry") },
    { value: "services", label: t("needServices") },
    { value: "volunteer", label: t("volunteerInterest") },
    { value: "donation", label: t("donationQuestion") },
    { value: "partnership", label: t("partnership") },
  ];

  // Success stories from testimonials
  const successStories = [
    {
      name: "Jay",
      story: t("jayTestimonial")
    },
    {
      name: "Brenda",
      story: t("brendaTestimonial")
    }
  ];

  // Community partners 
  const partners = [
    { name: "Southside Community Center", website: "southsidecommunitycenter.org", logo: "🏢" },
    { name: "Hays County Food Bank", website: "haysfoodbank.org", logo: "🍽️" },
    { name: "San Marcos Housing Authority", website: "smpha.org", logo: "🏠" },
    { name: "Scheib Mental Health Center", website: "scheibcenter.org", logo: "🧠" },
    { name: "Community Action Inc.", website: "communityaction.com", logo: "🤝" },
    { name: "Hays-Caldwell Women's Center", website: "hcwc.org", logo: "👥" },
    { name: "Texas State University", website: "txstate.edu", logo: "🎓" },
    { name: "City of San Marcos", website: "sanmarcostx.gov", logo: "🏛️" },
    { name: "Salvation Army of Hays County", website: "salvationarmyaustin.org", logo: "🔔" },
  ];

  // Volunteer opportunities
  const volunteerOpportunities = [
    { title: t("pitCountVolunteer"), description: t("pitCountDesc"), contact: "volunteer@homecentertx.org" },
    { title: t("caseManagementSupport"), description: t("caseManagementSupportDesc"), contact: "volunteer@homecentertx.org" },
    { title: t("fundraisingEvents"), description: t("fundraisingEventsDesc"), contact: "events@homecentertx.org" },
    { title: t("professionalSkills"), description: t("professionalSkillsDesc"), contact: "volunteer@homecentertx.org" },
  ];

  return (
    <div className="min-h-screen py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl lg:text-4xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-6" data-testid="text-page-title">
            {t("getInvolved")}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto" data-testid="text-page-subtitle">
            {t("getInvolvedSubtitle")}
          </p>
        </div>

        {/* Get Involved Tabs */}
        <Tabs defaultValue="community" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-12">
            <TabsTrigger value="community" className="flex items-center gap-2" data-testid="tab-community">
              <Users className="w-4 h-4" />
              <span>{t("community")}</span>
            </TabsTrigger>
            <TabsTrigger value="volunteer" className="flex items-center gap-2" data-testid="tab-volunteer">
              <HandHeart className="w-4 h-4" />
              <span>{t("volunteer")}</span>
            </TabsTrigger>
            <TabsTrigger value="donate" className="flex items-center gap-2" data-testid="tab-donate">
              <Gift className="w-4 h-4" />
              <span>{t("donate")}</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center gap-2" data-testid="tab-contact">
              <MessageCircle className="w-4 h-4" />
              <span>{t("contact")}</span>
            </TabsTrigger>
          </TabsList>

          {/* Community Impact Tab */}
          <TabsContent value="community" className="space-y-12">
            {/* Success Stories */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 flex items-center" data-testid="text-success-stories">
                <Star className="w-8 h-8 text-hope-600 dark:text-hope-400 mr-3" />
                {t("successStories")}
              </h2>
              <div className="grid lg:grid-cols-2 gap-8">
                {successStories.map((story, index) => (
                  <Card key={index} className="bg-hope-50 dark:bg-hope-900/20 border-hope-200 dark:border-hope-800" data-testid={`card-story-${index}`}>
                    <CardContent className="p-8">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-hope-600 dark:bg-hope-400 rounded-full flex items-center justify-center text-white dark:text-gray-900 font-bold text-xl">
                          {story.name[0]}
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 ml-4" data-testid={`text-story-name-${index}`}>
                          {story.name}
                        </h3>
                      </div>
                      <blockquote className="text-gray-700 dark:text-gray-300 italic leading-relaxed" data-testid={`text-story-quote-${index}`}>
                        "{story.story}"
                      </blockquote>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Community Partners */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 flex items-center" data-testid="text-partners">
                <Handshake className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
                {t("communityPartners")}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {partners.map((partner, index) => (
                  <Card key={index} className="bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow" data-testid={`card-partner-${index}`}>
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl mb-4" data-testid={`text-partner-logo-${index}`}>
                        {partner.logo}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3" data-testid={`text-partner-name-${index}`}>
                        {partner.name}
                      </h3>
                      <a 
                        href={`https://${partner.website}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 inline-flex items-center" 
                        data-testid={`link-partner-${index}`}
                      >
                        <span className="mr-1">{partner.website}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Volunteer Tab */}
          <TabsContent value="volunteer" className="space-y-12">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 flex items-center" data-testid="text-volunteer-opportunities">
                <HandHeart className="w-8 h-8 text-hope-600 dark:text-hope-400 mr-3" />
                {t("volunteerOpportunities")}
              </h2>
              <div className="grid lg:grid-cols-2 gap-8">
                {volunteerOpportunities.map((opportunity, index) => (
                  <Card key={index} className="bg-white dark:bg-gray-800" data-testid={`card-volunteer-${index}`}>
                    <CardContent className="p-8">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4" data-testid={`text-volunteer-title-${index}`}>
                        {opportunity.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6" data-testid={`text-volunteer-desc-${index}`}>
                        {opportunity.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400" data-testid={`text-volunteer-contact-${index}`}>
                          <Mail className="w-4 h-4 mr-2" />
                          <span>{opportunity.contact}</span>
                        </div>
                        <Button asChild className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-400 dark:hover:bg-primary-500" data-testid={`button-volunteer-${index}`}>
                          <a href={`mailto:${opportunity.contact}`}>
                            {t("learnMore")}
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Donate Tab */}
          <TabsContent value="donate" className="space-y-12">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 mb-8 flex items-center" data-testid="text-donation-methods">
                <Gift className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
                {t("donationMethods")}
              </h2>
              
              {/* Donation Cards */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                {/* PayPal */}
                <Card className="bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow" data-testid="card-paypal">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4" data-testid="text-paypal-title">
                      PayPal
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm">
                      {t("paypalDescription")}
                    </p>
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700" data-testid="button-paypal">
                      <a href="https://www.paypal.com/donate/?hosted_button_id=XQKJLX8N2V8WU" target="_blank" rel="noopener noreferrer">
                        {t("donatePayPal")}
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Venmo */}
                <Card className="bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow" data-testid="card-venmo">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Phone className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4" data-testid="text-venmo-title">
                      Venmo
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                      {t("venmoDescription")}
                    </p>
                    <Button asChild className="w-full bg-primary-600 hover:bg-primary-700" data-testid="button-venmo">
                      <a href="https://venmo.com/u/HOME-Center" target="_blank" rel="noopener noreferrer">
                        {t("openVenmo")}
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* CashApp */}
                <Card className="bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow" data-testid="card-cashapp">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <DollarSign className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4" data-testid="text-cashapp-title">
                      CashApp
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                      {t("cashappDescription")}
                    </p>
                    <p className="font-mono text-lg text-green-600 dark:text-green-400 mb-4" data-testid="text-cashapp-handle">
                      $homecentertx
                    </p>
                  </CardContent>
                </Card>

                {/* DonorBox */}
                <Card className="bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow" data-testid="card-donorbox">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-hope-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Gift className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4" data-testid="text-donorbox-title">
                      DonorBox
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm">
                      {t("donorboxDescription")}
                    </p>
                    <Button asChild className="w-full bg-hope-600 hover:bg-hope-700" data-testid="button-donorbox">
                      <a href="https://donorbox.org/a-place-to-call-home-2" target="_blank" rel="noopener noreferrer">
                        {t("donateDonorBox")}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Tax Information */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-8 text-center">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4" data-testid="text-tax-info">
                  {t("taxDeductible")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300" data-testid="text-tax-description">
                  {t("taxDescription")}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2" data-testid="text-ein">
                  EIN: 84-3081471
                </p>
              </div>
            </div>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-12">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100 flex items-center" data-testid="text-contact-info">
                  <MessageCircle className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
                  {t("contactInformation")}
                </h2>
                
                <div className="space-y-6">
                  <Card className="bg-white dark:bg-gray-800" data-testid="card-contact-phone">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-4" />
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100" data-testid="text-phone-label">
                            {t("phone")}
                          </h3>
                          <a href="tel:+15122708433" className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 text-lg" data-testid="link-phone">
                            (512) 270-8433
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white dark:bg-gray-800" data-testid="card-contact-email">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-4" />
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100" data-testid="text-email-label">
                            {t("email")}
                          </h3>
                          <a href="mailto:info@homecentertx.org" className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300" data-testid="link-email">
                            info@homecentertx.org
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white dark:bg-gray-800" data-testid="card-service-area">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-4" />
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100" data-testid="text-service-area-label">
                            {t("serviceArea")}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300" data-testid="text-service-area-desc">
                            Hays County, Texas
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Contact Form */}
              <div className="space-y-8">
                <h2 className="text-2xl lg:text-3xl font-bold font-serif text-gray-900 dark:text-gray-100" data-testid="text-send-message">
                  {t("sendMessage")}
                </h2>
                
                <Card className="bg-white dark:bg-gray-800" data-testid="card-contact-form">
                  <CardContent className="p-8">
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="form-contact">
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{t("firstName")}</FormLabel>
                                <FormControl>
                                  <Input {...field} data-testid="input-first-name" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="lastName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{t("lastName")}</FormLabel>
                                <FormControl>
                                  <Input {...field} data-testid="input-last-name" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("email")}</FormLabel>
                              <FormControl>
                                <Input type="email" {...field} data-testid="input-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("subject")}</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-subject">
                                    <SelectValue placeholder={t("subject")} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {subjectOptions.map((option) => (
                                    <SelectItem key={option.value} value={option.value} data-testid={`select-option-${option.value}`}>
                                      {option.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("message")}</FormLabel>
                              <FormControl>
                                <Textarea 
                                  {...field} 
                                  rows={5}
                                  placeholder={t("messageFieldPlaceholder")}
                                  data-testid="textarea-message"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button 
                          type="submit" 
                          className="w-full bg-primary-600 hover:bg-primary-700 dark:bg-primary-400 dark:hover:bg-primary-500"
                          disabled={contactMutation.isPending}
                          data-testid="button-send-message"
                        >
                          {contactMutation.isPending ? t("sendingMessage") : t("sendMessageBtn")}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}