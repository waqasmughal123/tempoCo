import Button from '../../components/Button'

const Impact = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gradient-to-r from-orange-100 to-red-100 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80')",
          backgroundPosition: 'center center'
        }}>
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        </div>
        
        {/* Content Overlay */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Our Impact
              </h1>
              <div className="bg-white bg-opacity-90 p-8 rounded-lg">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Impact: Ensuring Fair Opportunity To Reach Potential
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  At Tempo Co., we believe in the power of giving back and creating opportunities for those in need. That's why with every client that joins us, we're committed to donating funds to provide a school pack for a child in the Philippines, helping them take a crucial step toward their education and dreams, fulfilling their full potential.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 relative">
        {/* Decorative Hexagons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-200 to-green-200 transform rotate-12 opacity-60"></div>
          <div className="absolute top-20 right-1/4 w-16 h-16 bg-gradient-to-br from-purple-200 to-blue-200 transform rotate-45 opacity-60"></div>
          <div className="absolute top-1/2 right-10 w-8 h-8 bg-orange-300 transform rotate-12 opacity-60"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-br from-purple-300 to-blue-300 transform -rotate-12 opacity-60"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Our Pledge Section */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Our Pledge: Empowering Dreams, One School Bag at a Time
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              One bag you give today, one dream fulfilled tomorrow.
            </p>
          </div>

          {/* Back to School 2024 Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            {/* Left Side - Back to School Graphic */}
            <div className="bg-gradient-to-br from-orange-400 to-red-500 p-8 rounded-2xl text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-2">BACK TO SCHOOL</h3>
                <h4 className="text-4xl font-bold mb-6">2024</h4>
                
                {/* School Icons */}
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    </svg>
                  </div>
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10.26A7.968 7.968 0 015.5 14c1.669 0 3.218.51 4.5 1.385V4.804zM11 4.804c1.282-.875 2.831-1.385 4.5-1.385 1.255 0 2.443.29 3.5.804v10.26a7.968 7.968 0 00-3.5-.804c-1.669 0-3.218.51-4.5 1.385V4.804z" />
                    </svg>
                  </div>
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.482 0l5.5-2.35A1 1 0 0017 8.5V6.5a1 1 0 00-1.318-.95l-5.5 2.35a3 3 0 00-2.482 0L6.318 5.55A1 1 0 005 6.5v2a1 1 0 00.682.95l3.618 1.55z" />
                    </svg>
                  </div>
                </div>

                {/* Images */}
                <div className="flex gap-4 mb-6">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>

                <Button className="w-full bg-white text-orange-500 hover:bg-gray-100 font-bold py-3 px-6 rounded-lg">
                  GIVE SCHOOL KIT NOW
                </Button>
              </div>
            </div>

            {/* Right Side - Description */}
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                In the Philippines, the cost of school supplies has soared by 16% this year, straining household budgets more than ever. Families now find themselves dedicating over half of their monthly income just to cover basic school needs like pencils, notebooks, and bags. For many, this expense becomes a barrier that keeps their children out of school and stops them from reaching their full potential.
              </p>
            </div>
          </div>

          {/* Education is a Right Section */}
          <div className="mb-20">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
              Education is a right, not a privilege.
            </h3>

            <div className="space-y-12">
              {/* First Block */}
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-12 h-12 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10.26A7.968 7.968 0 015.5 14c1.669 0 3.218.51 4.5 1.385V4.804zM11 4.804c1.282-.875 2.831-1.385 4.5-1.385 1.255 0 2.443.29 3.5.804v10.26a7.968 7.968 0 00-3.5-.804c-1.669 0-3.218.51-4.5 1.385V4.804z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    World Vision stands firm in this belief and advocates for every child's access to quality education, no matter the circumstances. By providing essential learning materials, we're not just easing a financial burden; we're inspiring hope and determination in young minds.
                  </p>
                </div>
              </div>

              {/* Second Block */}
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-12 h-12 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    When you partner with Tempo Co., you're not just investing in your business—you're investing in a brighter future for children. Your support ensures that they no longer feel held back by a lack of supplies but instead move forward, proudly carrying not just new school bags, but renewed hope and the promise of a brighter tomorrow.
                  </p>
                </div>
              </div>

              {/* Third Block */}
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-12 h-12 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    These packs not only include large school bags and all the notepads, pens, pencils, crayons and writing essentials needed, they also include raincoats and foldable umbrellas to keep the kids dry on those rainy days.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tempo Co Community Impact Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="bg-gradient-to-br from-pink-200 to-red-200 p-8 rounded-2xl">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto">
                <svg className="w-16 h-16 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                As an Australian company with operations in the Philippines, we're dedicated to uplifting the communities where our employees live and work.
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our pledge to donate school supplies with every new client isn't just about giving back—it's about making a meaningful impact in the lives of children and supporting their journey toward a brighter future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-[#F8B87B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-red mb-8">
                Our Values
              </h2>
            </div>
            <div>
              <p className="text-xl text-black leading-relaxed">
                At Tempo Co, we're all about fostering honest, innovative, and solutions-focused approaches. We value our impact on the world around us and are committed to creating successful outcomes for our VAs and clients alike. We've got your back!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Impact
