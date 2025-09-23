import Card from '../../../components/Card'
import Button from '../../../components/Button'

const BlogPostsSection = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Myths About Outsourcing That Are Costing Allied Health Businesses Time and Money",
      excerpt: "Outsourcing doesn't work for small businesses. You lose control over your operations. The quality will suffer. These are just some of the common myths that prevent allied health businesses from reaping the benefits of outsourcing. In this article, we'll debunk these myths and show you how outsourcing can actually help your business grow.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
      category: "Business Growth",
      readTime: "5 min read",
      date: "Dec 15, 2024"
    },
    {
      id: 2,
      title: "Secrets to Running a Hybrid Allied Health Business with Ease",
      excerpt: "Running a business that balances online and in-person services can be challenging, but it's also incredibly rewarding. Learn the secrets to managing both aspects of your practice effectively, from scheduling and client management to maintaining quality care across all channels.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=250&fit=crop",
      category: "Business Strategy",
      readTime: "7 min read",
      date: "Dec 12, 2024"
    },
    {
      id: 3,
      title: "Why Outsourcing to the Philippines is the Best Move For Allied Health Businesses",
      excerpt: "The Philippines has become a global leader in providing high-quality virtual assistance services. Discover why allied health businesses are choosing Filipino VAs for their administrative needs, patient support, and business operations.",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=250&fit=crop",
      category: "Outsourcing",
      readTime: "6 min read",
      date: "Dec 10, 2024"
    },
    {
      id: 4,
      title: "5 Signs Your Allied Health Business Is Ready to Start Outsourcing",
      excerpt: "Are you feeling stretched thin? Overwhelmed with administrative tasks? Missing growth opportunities? These are just a few signs that your allied health business might be ready to start outsourcing. Learn how to identify when it's time to bring in virtual support.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      category: "Business Growth",
      readTime: "4 min read",
      date: "Dec 8, 2024"
    }
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-white bg-opacity-90 px-3 py-1 rounded-full">
                    <span className="text-sm font-medium text-gray-700">Tempo Co</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                
                <Button 
                  size="medium" 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg"
                >
                  Read more
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button 
            size="large" 
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-lg font-semibold rounded-lg"
          >
            Load More Articles
          </Button>
        </div>
      </div>
    </section>
  )
}

export default BlogPostsSection
