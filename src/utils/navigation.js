import { useNavigate, useLocation } from 'react-router-dom'
import { ROUTES } from './routes'

// Custom hook for navigation utilities
export const useNavigation = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const goTo = (path, options = {}) => {
    if (typeof path === 'string') {
      navigate(path, options)
    } else if (path && path.path) {
      navigate(path.path, options)
    }
  }

  const goBack = () => {
    navigate(-1)
  }

  const goForward = () => {
    navigate(1)
  }

  const replace = (path, options = {}) => {
    navigate(path, { replace: true, ...options })
  }

  const isCurrentRoute = (path) => {
    return location.pathname === path
  }

  const isCurrentRouteGroup = (routeGroup) => {
    return routeGroup.includes(location.pathname)
  }

  return {
    goTo,
    goBack,
    goForward,
    replace,
    isCurrentRoute,
    isCurrentRouteGroup,
    currentPath: location.pathname,
  }
}

// Utility functions for external navigation
export const openExternalLink = (url, target = '_blank') => {
  if (typeof window !== 'undefined') {
    window.open(url, target, 'noopener,noreferrer')
  }
}

export const openEmail = (email, subject = '', body = '') => {
  const mailtoUrl = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}${body ? `&body=${encodeURIComponent(body)}` : ''}`
  openExternalLink(mailtoUrl, '_self')
}

export const openPhone = (phone) => {
  const telUrl = `tel:${phone}`
  openExternalLink(telUrl, '_self')
}

// Scroll utilities for smooth scrolling to sections
export const scrollToSection = (sectionId, offset = 0) => {
  if (typeof window !== 'undefined') {
    const element = document.getElementById(sectionId)
    if (element) {
      const elementPosition = element.offsetTop - offset
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  }
}

export const scrollToTop = () => {
  if (typeof window !== 'undefined') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }
}

// Navigation helpers for common actions
export const navigationHelpers = {
  // Go to specific pages
  goToHome: () => ROUTES.HOME,
  goToAbout: () => ROUTES.ABOUT,
  goToSupport: () => ROUTES.SUPPORT,
  goToTempoTech: () => ROUTES.TEMPO_TECH,
  goToSuccessStories: () => ROUTES.SUCCESS_STORIES,
  goToContact: () => ROUTES.CONTACT,
  goToCareer: () => ROUTES.CAREER,
  goToStrategyCall: () => ROUTES.STRATEGY_CALL,
  
  // Go to sections within pages
  goToPricing: () => `${ROUTES.TEMPO_TECH}#pricing`,
  goToFeatures: () => `${ROUTES.TEMPO_TECH}#features`,
  goToTestimonials: () => `${ROUTES.TEMPO_TECH}#testimonials`,
  
  // External links
  goToGitHub: () => ROUTES.EXTERNAL.GITHUB,
  goToLinkedIn: () => ROUTES.EXTERNAL.LINKEDIN,
  goToTwitter: () => ROUTES.EXTERNAL.TWITTER,
}

// Route validation
export const isValidRoute = (path) => {
  return Object.values(ROUTES).includes(path) || 
         Object.values(ROUTES.EXTERNAL).includes(path)
}

// Breadcrumb generation
export const generateBreadcrumbs = (currentPath) => {
  const breadcrumbs = []
  const pathSegments = currentPath.split('/').filter(segment => segment)
  
  let currentBreadcrumbPath = ''
  
  pathSegments.forEach((segment, index) => {
    currentBreadcrumbPath += `/${segment}`
    
    // Find the route name
    const routeName = Object.entries(ROUTES).find(([key, value]) => value === currentBreadcrumbPath)?.[0]
    
    if (routeName) {
      breadcrumbs.push({
        label: routeName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        path: currentBreadcrumbPath,
        isLast: index === pathSegments.length - 1
      })
    }
  })
  
  return breadcrumbs
}
