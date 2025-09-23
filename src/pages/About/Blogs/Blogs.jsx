// Import all section components
import HeroSection from './HeroSection'
import CategoryFilterSection from './CategoryFilterSection'
import BlogPostsSection from './BlogPostsSection'
import NewsletterSignupSection from './NewsletterSignupSection'
import FeaturedTopicsSection from './FeaturedTopicsSection'

const Blogs = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <CategoryFilterSection />
      <BlogPostsSection />
      <NewsletterSignupSection />
      <FeaturedTopicsSection />
    </div>
  )
}

export default Blogs
