import Card from '../../components/Card'
import Button from '../../components/Button'

const WhoWeAre = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      bio: 'Passionate about empowering small businesses through virtual assistance and innovative solutions. With over 10 years in business development.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      experience: '10+ years',
      specialty: 'Business Strategy'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      bio: 'Expert in streamlining business processes and building high-performing virtual teams. Previously led operations at Fortune 500 companies.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      experience: '12+ years',
      specialty: 'Operations Management'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Training Director',
      bio: 'Dedicated to developing comprehensive training programs that set our VAs up for success. Former corporate training specialist.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      experience: '8+ years',
      specialty: 'Training & Development'
    },
    {
      name: 'David Park',
      role: 'Client Success Manager',
      bio: 'Ensures every client receives exceptional service and achieves their business goals. Background in customer success and account management.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      experience: '7+ years',
      specialty: 'Client Relations'
    }
  ]

  const values = [
    {
      title: "Excellence",
      description: "We strive for excellence in every interaction, ensuring our clients receive the highest quality service.",
      icon: "⭐"
    },
    {
      title: "Integrity",
      description: "We maintain the highest standards of honesty and transparency in all our business relationships.",
      icon: "🤝"
    },
    {
      title: "Innovation",
      description: "We continuously innovate and improve our services to stay ahead of industry trends.",
      icon: "💡"
    },
    {
      title: "Collaboration",
      description: "We believe in the power of collaboration and work closely with our clients as partners.",
      icon: "🤝"
    }
  ]

  const milestones = [
    {
      year: "2018",
      title: "Company Founded",
      description: "Tempo Co was established with a vision to revolutionize virtual assistance services."
    },
    {
      year: "2019",
      title: "First 100 Clients",
      description: "Reached our first milestone of 100 satisfied clients across various industries."
    },
    {
      year: "2020",
      title: "Remote Work Revolution",
      description: "Adapted to the changing landscape and helped businesses transition to remote operations."
    },
    {
      year: "2021",
      title: "500+ VAs Trained",
      description: "Successfully trained and deployed over 500 virtual assistants worldwide."
    },
    {
      year: "2022",
      title: "International Expansion",
      description: "Expanded our services to serve clients across multiple countries and time zones."
    },
    {
      year: "2023",
      title: "1000+ Happy Clients",
      description: "Celebrated reaching over 1000 satisfied clients and continued growth."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Who We Are
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Meet the passionate team behind Tempo Co, dedicated to transforming businesses 
              through exceptional virtual assistance and innovative solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                At Tempo Co, we believe in the power of virtual assistance to transform 
                small and medium businesses. Our mission is to provide exceptional virtual 
                support that allows business owners to focus on what they do best while 
                we handle the rest.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We specialize in connecting businesses with highly-trained virtual assistants 
                who can handle everything from administrative tasks to complex project management, 
                all while maintaining the highest standards of quality and professionalism.
              </p>
              <Button size="large" className="bg-red-600 hover:bg-red-700 text-white">
                Learn More About Our Process
              </Button>
            </div>
            <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg mb-6">
                To be the leading provider of virtual assistance services, empowering 
                businesses worldwide to achieve their full potential through innovative 
                solutions and exceptional support.
              </p>
              <h3 className="text-2xl font-bold mb-4">Our Values</h3>
              <ul className="space-y-4">
                {values.map((value, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-2xl mr-3">{value.icon}</span>
                    <div>
                      <div className="font-semibold mb-1">{value.title}</div>
                      <div className="text-sm">{value.description}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The experienced professionals behind Tempo Co who make everything possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-red-600 font-medium mb-2">
                  {member.role}
                </p>
                <p className="text-sm text-gray-500 mb-2">
                  {member.experience} • {member.specialty}
                </p>
                <p className="text-gray-600 text-sm">
                  {member.bio}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to becoming a trusted partner for businesses worldwide, 
              here's our story of growth and success.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-red-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-start">
                  {/* Timeline dot */}
                  <div className="relative z-10 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mr-8 flex-shrink-0">
                    <span className="text-white font-bold text-sm">{milestone.year}</span>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-red-100">VAs Trained</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">1000+</div>
              <div className="text-red-100">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-red-100">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-red-100">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Join hundreds of businesses that trust Tempo Co for their virtual assistance needs. 
            Let us help you grow your business while you focus on what matters most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="large" 
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Hire A VA
            </Button>
            <Button 
              size="large" 
              className="bg-orange-500 text-white hover:bg-orange-600 px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Join Our Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default WhoWeAre
