import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      home: "Home",
      aboutServices: "About & Services",
      getInvolved: "Get Involved",
      
      // Header
      emergencyPhone: "(512) 270-8433",
      
      // Hero Section
      heroTitle: "Reducing Homelessness to Functional Zero",
      heroSubtitle: "H.O.M.E. Center provides outreach, mitigation, and emergency response to break the cycle of homelessness in Hays County, Texas.",
      veteransHoused: "Veterans Housed Since 2022",
      individualsIdentified: "Individuals Identified in 2024 PIT Count",
      familiesServed: "Families Served",
      yearsActive: "Years Active",
      getHelpNow: "Get Help Now",
      learnMore: "Learn More",
      
      // About Section
      bornFromExperience: "Born from Personal Experience",
      founderStoryPart1: "H.O.M.E. Center was founded by Hannah Durrance, who experienced homelessness as a single mother with four children in San Marcos in 2013. After facing countless barriers when seeking help, Hannah discovered that existing agencies often turned people away due to strict requirements.",
      founderStoryPart2: "\"I ended up going to many churches, the shelter, the women's shelter, just everywhere and was told that I didn't fit their requirements or there were various barriers,\" Hannah recalls. It wasn't the agencies that opened doors—it was individuals in the community.",
      founderStoryPart3: "This experience, combined with surviving the 2015 Memorial Day Floods while still struggling with housing instability, inspired Hannah to create an organization focused solely on housing—because housing is the foundation for everything else.",
      founderQuote: "\"I've been through all of the situations that most of these people have experienced. Now I use that experience to help them become more stable.\"",
      founderQuoteAuthor: "— Hannah Durrance, Founder & Executive Director",
      
      // Programs
      aboutAndPrograms: "About & Programs",
      programsSubtitle: "We prioritize finding permanent housing through our housing-first approach, comprehensive case management, and specialized veterans program.",
      caseManagement: "Case Management",
      caseManagementDesc: "We work with individuals experiencing homelessness, at risk of becoming unhoused, or recently unhoused to connect them with necessary services and secure housing.",
      veteransProgram: "Veterans Program",
      veteransProgramDesc: "Specialized temporary shelter and case management for homeless veterans, including transportation to VA services and disability claims assistance.",
      emergencyResponse: "Emergency Response",
      emergencyResponseDesc: "Assists displaced victims during natural disasters and provides immediate support during crisis situations throughout Hays County.",
      
      // Board
      meetOurBoard: "Meet Our Board of Directors",
      president: "President",
      vicePresident: "Vice President",
      secretary: "Secretary",
      treasurer: "Treasurer",
      committeeChair: "Committee Chair",
      
      // Data
      homelessnessDataImpact: "Homelessness Data & Impact",
      pointInTimeResults: "Point in Time Count Results",
      
      // Resources
      communityResources: "Community Resources & Services",
      resourcesSubtitle: "Comprehensive directory of local services and emergency contacts for individuals and families in need.",
      emergencyContacts: "Emergency Contacts",
      mentalHealthCrisis: "Mental Health Crisis",
      crisisHotline: "Crisis Hotline",
      foodUtilities: "Food & Utilities",
      housingShelter: "Housing & Shelter",
      healthServices: "Health Services",
      howToAccess: "How to Access Services",
      homeServicesTitle: "H.O.M.E. Center Services",
      generalRequirements: "General Requirements",
      photoId: "Photo identification",
      proofOfIncome: "Proof of income (if applicable)",
      proofOfResidency: "Proof of residency (if applicable)",
      servicesRegardless: "Services available regardless of documentation status",

      // Get Involved Page
      getInvolvedSubtitle: "Join our mission to reduce homelessness to functional zero in Hays County through donations, volunteering, or partnership.",
      community: "Community",
      volunteer: "Volunteer",
      donate: "Donate", 
      contact: "Contact",
      successStories: "Success Stories",
      volunteerOpportunities: "Volunteer Opportunities",
      donationMethods: "Ways to Donate",
      
      // Success Stories (from homecentertx.org/testimonials)
      jayTestimonial: "Thanks to H.O.M.E. Center, I have a place to call home. They helped me get a new start.",
      jayStoryFull: "Jay began receiving case management with H.O.M.E. Center in 2021. Within 6 months, he had rented his first apartment in several years. He moved from a tent into a small apartment. Thanks to donations from community members, H.O.M.E. Center was able to provide cleaning supplies and household items so Jay could get a fresh start.",
      brendaTestimonial: "I was sleeping at the bus stop a year ago, but now, I have a place of my own thanks to H.O.M.E. Center and the volunteers who supported me.",
      brendaStoryFull: "During the time that Brenda was enrolled in the shelter program, she received transportation to apply for housing, she received assistance with her health insurance application, she began her application for long term benefits and applied for local services to help ensure she was able to move into housing and remain housed.",
      
      // Video content descriptions
      veteransOutreachVideo: "Veterans Outreach Program",
      veteransVideoDesc: "See how H.O.M.E. Center's specialized veterans program provides comprehensive support including temporary shelter, case management, transportation to VA services, and assistance with disability claims.",
      watchFullTestimonials: "Watch Full Testimonials",
      
      // Facebook Feed Section
      stayConnected: "Stay Connected",
      followLatestUpdates: "Follow our latest updates, success stories, and community events on Facebook.",
      facebookLoadingMessage: "Loading Facebook feed... If it doesn't load, visit our page directly.",
      visitFacebookPage: "Visit Facebook Page",

      // Volunteer Opportunities
      pitCountVolunteer: "Point in Time Count",
      pitCountDesc: "Help conduct the annual homeless census in Hays County by identifying and interviewing individuals experiencing homelessness.",
      caseManagementSupport: "Case Management Support",
      caseManagementSupportDesc: "Assist with administrative tasks, transportation, and client support services.",
      fundraisingEvents: "Fundraising Events", 
      fundraisingEventsDesc: "Help organize and staff community fundraising events and awareness campaigns.",
      professionalSkills: "Professional Skills",
      professionalSkillsDesc: "Contribute your expertise in areas like legal services, healthcare, financial planning, or job training.",

      // Donation Information
      paypalDescription: "Secure online donations through PayPal",
      venmoDescription: "Quick mobile payments via Venmo",
      cashappDescription: "Send donations using CashApp",
      donorboxDescription: "Recurring donations and advanced giving options",
      donatePayPal: "Donate via PayPal",
      openVenmo: "Open Venmo",
      donateDonorBox: "Donate via DonorBox",
      taxDeductible: "Tax-Deductible Donations",
      taxDescription: "H.O.M.E. Center is a 501(c)(3) nonprofit organization. All donations are tax-deductible to the full extent allowed by law.",
      
      // Contact
      getInvolvedContact: "Get Involved & Contact Us",
      contactSubtitle: "Join our mission to reduce homelessness to functional zero in Hays County through donations, volunteering, or partnership.",
      waysToHelp: "Ways to Help",
      makeDonation: "Make a Donation",
      donationDesc: "Your donation directly supports case management services, emergency assistance, and housing programs for individuals and families in need.",
      donateNow: "Donate Now",
      volunteerDesc: "Join our Point in Time counts, assist with case management support, help with fundraising events, or contribute your professional skills.",
      partnerWithUs: "Partner With Us",
      partnerDesc: "Local businesses, organizations, and service providers can partner with us to expand resources and coordinate comprehensive support.",
      partner: "Partner",
      contactInformation: "Contact Information",
      phone: "Phone",
      email: "Email",
      serviceArea: "Service Area",
      sendMessage: "Send Us a Message",
      firstName: "First Name",
      lastName: "Last Name",
      subject: "Subject",
      message: "Message",
      sendMessageBtn: "Send Message",
      messageFieldPlaceholder: "How can we help you?",
      sendingMessage: "Sending...",
      
      // Contact form subjects
      generalInquiry: "General Inquiry",
      needServices: "Need Services",
      volunteerInterest: "Volunteer Interest",
      donationQuestion: "Donation Question",
      boardQuestion: "Board Question",
      partnership: "Partnership",
      
      // Founder Story (actual content from original site)
      founderStoryActual1: "Hannah Durrance arrived in San Marcos in 2013 as a homeless single mother with four children, fleeing an abusive situation. She struggled to find housing while attending Texas State University, eventually sleeping in her van with all four children and taking them to classes.",
      founderStoryActual2: "After being turned away from shelters and agencies, she relied on individual community members who helped provide temporary hotel housing and scholarship support. While maintaining a 3.2 GPA and working 62 hours per week, Hannah experienced firsthand the gaps in existing homelessness services.",
      founderStoryActual3: "In May 2019, after a city council member told her if she had the drive, she should address homelessness herself, Hannah co-founded H.O.M.E. Center with Texas State student Tegan Debrock. Today, as Executive Director, she leads an all-volunteer organization where \"every single penny goes back into the program.\"",
      founderQuoteActual: "Housing First is a model that prioritizes finding permanent housing in order to break the cycle of homelessness. Housing is central to ensuring households can be successful when seeking employment, medical assistance, mental health services, and other supportive services.",
      founderQuoteAuthorActual: "Hannah Durrance, Founder & Executive Director",
      
      // About Page Content
      organizationalHistory: "Organizational History",
      foundationPeriod: "2013-2015: Foundation",
      foundationDesc: "Hannah Durrance experiences homelessness with four children, faces barriers with existing agencies, and survives the 2015 Memorial Day Floods while still struggling with housing instability.",
      formationPeriod: "2017-2019: Formation",
      formationDesc: "After graduating from Texas State University, Hannah partners with Tegan Debrock to write bylaws and form a board, officially establishing H.O.M.E. Center as a 501(c)(3) nonprofit.",
      growthPeriod: "2020-Present: Growth & Impact",
      growthDesc: "Conducted first Point in Time Count in Hays County, established Homeless Coalition, developed veterans program, and continues case management despite funding challenges.",
      missionFocusAreas: "Mission Focus Areas",
      unhoused: "Unhoused individuals and families",
      lowIncome: "Low-income individuals with disabilities",
      veterans: "Veterans experiencing homelessness",
      elderly: "Elderly individuals at risk",
      
      // Housing First & Values
      housingFirstApproach: "Housing First Approach",
      housingFirstDesc1: "H.O.M.E. Center has a \"housing first\" approach to ending homelessness. Housing First is a model that prioritizes finding permanent housing in order to break the cycle of homelessness.",
      housingFirstDesc2: "As a Housing First Project, H.O.M.E. Center ensures individuals and families receive assistance with obtaining housing first. Housing is central to ensuring households are stable and can be successful when seeking employment opportunities, medical assistance, mental health services, drug/alcohol dependency resources and other supportive services.",
      racialEqualityTitle: "Racial Equality Statement",
      racialEqualityDesc1: "We believe in, and stand for, values of inclusion, equity and justice. We condemn Islamophobia, racism, sexism and xenophobia in rhetoric or action.",
      racialEqualityDesc2: "We welcome all people and recognize the rights of individuals to live their lives with dignity, free of discrimination based on their race, religious affiliation, national origin or immigration status. We will ensure the provision of services and programs that are accessible and open to all individuals.",
      
      // Current Challenges
      currentChallenges: "Current Challenges & Critical Need",
      challengesSubtitle: "H.O.M.E. Center faces significant funding challenges while demand for services continues to grow throughout Hays County.",
      fundingCrisis: "Funding Crisis",
      fundingCrisisDesc: "Federal funding cuts have forced closure of shelter services. Smaller nonprofits struggle to compete for remaining grants as larger organizations absorb available funding.",
      growingDemand: "Growing Demand",
      growingDemandDesc: "Served over 300 families in 2022. Rising rent costs and housing shortages throughout Hays County continue to increase demand for emergency services.",
      
      // Service Notice
      serviceLimitations: "Current Service Limitations",
      serviceLimitationDesc1: "Due to changes in grant funding, H.O.M.E. Center is not currently making new placements in motels for shelter, except for our veterans' program.",
      serviceLimitationDesc2: "If you are a homeless veteran seeking temporary shelter or case management services, please reach out about our veterans' program that assists individuals with obtaining housing.",
      serviceLimitationDesc3: "H.O.M.E. Center is a case management program for individuals who are currently experiencing homelessness, those who are at risk of becoming unhoused, or those who have experienced being unhoused in the past 3 months.",
      
      // Community page
      communitySubtitle: "Discover the real impact of H.O.M.E. Center through success stories, community partnerships, volunteer opportunities, and ways to support our mission.",
      stories: "Stories",
      testimonialsSubtitle: "Real stories from community members whose lives have been transformed through H.O.M.E. Center's housing-first approach and comprehensive support services.",
      supportOurMission: "Support Our Mission",
      donateSubtitle: "Every dollar directly supports housing programs, case management services, and emergency assistance for individuals and families in Hays County.",
      donateVia: "Donate via",
      story: "Story",
      helpWriteNextStory: "Help Us Write the Next Success Story",
      helpWriteNextStoryDesc: "Your support as a volunteer or donor can help transform more lives in our community. Every contribution makes a difference in breaking the cycle of homelessness.",
      
      // Partners page
      partnersPageTitle: "Community Partners",
      partnersDescription: "Our work would not be possible without the support of our financial sponsors, community partners, donors, and volunteers. Thank you to all of our donors and community partners for their commitment to reaching Functional Zero homelessness in Hays County.",
      becomePartner: "Become a Community Partner",
      becomePartnerDesc: "Partner with H.O.M.E. Center to expand resources and coordinate comprehensive support for individuals and families experiencing homelessness in Hays County.",
      contactUs: "Contact Us",
      
      // Additional volunteer opportunities
      learnHowToGetInvolved: "Learn How To Get Involved!",
      volunteerIntroDescription: "We are so grateful to our volunteers and donors who make our efforts possible. Donations of meals and household items help our shelter residents feel like they are part of our community. Your support makes a big difference in the lives of the individuals we serve.",
      shareOurMission: "Share Our Mission",
      shareOurMissionDesc: "Sharing our mission at community functions",
      emotionalSupport: "Provide Emotional Support",
      emotionalSupportDesc: "Providing emotional support to clients",
      sortDonations: "Sort Donations",
      sortDonationsDesc: "Sorting donations",
      pickupDonations: "Pickup Donations", 
      pickupDonationsDesc: "Picking up donations",
      groceryDelivery: "Grocery Delivery",
      groceryDeliveryDesc: "Dropping off groceries",
      transportClients: "Transport Clients",
      transportClientsDesc: "Transporting clients to appointments",
      helpMoving: "Help Moving",
      helpMovingDesc: "Helping move clients into their new homes",
      readyToVolunteer: "Ready to Volunteer?",
      readyToVolunteerDesc: "Our volunteers are vital to the work that we do! If you would like to join our team, please let us know how you would like to help out. We cannot help our friends without you!",
      emailToVolunteer: "Email Us to Volunteer",
      useContactForm: "Use Contact Form",
      volunteerVitalMessage: "Our volunteers are vital to the work that we do!",
      cannotHelpWithoutYou: "We cannot help our friends without you!",
      
      // Donation impact
      youCanMakeAnImpact: "You Can Make an Impact",
      donatePageDescription: "Our goal is simple, to serve our community. On a daily basis, our volunteers are connecting with those experiencing homelessness or people at risk of being homeless. We help provide temporary aid and build a bridge to resources available in Central Texas. Like every organization, we would not be able to continue this initiative without our donors and volunteers. Help us expand our impact!",
      paypalQRCode: "PayPal QR Code",
      weAppreciateYourSupport: "We Appreciate Your Support!",
      donationImpactMessage: "Every donation directly supports our case management services, emergency assistance, and housing programs. Together, we can reduce homelessness to functional zero in Hays County.",
      getUpdates: "Get Updates",
      
      // H.O.M.E. Acronym
      homeAcronymTitle: "What H.O.M.E. Stands For",
      homeless: "Homeless",
      outreach: "Outreach", 
      mitigation: "Mitigation",
      emergency: "Emergency",
      homelessDefinition: "We strive to assist unhoused individuals with obtaining housing and essential services",
      outreachDefinition: "We strive to educate and build community connections to raise awareness about the challenges unhoused families face",
      mitigationDefinition: "We strive to coordinate area resources, which ensures accessibility to services and reduces the barriers faced by those who are unhoused",
      emergencyDefinition: "We rapidly respond in times of crisis with relief and homelessness prevention efforts",
      
      // Missing translations
      aboutPrograms: "About & Programs", 
      aboutServicesSubtitle: "Learn about our programs, board of directors, and community resources for individuals experiencing homelessness in Hays County.",
      
      // Board member descriptions
      joyceBerrymanDesc: "A local resident of San Marcos Texas, social impact advocate, and certified Steven's Minister committed to making a positive impact in the community. Joyce spent nine years working with at-risk youth in the public school system in Washington State and volunteered with Gear Up Washington State. After her 27-year-old grandson became a victim of gun violence while experiencing homelessness in Travis County, Joyce became passionate about addressing systemic issues. As a senior citizen raising an adult daughter with severe mental illness, she knows firsthand that the cycle of poverty is difficult to break without intervention and support.",
      scottCoveDesc: "A working-class American that's experienced homelessness multiple times, including couch-surfing while looking for work and living in a tent while working full-time and struggling to get financially stable. These experiences solidified their belief that housing is essential for most to participate in society and should be regarded as a human right like in the 1948 United Nations Universal Declaration of Human Rights. With more than 10 million empty apartments and houses in the United States, Scott believes there are no valid excuses for America's housing crisis.",
      kayceeBakerDesc: "Joined the H.O.M.E. Center board in 2024 to support an organization that takes a 'housing first' approach. They are a skilled organizer, community activist and writer who believes that by connecting unhoused neighbors to resources needed to secure stable housing, H.O.M.E. Center increases quality of life for clients and the community as a whole. As a person who has been temporarily unhoused on two occasions in San Marcos, Kaycee understands how easy it is to become unhoused and how difficult every aspect of life becomes without a secure home.",
      jamesSummersDesc: "Has a Master in Accounting degree and has spent the last 18 years working in the finance field. He is currently working as a Financial Examiner for the Texas Department of Insurance and previously worked as a Regulatory Auditor for Redpoint County Mutual Insurance Company. Prior to obtaining his degree in accounting, James served in the U.S. Army as an Intelligence Analyst.",
      anitaIngleDesc: "Retired from federal government service to now enjoy her best life serving others. It is her desire to see that everyone in the community who is in need is provided with shelter and good nutrition. As a regular volunteer with the Hays County Food Bank, Anita has seen firsthand situations of homelessness while making grocery deliveries to temporarily housed citizens in transition. She continues to advocate for those without permanent housing by attending Homeless Coalition meetings, volunteering and networking in the community. Scripture is her guiding principle: 'When I was hungry, you gave me food, when I was thirsty, you gave me water...'",
      
      // Data point descriptions
      unshelteredFirstCount: "unsheltered individuals (first count)",
      childrenUnsheltered: "children among unsheltered individuals", 
      unhoused2024: "unhoused individuals identified",
      familiesRehoused: "families with children rehoused",
      veteransServed: "unhoused veterans served",
      familiesServedYear: "families served throughout the year",
      
      // Footer
      footerDesc: "Reducing homelessness to functional zero in Hays County through outreach, mitigation, and emergency response with a housing-first approach.",
      quickLinks: "Quick Links",
      followImpact: "Follow our impact:",
      copyright: "© 2024 H.O.M.E. Center. 501(c)(3) Nonprofit Organization. All rights reserved.",
    }
  },
  es: {
    translation: {
      // Navigation
      home: "Inicio",
      aboutServices: "Acerca & Servicios",
      getInvolved: "Participar",
      
      // Header
      emergencyPhone: "(512) 270-8433",
      
      // Hero Section
      heroTitle: "Reduciendo la Falta de Vivienda a Cero Funcional",
      heroSubtitle: "El Centro H.O.M.E. proporciona alcance, mitigación y respuesta de emergencia para romper el ciclo de falta de vivienda en el Condado de Hays, Texas.",
      veteransHoused: "Veteranos Alojados Desde 2022", 
      individualsIdentified: "Individuos Identificados en el Conteo PIT 2024",
      familiesServed: "Familias Servidas",
      yearsActive: "Años Activo",
      getHelpNow: "Obtener Ayuda Ahora",
      learnMore: "Saber Más",
      
      // About Section
      bornFromExperience: "Nacido de la Experiencia Personal",
      founderStoryPart1: "El Centro H.O.M.E. fue fundado por Hannah Durrance, quien experimentó la falta de vivienda como madre soltera con cuatro hijos en San Marcos en 2013. Después de enfrentar innumerables barreras al buscar ayuda, Hannah descubrió que las agencias existentes a menudo rechazaban a las personas debido a requisitos estrictos.",
      founderStoryPart2: "\"Terminé yendo a muchas iglesias, el refugio, el refugio para mujeres, a todas partes y me dijeron que no cumplía con sus requisitos o que había varias barreras,\" recuerda Hannah. No fueron las agencias las que abrieron puertas—fueron individuos en la comunidad.",
      founderStoryPart3: "Esta experiencia, combinada con sobrevivir las Inundaciones del Día de los Caídos de 2015 mientras aún luchaba con la inestabilidad de vivienda, inspiró a Hannah a crear una organización enfocada únicamente en la vivienda—porque la vivienda es la base de todo lo demás.",
      founderQuote: "\"He pasado por todas las situaciones que la mayoría de estas personas han experimentado. Ahora uso esa experiencia para ayudarlas a volverse más estables.\"",
      founderQuoteAuthor: "— Hannah Durrance, Fundadora y Directora Ejecutiva",
      
      // Programs
      aboutAndPrograms: "Acerca & Programas",
      programsSubtitle: "Priorizamos encontrar vivienda permanente a través de nuestro enfoque de vivienda primero, manejo de casos integral y programa especializado para veteranos.",
      caseManagement: "Manejo de Casos",
      caseManagementDesc: "Trabajamos con individuos que experimentan falta de vivienda, en riesgo de quedarse sin hogar, o recientemente sin hogar para conectarlos con servicios necesarios y asegurar vivienda.",
      veteransProgram: "Programa de Veteranos",
      veteransProgramDesc: "Refugio temporal especializado y manejo de casos para veteranos sin hogar, incluyendo transporte a servicios de VA y asistencia con reclamos de discapacidad.",
      emergencyResponse: "Respuesta de Emergencia",
      emergencyResponseDesc: "Asiste a víctimas desplazadas durante desastres naturales y proporciona apoyo inmediato durante situaciones de crisis en todo el Condado de Hays.",
      
      // Board
      meetOurBoard: "Conozca Nuestra Junta Directiva",
      president: "Presidente",
      vicePresident: "Vicepresidente",
      secretary: "Secretario",
      treasurer: "Tesorero",
      committeeChair: "Presidente del Comité",
      
      // Data
      homelessnessDataImpact: "Datos e Impacto de la Falta de Vivienda",
      pointInTimeResults: "Resultados del Conteo en Punto de Tiempo",
      
      // Resources
      communityResources: "Recursos y Servicios Comunitarios",
      resourcesSubtitle: "Directorio integral de servicios locales y contactos de emergencia para individuos y familias en necesidad.",
      emergencyContacts: "Contactos de Emergencia",
      mentalHealthCrisis: "Crisis de Salud Mental",
      crisisHotline: "Línea de Crisis",
      foodUtilities: "Comida y Servicios Públicos",
      housingShelter: "Vivienda y Refugio",
      healthServices: "Servicios de Salud",
      howToAccess: "Cómo Acceder a los Servicios",
      homeServicesTitle: "Servicios del Centro H.O.M.E.",
      generalRequirements: "Requisitos Generales",
      photoId: "Identificación con foto",
      proofOfIncome: "Comprobante de ingresos (si aplica)",
      proofOfResidency: "Comprobante de residencia (si aplica)",
      servicesRegardless: "Servicios disponibles independientemente del estado de documentación",
      
      // Contact
      getInvolvedContact: "Participe y Contáctenos",
      contactSubtitle: "Únase a nuestra misión de reducir la falta de vivienda a cero funcional en el Condado de Hays a través de donaciones, voluntariado o asociación.",
      waysToHelp: "Formas de Ayudar",
      makeDonation: "Hacer una Donación",
      donationDesc: "Su donación apoya directamente servicios de manejo de casos, asistencia de emergencia y programas de vivienda para individuos y familias en necesidad.",
      donateNow: "Donar Ahora",
      volunteerDesc: "Únase a nuestros conteos en Punto de Tiempo, asista con apoyo de manejo de casos, ayude con eventos de recaudación de fondos, o contribuya con sus habilidades profesionales.",
      partnerWithUs: "Asóciese con Nosotros",
      partnerDesc: "Empresas locales, organizaciones y proveedores de servicios pueden asociarse con nosotros para expandir recursos y coordinar apoyo integral.",
      partner: "Asociarse",
      contactInformation: "Información de Contacto",
      phone: "Teléfono",
      email: "Correo Electrónico",
      serviceArea: "Área de Servicio",
      sendMessage: "Envíenos un Mensaje",
      firstName: "Nombre",
      lastName: "Apellido",
      subject: "Asunto",
      message: "Mensaje",
      sendMessageBtn: "Enviar Mensaje",
      messageFieldPlaceholder: "¿Cómo podemos ayudarle?",
      sendingMessage: "Enviando...",
      
      // Contact form subjects
      generalInquiry: "Consulta General",
      needServices: "Necesito Servicios",
      volunteerInterest: "Interés en Voluntariado",
      donationQuestion: "Pregunta sobre Donación",
      boardQuestion: "Pregunta de la Junta",
      partnership: "Asociación",
      
      // Founder Story (actual content from original site)
      founderStoryActual1: "Hannah Durrance llegó a San Marcos en 2013 como madre soltera sin hogar con cuatro hijos, huyendo de una situación abusiva. Luchó por encontrar vivienda mientras asistía a la Universidad Estatal de Texas, eventualmente durmiendo en su camioneta con los cuatro niños y llevándolos a clases.",
      founderStoryActual2: "Después de ser rechazada por refugios y agencias, dependió de miembros individuales de la comunidad que ayudaron a proporcionar alojamiento temporal en hoteles y apoyo de becas. Mientras mantenía un GPA de 3.2 y trabajaba 62 horas por semana, Hannah experimentó de primera mano las brechas en los servicios existentes para personas sin hogar.",
      founderStoryActual3: "En mayo de 2019, después de que un miembro del concejo municipal le dijera que si tenía la determinación, debería abordar ella misma el problema de la falta de vivienda, Hannah cofundó el Centro H.O.M.E. con el estudiante de Texas State Tegan Debrock. Hoy, como Directora Ejecutiva, lidera una organización completamente voluntaria donde \"cada centavo regresa al programa.\"",
      founderQuoteActual: "Vivienda Primero es un modelo que prioriza encontrar vivienda permanente para romper el ciclo de falta de vivienda. La vivienda es central para asegurar que los hogares puedan tener éxito al buscar empleos, asistencia médica, servicios de salud mental y otros servicios de apoyo.",
      founderQuoteAuthorActual: "Hannah Durrance, Fundadora y Directora Ejecutiva",
      
      // About Page Content
      organizationalHistory: "Historia Organizacional",
      foundationPeriod: "2013-2015: Fundación",
      foundationDesc: "Hannah Durrance experimenta la falta de vivienda con cuatro hijos, enfrenta barreras con agencias existentes, y sobrevive las Inundaciones del Día de los Caídos de 2015 mientras aún lucha con la inestabilidad de vivienda.",
      formationPeriod: "2017-2019: Formación",
      formationDesc: "Después de graduarse de la Universidad Estatal de Texas, Hannah se asocia con Tegan Debrock para escribir estatutos y formar una junta, estableciendo oficialmente el Centro H.O.M.E. como una organización sin fines de lucro 501(c)(3).",
      growthPeriod: "2020-Presente: Crecimiento e Impacto",
      growthDesc: "Realizó el primer Conteo en Punto de Tiempo en el Condado de Hays, estableció la Coalición de Personas Sin Hogar, desarrolló el programa de veteranos, y continúa el manejo de casos a pesar de los desafíos de financiamiento.",
      missionFocusAreas: "Áreas de Enfoque de la Misión",
      unhoused: "Individuos y familias sin hogar",
      lowIncome: "Individuos de bajos ingresos con discapacidades",
      veterans: "Veteranos que experimentan falta de vivienda",
      elderly: "Individuos mayores en riesgo",
      
      // Housing First & Values
      housingFirstApproach: "Enfoque de Vivienda Primero",
      housingFirstDesc1: "El Centro H.O.M.E. tiene un enfoque de \"vivienda primero\" para acabar con la falta de vivienda. Vivienda Primero es un modelo que prioriza encontrar vivienda permanente para romper el ciclo de falta de vivienda.",
      housingFirstDesc2: "Como Proyecto de Vivienda Primero, el Centro H.O.M.E. asegura que individuos y familias reciban asistencia para obtener vivienda primero. La vivienda es central para asegurar que los hogares sean estables y puedan tener éxito al buscar oportunidades de empleo, asistencia médica, servicios de salud mental, recursos de dependencia de drogas/alcohol y otros servicios de apoyo.",
      racialEqualityTitle: "Declaración de Igualdad Racial",
      racialEqualityDesc1: "Creemos en y defendemos valores de inclusión, equidad y justicia. Condenamos la islamofobia, racismo, sexismo y xenofobia en retórica o acción.",
      racialEqualityDesc2: "Damos la bienvenida a todas las personas y reconocemos los derechos de los individuos a vivir sus vidas con dignidad, libres de discriminación basada en su raza, afiliación religiosa, origen nacional o estatus migratorio. Aseguraremos la provisión de servicios y programas que sean accesibles y abiertos a todos los individuos.",
      
      // Current Challenges
      currentChallenges: "Desafíos Actuales y Necesidad Crítica",
      challengesSubtitle: "El Centro H.O.M.E. enfrenta desafíos significativos de financiamiento mientras la demanda de servicios continúa creciendo en todo el Condado de Hays.",
      fundingCrisis: "Crisis de Financiamiento",
      fundingCrisisDesc: "Los recortes de financiamiento federal han forzado el cierre de servicios de refugio. Las organizaciones sin fines de lucro más pequeñas luchan por competir por las subvenciones restantes mientras las organizaciones más grandes absorben el financiamiento disponible.",
      growingDemand: "Demanda Creciente",
      growingDemandDesc: "Sirvió a más de 300 familias en 2022. Los crecientes costos de alquiler y la escasez de vivienda en todo el Condado de Hays continúan aumentando la demanda de servicios de emergencia.",
      
      // Service Notice
      serviceLimitations: "Limitaciones de Servicio Actuales",
      serviceLimitationDesc1: "Debido a cambios en el financiamiento de subvenciones, el Centro H.O.M.E. actualmente no está haciendo nuevas colocaciones en moteles para refugio, excepto para nuestro programa de veteranos.",
      serviceLimitationDesc2: "Si usted es un veterano sin hogar que busca refugio temporal o servicios de manejo de casos, por favor comuníquese con nosotros sobre nuestro programa de veteranos que asiste a individuos con obtener vivienda.",
      serviceLimitationDesc3: "El Centro H.O.M.E. es un programa de manejo de casos para individuos que actualmente experimentan falta de vivienda, aquellos que están en riesgo de quedarse sin hogar, o aquellos que han experimentado estar sin hogar en los últimos 3 meses.",
      
      // Community page Spanish
      communitySubtitle: "Descubra el verdadero impacto del Centro H.O.M.E. a través de historias de éxito, asociaciones comunitarias, oportunidades de voluntariado y formas de apoyar nuestra misión.",
      stories: "Historias",
      testimonialsSubtitle: "Historias reales de miembros de la comunidad cuyas vidas han sido transformadas a través del enfoque de vivienda primero del Centro H.O.M.E. y servicios de apoyo integral.",
      supportOurMission: "Apoya Nuestra Misión",
      donateSubtitle: "Cada dólar apoya directamente programas de vivienda, servicios de manejo de casos y asistencia de emergencia para individuos y familias en el Condado de Hays.",
      donateVia: "Donar vía",
      story: "Historia",
      helpWriteNextStory: "Ayúdenos a Escribir la Próxima Historia de Éxito",
      helpWriteNextStoryDesc: "Su apoyo como voluntario o donante puede ayudar a transformar más vidas en nuestra comunidad. Cada contribución hace la diferencia para romper el ciclo de la falta de vivienda.",
      
      // Partners page
      communityPartners: "Socios Comunitarios",
      partnersDescription: "Nuestro trabajo no sería posible sin el apoyo de nuestros patrocinadores financieros, socios comunitarios, donantes y voluntarios. Gracias a todos nuestros donantes y socios comunitarios por su compromiso de alcanzar la falta de vivienda Cero Funcional en el Condado de Hays.",
      becomePartner: "Conviértase en Socio Comunitario",
      becomePartnerDesc: "Asóciese con el Centro H.O.M.E. para expandir recursos y coordinar apoyo integral para individuos y familias que experimentan falta de vivienda en el Condado de Hays.",
      contactUs: "Contáctenos",
      
      // Volunteer page
      learnHowToGetInvolved: "¡Aprenda Cómo Participar!",
      volunteerIntroDescription: "Estamos muy agradecidos con nuestros voluntarios y donantes que hacen posible nuestros esfuerzos. Las donaciones de comidas y artículos para el hogar ayudan a nuestros residentes del refugio a sentir que son parte de nuestra comunidad. Su apoyo hace una gran diferencia en las vidas de los individuos a quienes servimos.",
      volunteerOpportunities: "Las Oportunidades de Voluntariado Incluyen:",
      shareOurMission: "Compartir Nuestra Misión",
      shareOurMissionDesc: "Compartir nuestra misión en funciones comunitarias",
      emotionalSupport: "Proporcionar Apoyo Emocional",
      emotionalSupportDesc: "Proporcionar apoyo emocional a los clientes",
      fundraisingEvents: "Eventos de Recaudación de Fondos",
      fundraisingEventsDesc: "Organizar recaudaciones de fondos",
      sortDonations: "Clasificar Donaciones",
      sortDonationsDesc: "Clasificar donaciones",
      pickupDonations: "Recoger Donaciones",
      pickupDonationsDesc: "Recoger donaciones",
      groceryDelivery: "Entrega de Comestibles",
      groceryDeliveryDesc: "Entregar comestibles",
      transportClients: "Transportar Clientes",
      transportClientsDesc: "Transportar clientes a citas",
      helpMoving: "Ayudar con Mudanzas",
      helpMovingDesc: "Ayudar a mudar clientes a sus nuevos hogares",
      readyToVolunteer: "¿Listo para Ser Voluntario?",
      readyToVolunteerDesc: "¡Nuestros voluntarios son vitales para el trabajo que hacemos! Si le gustaría unirse a nuestro equipo, por favor háganos saber cómo le gustaría ayudar. ¡No podemos ayudar a nuestros amigos sin usted!",
      emailToVolunteer: "Envíenos un Email para Ser Voluntario",
      useContactForm: "Usar Formulario de Contacto",
      volunteerVitalMessage: "¡Nuestros voluntarios son vitales para el trabajo que hacemos!",
      cannotHelpWithoutYou: "¡No podemos ayudar a nuestros amigos sin usted!",
      
      // Donate page
      youCanMakeAnImpact: "Usted Puede Hacer un Impacto",
      donatePageDescription: "Nuestro objetivo es simple, servir a nuestra comunidad. Diariamente, nuestros voluntarios se conectan con aquellos que experimentan falta de vivienda o personas en riesgo de quedarse sin hogar. Ayudamos a proporcionar ayuda temporal y construir un puente a recursos disponibles en el Centro de Texas. Como toda organización, no podríamos continuar esta iniciativa sin nuestros donantes y voluntarios. ¡Ayúdenos a expandir nuestro impacto!",
      donationMethods: "Formas de Donar",
      paypalDescription: "Donaciones seguras en línea a través de PayPal",
      venmoDescription: "Pagos móviles rápidos a través de Venmo",
      cashappDescription: "Enviar donaciones usando CashApp",
      donorboxDescription: "Donaciones recurrentes y apoyo de campañas",
      openVenmo: "Abrir Venmo",
      paypalQRCode: "Código QR de PayPal",
      weAppreciateYourSupport: "¡Apreciamos Su Apoyo!",
      donationImpactMessage: "Cada donación apoya directamente nuestros servicios de manejo de casos, asistencia de emergencia y programas de vivienda. Juntos, podemos reducir la falta de vivienda a cero funcional en el Condado de Hays.",
      getUpdates: "Obtener Actualizaciones",
      
      // Missing Spanish translations
      aboutPrograms: "Acerca & Programas",
      aboutServicesSubtitle: "Conozca nuestros programas, junta directiva y recursos comunitarios para individuos que experimentan falta de vivienda en el Condado de Hays.",
      
      // Spanish board member descriptions
      joyceBerrymanDesc: "Residente local de San Marcos, Texas, defensora de impacto social y Ministra certificada de Steven comprometida a hacer un impacto positivo en la comunidad. Joyce pasó nueve años trabajando con jóvenes en riesgo en el sistema de escuelas públicas en el estado de Washington y fue voluntaria con Gear Up Washington State. Después de que su nieto de 27 años se convirtiera en víctima de violencia armada mientras experimentaba falta de vivienda en el Condado de Travis, Joyce se apasionó por abordar problemas sistémicos. Como ciudadana mayor criando a una hija adulta con enfermedad mental severa, ella conoce de primera mano que el ciclo de pobreza es difícil de romper sin intervención y apoyo.",
      scottCoveDesc: "Un estadounidense de clase trabajadora que ha experimentado falta de vivienda múltiples veces, incluyendo dormir en sofás mientras buscaba trabajo y vivir en una tienda mientras trabajaba tiempo completo y luchaba por estabilizarse financieramente. Estas experiencias consolidaron su creencia de que la vivienda es esencial para que la mayoría participe en la sociedad y debe ser considerada como un derecho humano como en la Declaración Universal de Derechos Humanos de las Naciones Unidas de 1948. Con más de 10 millones de apartamentos y casas vacías en los Estados Unidos, Scott cree que no hay excusas válidas para la crisis de vivienda de Estados Unidos.",
      kayceeBakerDesc: "Se unió a la junta del Centro H.O.M.E. en 2024 para apoyar a una organización que toma un enfoque de 'vivienda primero'. Son un organizador habilidoso, activista comunitario y escritor que cree que al conectar a vecinos sin hogar con recursos necesarios para asegurar vivienda estable, el Centro H.O.M.E. aumenta la calidad de vida para clientes y la comunidad en general. Como persona que ha estado temporalmente sin hogar en dos ocasiones en San Marcos, Kaycee entiende qué fácil es quedarse sin hogar y qué difícil se vuelve cada aspecto de la vida sin un hogar seguro.",
      jamesSummersDesc: "Tiene una Maestría en Contabilidad y ha pasado los últimos 18 años trabajando en el campo financiero. Actualmente trabaja como Examinador Financiero para el Departamento de Seguros de Texas y anteriormente trabajó como Auditor Regulatorio para Redpoint County Mutual Insurance Company. Antes de obtener su título en contabilidad, James sirvió en el Ejército de los EE.UU. como Analista de Inteligencia.",
      anitaIngleDesc: "Retirada del servicio del gobierno federal para ahora disfrutar su mejor vida sirviendo a otros. Es su deseo ver que todos en la comunidad que necesitan reciban refugio y buena nutrición. Como voluntaria regular del Banco de Alimentos del Condado de Hays, Anita ha visto de primera mano situaciones de falta de vivienda mientras hacía entregas de comestibles a ciudadanos temporalmente alojados en transición. Continúa abogando por aquellos sin vivienda permanente asistiendo a reuniones de la Coalición de Personas Sin Hogar, siendo voluntaria y conectándose en la comunidad. Las Escrituras son su principio rector: 'Cuando tuve hambre, me diste comida, cuando tuve sed, me diste agua...'",
      
      // Spanish data point descriptions
      unshelteredFirstCount: "individuos sin refugio (primer conteo)",
      childrenUnsheltered: "niños entre individuos sin refugio",
      unhoused2024: "individuos sin hogar identificados", 
      familiesRehoused: "familias con niños realojadas",
      veteransServed: "veteranos sin hogar servidos",
      familiesServedYear: "familias servidas durante el año",
      
      // H.O.M.E. Acronym Spanish
      homeAcronymTitle: "Lo Que Significa H.O.M.E.",
      homeless: "Sin Hogar",
      outreach: "Alcance",
      mitigation: "Mitigación", 
      emergency: "Emergencia",
      homelessDefinition: "Nos esforzamos por ayudar a individuos sin hogar a obtener vivienda y servicios esenciales",
      outreachDefinition: "Nos esforzamos por educar y construir conexiones comunitarias para crear conciencia sobre los desafíos que enfrentan las familias sin hogar",
      mitigationDefinition: "Nos esforzamos por coordinar recursos del área, lo que garantiza accesibilidad a servicios y reduce las barreras que enfrentan aquellos sin hogar",
      emergencyDefinition: "Respondemos rápidamente en tiempos de crisis con esfuerzos de alivio y prevención de la falta de vivienda",
      
      // Spanish testimonials (from homecentertx.org/testimonials)
      jayTestimonial: "Gracias al Centro H.O.M.E., tengo un lugar al que puedo llamar hogar. Me ayudaron a comenzar de nuevo.",
      jayStoryFull: "Jay comenzó a recibir manejo de casos con el Centro H.O.M.E. en 2021. En 6 meses, había alquilado su primer apartamento en varios años. Se mudó de una tienda a un pequeño apartamento. Gracias a donaciones de miembros de la comunidad, el Centro H.O.M.E. pudo proporcionar suministros de limpieza y artículos para el hogar para que Jay pudiera comenzar de nuevo.",
      brendaTestimonial: "Hace un año dormía en la parada de autobús, pero ahora, tengo un lugar propio gracias al Centro H.O.M.E. y los voluntarios que me apoyaron.",
      brendaStoryFull: "Durante el tiempo que Brenda estuvo inscrita en el programa de refugio, recibió transporte para aplicar para vivienda, recibió asistencia con su aplicación de seguro de salud, comenzó su aplicación para beneficios a largo plazo y aplicó para servicios locales para ayudar a asegurar que pudiera mudarse a una vivienda y mantenerse alojada.",
      
      // Spanish video content descriptions  
      veteransOutreachVideo: "Programa de Alcance para Veteranos",
      veteransVideoDesc: "Vea cómo el programa especializado para veteranos del Centro H.O.M.E. proporciona apoyo integral incluyendo refugio temporal, manejo de casos, transporte a servicios de VA y asistencia con reclamos de discapacidad.",
      watchFullTestimonials: "Ver Testimonios Completos",
      
      // Spanish Facebook Feed Section
      stayConnected: "Mantente Conectado",
      followLatestUpdates: "Sigue nuestras últimas actualizaciones, historias de éxito y eventos comunitarios en Facebook.",
      facebookLoadingMessage: "Cargando feed de Facebook... Si no carga, visita nuestra página directamente.",
      visitFacebookPage: "Visitar Página de Facebook",
      
      // Spanish volunteer opportunities  
      pitCountVolunteer: "Conteo en Punto de Tiempo",
      pitCountDesc: "Ayude con nuestros conteos bianuales de individuos sin hogar en el Condado de Hays para recolectar datos críticos para financiamiento.",
      caseManagementSupport: "Apoyo de Manejo de Casos",
      caseManagementSupportDesc: "Asista con tareas administrativas, transporte y servicios de apoyo a clientes.",
      professionalSkills: "Habilidades Profesionales", 
      professionalSkillsDesc: "Contribuya con su experiencia en áreas como servicios legales, atención médica, planificación financiera o capacitación laboral.",
      
      // Footer
      footerDesc: "Reduciendo la falta de vivienda a cero funcional en el Condado de Hays a través de alcance, mitigación y respuesta de emergencia con un enfoque de vivienda primero.",
      quickLinks: "Enlaces Rápidos",
      followImpact: "Siga nuestro impacto:",
      copyright: "© 2024 Centro H.O.M.E. Organización Sin Fines de Lucro 501(c)(3). Todos los derechos reservados.",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
