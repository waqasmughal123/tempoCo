import Button from '../../components/Button'
import featureImg from '../../assets/featureImg.png'
import professionalWoman from '../../assets/professionalWoman.png'

const JoinOurTeam = () => {
   {/* Yeh 'How to Apply' wala data hai */}
 const applicationSteps = [
   {
     step: 1,
     title: "Submit Your Application",
     description: "Fill out the application form below with your details and experience.",
     icon: (
       // Document with lines and circles (application form icon)
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-white">
         <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
         <circle cx="8" cy="8" r="1" fill="currentColor" />
         <circle cx="12" cy="8" r="1" fill="currentColor" />
         <circle cx="16" cy="8" r="1" fill="currentColor" />
       </svg>
     ),
   },
   {
     step: 2,
     title: "Interview with Our Team",
     description: "We'll have a chat to get to know you better and see how you'd fit into Tempo Co.",
     icon: (
       // Hand holding telephone receiver
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-white">
         <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
         <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 3.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75a.75.75 0 01.75-.75h.75z" />
       </svg>
     ),
   },
   {
     step: 3,
     title: "Undergo Upskill Experienced Virtual Assistants",
     description: "Get ready for a hands-on assessment! Over 5 days, you'll tackle daily tasks designed to test and sharpen your VA skills. Each challenge must be completed successfully to move forward and join the Tempo Co team.",
     icon: (
       // Two hands clapping/high-five gesture
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-white">
         <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
         <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM15.501 20.118a7.5 7.5 0 00-14.998 0A17.933 17.933 0 0112 21.75c2.676 0 5.216-.584 7.499-1.632z" />
         <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
       </svg>
     ),
   },
   {
     step: 4,
     title: "Get Matched",
     description: "Once you're in, we'll match you with a business that suits your skills and goals. We'll be there every step of the way to support your success!",
     icon: (
       // Two fists bumping together
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-white">
         <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
         <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM15.501 20.118a7.5 7.5 0 00-14.998 0A17.933 17.933 0 0112 21.75c2.676 0 5.216-.584 7.499-1.632z" />
         <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
       </svg>
     ),
   },
 ];
  
  const jobListings = [
    {
      title: "Online Business Manager (OBM)",
      location: "Remote - Philippines",
      schedule: "Day Shift (Australian Time Zone)",
      hours: "Part-Time (20 hours/week with possibility to scale up to full-time)",
      description: "Manage and oversee business operations for our clients, ensuring smooth day-to-day activities and strategic growth."
    },
    {
      title: "Admin Virtual Assistant",
      location: "Remote - Philippines",
      schedule: "Day Shift (Australian Time Zone)",
      hours: "Part-Time (20 hours/week with possibility to scale up to full-time)",
      description: "Provide comprehensive administrative support to our clients, handling tasks from email management to project coordination."
    }
  ]

  const benefits = [
    {
      title: "Above-Average Pay",
      description: "We offer competitive salaries that recognize your skills and experience, plus opportunities for performance bonuses."
    },
    {
      title: "Ongoing Learning & Growth",
      description: "Access to our exclusive VA portal means you can upskill in areas like AI tech and digital marketing, keeping you ahead of the curve."
    },
    {
      title: "Supportive Community",
      description: "You're never alone at Tempo Co. With an Australian-based management and a tight-knit community of fellow VAs, help is always just a message away."
    },
    {
      title: "Client Matching That Works for You",
      description: "We match you with clients based on your skills and preferences, ensuring a smooth and enjoyable working relationship."
    },
    {
      title: "Paid Holidays & Time Off",
      description: "We believe in balance. Our full-time VAs enjoy paid time off so you can recharge and come back ready to make an impact."
    },
    {
      title: "Opportunities for Growth",
      description: "With regular strategy sessions and check-ins, you'll have the chance to grow within your role and take on new challenges."
    },
    {
      title: "Access to Exclusive Resources",
      description: "Get access to our comprehensive toolkit, templates, and resources that help you deliver exceptional service to our clients."
    },
    {
      title: "Feel Good About Your Work",
      description: "Beyond the job, know that you're contributing to a business that values ethical practices, community support, and positive impact."
    }
  ]


  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#dfd9cd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-[40%_60%] gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-red-600 ">
                Join the Tempo Co Team!
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Hey, future VA legend! Are you ready to be part of a team that values you,
                supports your growth, and helps small businesses thrive? At Tempo Co, we're
                all about making a real impact—not just for our clients but for our VAs too.
              </p>
              <Button
                size="large"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold rounded-lg"
              >
                Apply Now!
              </Button>
            </div>
            <div className="relative min-h-[700px] min-w-[1100px]">
              <img
                src={featureImg}
                alt="Tempo Co Team - Professional laptop with applications"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
              <div className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                Time on your Terms
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Career Section */}
      <section className="relative">
        {/* Background image aur Red overlay */}
        <div className="relative h-[900px] overflow-hidden ">
          {/* Background Image with Blur */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&h=400&fit=crop')",
              filter: 'blur(3px)', // Image ko thoda aur blur kiya gaya hai
              transform: 'scale(1.1)'
            }}
          ></div>
          {/* Red Overlay with Opacity */}
          <div className="absolute inset-0 bg-[#E96060] opacity-90"></div>

          {/* 'CAREERS' Heading and Job Cards */}
          <div className="relative h-full flex flex-col items-center justify-center">
            <h2 className="text-6xl md:text-7xl font-bold text-[#F8B87B] tracking-widest mb-16">
              CAREERS
            </h2>
            
            {/* Job Cards */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {jobListings.map((job, index) => (
                  <div key={index} className="bg-[#FEEBE8] p-12 rounded-xl shadow-2xl min-h-[500px] flex flex-col justify-between">
                    <div>
                      <div className="text-center mb-8">
                        <span className="bg-[#FEEBE8] text-gray-800 px-6 py-3 rounded-full text-base font-semibold uppercase tracking-wide">
                          HIRING
                        </span>
                      </div>
                      <h3 className="text-4xl font-bold text-center mb-8 leading-tight">{job.title}</h3>
                      <div className="space-y-4 mb-10">
                        <div className="flex items-start text-gray-700">
                          <svg className="w-6 h-6 mr-4 text-red-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-lg leading-relaxed">{job.location}</span>
                        </div>
                        <div className="flex items-start text-gray-700">
                          <svg className="w-6 h-6 mr-4 text-red-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-lg leading-relaxed">{job.schedule}</span>
                        </div>
                        <div className="flex items-start text-gray-700">
                          <svg className="w-6 h-6 mr-4 text-red-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-lg leading-relaxed">{job.hours}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      className="w-full bg-orange-300 hover:bg-orange-400 text-white font-bold py-5 px-8 rounded-lg text-xl uppercase transition duration-300 ease-in-out transform hover:scale-105"
                    >
                      I'M INTERESTED
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work with Us Section */}
      <section className="py-20 bg-[#FFFFFF] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-6">
              Why Work with Us?
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              At Tempo Co, our Virtual Assistants are more than just support staff; they're a key part of what makes us tick.
              Here's why you'll love being on our team:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div>
                <h3 className="text-2xl font-bold text-red-600 mb-4">Be Part of a Human-Centred Team:</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We're all about people. From our clients to our team, we value honest, transparent, and meaningful connections.
                  You're never just a number here.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-red-600 mb-4">Competitive Pay & Benefits:</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We believe in fair pay and benefits that help you thrive in your role. We're committed to offering
                  above-average salaries, opportunities for advancement, and support from our Australian-based management team.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-red-600 mb-4">Make an Impact Beyond Work:</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Every time a new client joins, we donate to World Vision Philippines to support communities in need.
                  You'll be making a difference just by being part of the team!
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-red-600 rounded-2xl h-[600px] relative overflow-hidden">
                {/* Background decorative elements */}
                <div className="absolute top-4 right-4 w-32 h-32 bg-pink-200 rounded-full opacity-20"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 bg-orange-200 rounded-full opacity-30"></div>
                
                {/* Full image background */}
                <img 
                  src={professionalWoman} 
                  alt="Professional woman" 
                  className="w-full h-full object-cover rounded-2xl"
                />                
                {/* Decorative wave element */}
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-pink-200 rounded-full opacity-60"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-[#FEEBE8] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-6">
              Benefits of Joining Tempo Co
            </h2>
            <p className="text-2xl text-black max-w-4xl mx-auto leading-relaxed">
              We know that happy VAs make the best team members, so we've packed in heaps of benefits
              that make working with us awesome:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-[#FFD1CA] rounded-xl p-8 pink-100shadow-lg hover:shadow-xl transition-shadow duration-300 max-h-[400px] max-w-[250px]">
                <h3 className="text-xl font-bold text-red-600 mb-4 leading-tight">{benefit.title}</h3>
                <p className="text-black text-lg text-base leading-relaxed text-center">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* How to Apply Section */}
<section className="py-20 bg-white"> {/* Background color change to match image */}
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-6">
        How to Apply
      </h2>
      <p className="text-xl text-gray-700 max-w-3xl mx-auto">
        Ready to take the next step? Here's how you can join the Tempo Co family:
      </p>
    </div>

    <div className="space-y-8">
      {applicationSteps.map((step, index) => (
        <div key={index} className="bg-[#FFF4F3] rounded-2xl p-8 shadow-md"> {/* Card background color change and shadow adjusted */}
          <div className="flex items-center space-x-6">
             {/* Number and Icon Group */}
             <div className="relative flex-shrink-0 w-20 h-20"> {/* Adjusted size for better proportions */}
               {/* Icon Circle (main circle) */}
               <div className="absolute inset-0 w-20 h-20 bg-orange-400 rounded-full flex items-center justify-center z-0">
                 <div className="text-white w-12 h-12"> {/* Larger icon */}
                   {step.icon}
                 </div>
               </div>
               {/* Small Number Circle (overlapping at top-left) */}
               <div className="absolute -top-2 -left-2 w-10 h-10 bg-[#EA5050] text-black rounded-full flex items-center justify-center text-2xl font-bold z-10 shadow-lg">
                 {step.step}
               </div>
             </div>
            
            {/* Content */}
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-red-600 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-800 text-lg leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Our Values Section */}
      <section className="py-20 bg-[#F8B87B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Title on the left */}
            <div className="flex-shrink-0 mr-12">
              <h2 className="text-6xl font-bold text-red-600 leading-tight">
                Our<br />Values
              </h2>
            </div>
            
            {/* Content on the right */}
            <div className="flex-1 max-w-3xl">
              <p className="text-lg text-gray-800 leading-relaxed">
                At Tempo Co, we're all about being honest, innovative, and solutions-focused.
                We value our impact on the world around us and are committed to creating successful
                outcomes for our VAs and clients alike. We've got your back!
              </p>
            </div>
          </div>
        </div>
      </section>

     
    </div>
  )
}

export default JoinOurTeam
