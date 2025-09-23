import { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../../components/Card'
import Button from '../../components/Button'

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    businessName: '',
    websiteUrl: '',
    businessNeeds: ''
  })

  const [selectedDate, setSelectedDate] = useState(new Date())
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We\'ll get back to you soon.')
    setFormData({ firstName: '', lastName: '', email: '', phone: '', businessName: '', websiteUrl: '', businessNeeds: '' })
  }

  const handleDateSelect = (date) => {
    setSelectedDate(date)
  }

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }

    return days
  }

  const navigateMonth = (direction) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev)
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1)
      } else {
        newMonth.setMonth(prev.getMonth() + 1)
      }
      return newMonth
    })
  }

  const isDateSelected = (date) => {
    return selectedDate && date &&
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
  }

  const isDateAvailable = (date) => {
    // Simple logic - make some dates available (you can customize this)
    if (!date) return false
    const day = date.getDate()
    return day === 11 || day === 15 || day === 16
  }


  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-red-600">
              Contact Us
            </h1>
            <div className="w-[300px] h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-sm text-black max-w-4xl mx-auto">
              We kindly request that all hopeful VA Applicants looking for a job do not apply for jobs through this call form.
              Any calls booked through this form for those looking for a job will lead to an unsuccessful application.
              Please follow the instructions for job application carefully.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="p-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Calendar Booking Section */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-[#F8B87B] flex flex-col">
              <h2 className="text-3xl font-bold text-red-600 mb-4">
                Ready to hire a VA? Let's chat!
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Schedule a FREE call below at a time that works best for you!
              </p>

              {/* Company Branding */}
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white font-bold mr-3">
                  X
                </div>
                <span className="text-red-600 font-semibold text-lg">Tempo Co</span>
              </div>

              {/* Booking Details */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">Free VA Strategy Call</span>
                </div>
                <div className="flex items-center text-sm text-gray-600 mb-1">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  30 Mins
                </div>
                <div className="flex items-center text-sm text-gray-600 mb-1">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Thu, Sep 11, 2025
                </div>
                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Asia/Karachi (GMT+5)
                </div>
                <a href="#" className="text-red-600 hover:text-red-700 font-medium">
                  Book Your Free VA Strategy Call with Tempo Co.
                </a>
                <div className="mt-2">
                  <a href="#" className="text-red-600 hover:text-red-700 text-sm">
                    Show More
                  </a>
                </div>
              </div>

              {/* Calendar Widget */}
              <div className="mb-6 bg-white rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <button
                    onClick={() => navigateMonth('prev')}
                    className="p-2 hover:bg-gray-100 rounded-full"
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </h3>
                  <button
                    onClick={() => navigateMonth('next')}
                    className="p-2 hover:bg-gray-100 rounded-full"
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Days of week */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-1">
                  {getDaysInMonth(currentMonth).map((date, index) => (
                    <button
                      key={index}
                      onClick={() => date && handleDateSelect(date)}
                      disabled={!date}
                      className={`
                        h-10 w-10 rounded-full text-sm font-medium transition-colors
                        ${!date ? 'cursor-default' : 'cursor-pointer hover:bg-gray-100'}
                        ${isDateSelected(date) ? 'bg-red-600 text-white' : ''}
                        ${!isDateSelected(date) && isDateAvailable(date) ? 'bg-red-100 text-red-600' : ''}
                        ${!isDateSelected(date) && !isDateAvailable(date) && date ? 'text-gray-700' : ''}
                      `}
                    >
                      {date ? date.getDate() : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Zone Selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time zone
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
                  <option>GMT+05:00 Asia/Karachi (GMT+5)</option>
                </select>
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="bg-[#FFEBE9] rounded-3xl shadow-lg p-8 flex flex-col"> {/* Removed max-w-lg and margin for proper grid alignment */}
              {/* Header with "SEND US A MESSAGE" and Email Icon */}
              <div className="flex items-right justify-between mb-6">
                <div>
                  <h2 className="text-4xl font-bold tracking-wide">
                    <span className="text-black">SEND US A</span>
                    <br />
                    <span className="text-red-600">MESSAGE</span>
                  </h2>
                </div>
                {/* Email Icon */}
                <div className="relative ">
                  <svg
                    className="w-20 h-20 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {/* Red spark lines */}
                  <div className="absolute -top-2 -right-2 w-4 h-4">
                    <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                    <div className="w-0.5 h-0.5 bg-red-500 rounded-full absolute top-1 left-1"></div>
                    <div className="w-0.5 h-0.5 bg-red-500 rounded-full absolute top-2 left-0"></div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-4 h-4">
                    <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                    <div className="w-0.5 h-0.5 bg-red-500 rounded-full absolute top-1 left-1"></div>
                    <div className="w-0.5 h-0.5 bg-red-500 rounded-full absolute top-2 left-0"></div>
                  </div>
                </div>
              </div>

              <p className="text-lg text-black mb-6">
                Tell us a little about you to get <span className="uppercase font-semibold">STARTED</span>.
              </p>

              <form onSubmit={handleSubmit} className="flex-grow flex flex-col"> {/* space-y-4 for tighter spacing */}
                <div className="space-y-4 flex-grow">
                  {/* First Name & Last Name (single column on small screens) */}
                  <div className="grid grid-cols-1 gap-4"> {/* Removed md:grid-cols-2 as screenshot shows single column inputs */}
                    <div>
                      {/* Labels removed, placeholder used as per screenshot */}
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder-gray-500" // Increased padding, rounded-xl for more roundness
                        placeholder="First Name*" // Placeholder includes asterisk
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder-gray-500"
                        placeholder="Last Name*"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder-gray-500"
                      placeholder="Email*"
                    />
                  </div>

                  {/* Phone Input with Flag */}
                  <div>
                    <div className="flex items-center border border-gray-300 rounded-xl focus-within:ring-2 focus-within:ring-red-500 focus-within:border-transparent overflow-hidden">
                      <div className="flex items-center px-4 py-3 bg-white border-r border-gray-300"> {/* Adjusted padding and border */}
                        <span className="text-sm">🇵🇰</span>
                        <select className="ml-2 text-sm text-gray-700 bg-transparent border-none focus:outline-none pr-0"> {/* Removed default select padding */}
                          <option>+92</option>
                          {/* More options if needed */}
                        </select>
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="flex-1 px-4 py-3 bg-white focus:outline-none placeholder-gray-500" // Removed redundant border, increased padding
                        placeholder="Phone*"
                      />
                    </div>
                  </div>

                  {/* Business Name */}
                  <div>
                    <input
                      type="text"
                      id="businessName"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder-gray-500"
                      placeholder="Business Name"
                    />
                  </div>

                  {/* Website URL */}
                  <div>
                    <input
                      type="url"
                      id="websiteUrl"
                      name="websiteUrl"
                      value={formData.websiteUrl}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder-gray-500"
                      placeholder="Website URL"
                    />
                  </div>

                  {/* Textarea for Business Needs */}
                  <div className="flex-grow">
                    <textarea
                      id="businessNeeds"
                      name="businessNeeds"
                      value={formData.businessNeeds}
                      onChange={handleChange}
                      rows="4" // Adjusted rows for textarea height
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder-gray-500 resize-none h-full" // Added resize-none
                      placeholder="Share your business needs with us"
                    ></textarea>
                  </div>
                </div>

                {/* Connect Button */}
                <button
                  type="submit"
                  className="w-full bg-orange-300 hover:bg-orange-400 text-white font-bold py-4 rounded-full text-lg uppercase transition duration-300 ease-in-out mt-4"
                >
                  Connect with us now
                </button>

                {/* Privacy Policy | Terms of Service */}
                <div className="text-center text-sm mt-4">
                  <Link to="/privacy-policy" className="text-gray-600 hover:underline">Privacy Policy</Link>
                  <span className="mx-2 text-gray-400">|</span>
                  <Link to="/terms-and-conditions" className="text-gray-600 hover:underline">Terms of Service</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
