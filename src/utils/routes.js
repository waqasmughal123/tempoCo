// Centralized route constants for the entire application
export const ROUTES = {
  // Main pages
  HOME: '/',
  ABOUT: '/about',
  SUPPORT: '/support',
  TEMPO_TECH: '/tempo-tech',
  SUCCESS_STORIES: '/success-stories',
  CONTACT: '/contact',
  CAREER: '/career',
  STRATEGY_CALL: '/strategy-call',
  PRIVACY_POLICY: '/privacy-policy',
  TERMS_CONDITIONS: '/terms-and-conditions',
  
  // About subsections
  WHO_WE_ARE: '/about/who-we-are',
  IMPACT: '/about/impact',
  CONTACT_ABOUT: '/about/contact',
  JOIN_OUR_TEAM: '/about/join-our-team',
  VA_TRAINING: '/va-training',
  BLOGS: '/blogs',
  
  // Get Support subsections
  CONSTRUCTION: '/get-support/construction',
  HEALTH_WELLNESS: '/get-support/health-wellness',
  ADMINISTRATION: '/get-support/administration',
  MARKETING: '/get-support/marketing',
  FREE_RESOURCES: '/get-support/free-resources',
  
  // Success Stories subsections
  CLIENT_REVIEWS: '/client-reviews',
  
  // Legacy routes (for backward compatibility)
  SERVICES: '/services',
  WORK_WITH_US: '/work-with-us',
  
  // External links
  EXTERNAL: {
    GITHUB: 'https://github.com',
    LINKEDIN: 'https://linkedin.com',
    TWITTER: 'https://twitter.com',
  }
}

// Route groups for easier management
export const ROUTE_GROUPS = {
  ABOUT: [
    ROUTES.ABOUT,
    ROUTES.WHO_WE_ARE,
    ROUTES.IMPACT,
    ROUTES.CONTACT_ABOUT,
    ROUTES.JOIN_OUR_TEAM,
    ROUTES.VA_TRAINING,
    ROUTES.BLOGS,
  ],
  SUPPORT: [
    ROUTES.SUPPORT,
    ROUTES.CONSTRUCTION,
    ROUTES.HEALTH_WELLNESS,
    ROUTES.ADMINISTRATION,
    ROUTES.MARKETING,
    ROUTES.FREE_RESOURCES,
  ],
  SUCCESS_STORIES: [
    ROUTES.SUCCESS_STORIES,
    ROUTES.CLIENT_REVIEWS,
  ],
  MAIN_NAV: [
    ROUTES.HOME,
    ROUTES.ABOUT,
    ROUTES.SUPPORT,
    ROUTES.TEMPO_TECH,
    ROUTES.SUCCESS_STORIES,
    ROUTES.CONTACT,
  ]
}

// Navigation items configuration
export const NAV_ITEMS = [
  {
    label: "Get Support",
    path: ROUTES.SUPPORT,
    dropdown: [
      { path: ROUTES.CONSTRUCTION, label: "Construction" },
      { path: ROUTES.HEALTH_WELLNESS, label: "Health & Wellness" },
      { path: ROUTES.ADMINISTRATION, label: "Administration" },
      { path: ROUTES.MARKETING, label: "Marketing" },
      { path: ROUTES.FREE_RESOURCES, label: "Free Resources" },
    ],
  },
  {
    label: "About",
    path: ROUTES.ABOUT,
    dropdown: [
      { path: ROUTES.WHO_WE_ARE, label: "Who We Are" },
      { path: ROUTES.IMPACT, label: "Impact" },
      { path: ROUTES.CONTACT_ABOUT, label: "Contact" },
      { path: ROUTES.JOIN_OUR_TEAM, label: "Join Our Team" },
      { path: ROUTES.VA_TRAINING, label: "VA Training" },
      { path: ROUTES.BLOGS, label: "Blogs" },
    ],
  },
  { path: ROUTES.TEMPO_TECH, label: "Tempo Tech" },
  { 
    label: "Success Stories", 
    path: ROUTES.SUCCESS_STORIES,
    dropdown: [
      { path: ROUTES.CLIENT_REVIEWS, label: "Client Reviews" },
    ],
  },
  { path: ROUTES.CONTACT, label: "Contact" },
]

// Page titles for SEO and navigation
export const PAGE_TITLES = {
  [ROUTES.HOME]: 'Tempo Co - Virtual Assistant Services',
  [ROUTES.ABOUT]: 'About Us - Tempo Co',
  [ROUTES.SUPPORT]: 'Get Support - Tempo Co',
  [ROUTES.TEMPO_TECH]: 'Tempo Tech - Virtual Assistant Platform',
  [ROUTES.SUCCESS_STORIES]: 'Success Stories - Tempo Co',
  [ROUTES.CONTACT]: 'Contact Us - Tempo Co',
  [ROUTES.CAREER]: 'Careers - Tempo Co',
  [ROUTES.STRATEGY_CALL]: 'Book Strategy Call - Tempo Co',
  [ROUTES.PRIVACY_POLICY]: 'Privacy Policy - Tempo Co',
  [ROUTES.TERMS_CONDITIONS]: 'Terms & Conditions - Tempo Co',
  [ROUTES.WHO_WE_ARE]: 'Who We Are - Tempo Co',
  [ROUTES.IMPACT]: 'Our Impact - Tempo Co',
  [ROUTES.JOIN_OUR_TEAM]: 'Join Our Team - Tempo Co',
  [ROUTES.VA_TRAINING]: 'VA Training - Tempo Co',
  [ROUTES.BLOGS]: 'Blogs - Tempo Co',
  [ROUTES.CONSTRUCTION]: 'Construction Support - Tempo Co',
  [ROUTES.HEALTH_WELLNESS]: 'Health & Wellness Support - Tempo Co',
  [ROUTES.ADMINISTRATION]: 'Administration Support - Tempo Co',
  [ROUTES.MARKETING]: 'Marketing Support - Tempo Co',
  [ROUTES.FREE_RESOURCES]: 'Free Resources - Tempo Co',
  [ROUTES.CLIENT_REVIEWS]: 'Client Reviews - Tempo Co',
}

// Helper functions
export const isRouteActive = (currentPath, targetPath) => {
  return currentPath === targetPath
}

export const isRouteGroupActive = (currentPath, routeGroup) => {
  return routeGroup.includes(currentPath)
}

export const getPageTitle = (path) => {
  return PAGE_TITLES[path] || 'Tempo Co - Virtual Assistant Services'
}

export const isExternalLink = (url) => {
  return url.startsWith('http') || url.startsWith('mailto:') || url.startsWith('tel:')
}
