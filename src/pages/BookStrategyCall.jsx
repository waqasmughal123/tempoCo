import { useState } from 'react'
import Button from '../components/Button'

const BookStrategyCall = () => {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedTime, setSelectedTime] = useState('')

  const availableTimes = [
    '08:00 AM', '08:05 AM', '08:10 AM', '08:15 AM', '08:20 AM', '08:25 AM', '08:30 AM', '08:35 AM',
    '08:40 AM', '08:45 AM', '08:50 AM', '08:55 AM', '09:00 AM', '09:05 AM', '09:10 AM', '09:15 AM',
    '09:20 AM', '09:25 AM', '09:30 AM', '09:35 AM', '09:40 AM', '09:45 AM', '09:50 AM', '09:55 AM',
    '10:00 AM', '10:05 AM', '10:10 AM', '10:15 AM', '10:20 AM', '10:25 AM', '10:30 AM', '10:35 AM',
    '10:40 AM', '10:45 AM', '10:50 AM', '10:55 AM', '11:00 AM', '11:05 AM', '11:10 AM', '11:15 AM',
    '11:20 AM', '11:25 AM', '11:30 AM', '11:35 AM', '11:40 AM', '11:45 AM', '11:50 AM', '11:55 AM',
    '12:00 PM', '12:05 PM', '12:10 PM', '12:15 PM', '12:20 PM', '12:25 PM', '12:30 PM', '12:35 PM',
    '12:40 PM', '12:45 PM', '12:50 PM', '12:55 PM', '01:00 PM', '01:05 PM', '01:10 PM', '01:15 PM',
    '01:20 PM', '01:25 PM', '01:30 PM', '01:35 PM', '01:40 PM', '01:45 PM', '01:50 PM', '01:55 PM',
    '02:00 PM', '02:05 PM', '02:10 PM', '02:15 PM', '02:20 PM', '02:25 PM', '02:30 PM', '02:35 PM',
    '02:40 PM', '02:45 PM', '02:50 PM', '02:55 PM', '03:00 PM', '03:05 PM', '03:10 PM', '03:15 PM',
    '03:20 PM', '03:25 PM', '03:30 PM', '03:35 PM', '03:40 PM', '03:45 PM', '03:50 PM', '03:55 PM',
    '04:00 PM', '04:05 PM', '04:10 PM', '04:15 PM', '04:20 PM', '04:25 PM', '04:30 PM', '04:35 PM',
    '04:40 PM', '04:45 PM', '04:50 PM', '04:55 PM', '05:00 PM', '05:05 PM', '05:10 PM', '05:15 PM',
    '05:20 PM', '05:25 PM', '05:30 PM', '05:35 PM', '05:40 PM', '05:45 PM', '05:50 PM', '05:55 PM'
  ]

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
    if (!date) return false
    const day = date.getDate()
    return day === 10 || day === 11 || day === 15 || day === 16
  }

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    setSelectedTime('')
  }

  const handleTimeSelect = (time) => {
    setSelectedTime(time)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div class="max-w-[1500px]  mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden min-h-[800px]">
          <div className="grid grid-cols-[30%_70%] h-full">
            {/* Left Side - Call Details */}
            <div className="bg-white p-8 flex flex-col justify-between">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-red-600 rounded flex items-center justify-center text-white font-bold mr-4">
                  T
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Tempo Co</h1>
                  <p className="text-gray-600 text-sm">Time on your Terms</p>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Free VA Strategy Call</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 mr-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    30 Mins
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 mr-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Thu, Sep 11, 2025
                  </div>
                </div>

                <div className="mb-8">
                  <a href="#" className="text-red-600 hover:text-red-700 font-medium text-lg">
                    Book Your Free VA Strategy Call with Tempo Co.
                  </a>
                </div>

                <div className="space-y-6">
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Ready to reclaim your time and scale your business? Book a free VA strategy call 
                    with us to discuss how our virtual assistants can support your business and help 
                    you focus on what really matters.
                  </p>
                  
                  <div className="bg-red-50 border-l-4 border-red-400 p-4">
                    <p className="text-red-700 text-sm">
                      <span className="font-semibold">Note:</span> If you're a VA looking for work, 
                      please do not book a discovery call here.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Calendar and Time Selection */}
            <div className="bg-gray-50 p-8 flex flex-col h-full">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Select Date & Time</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 min-h-0">
                {/* Calendar */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <button 
                        onClick={() => navigateMonth('prev')}
                        className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                      >
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </h4>
                      <button 
                        onClick={() => navigateMonth('next')}
                        className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                      >
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>

                    {/* Days of week */}
                    <div className="grid grid-cols-7 gap-1 mb-4">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                        <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                          {day}
                        </div>
                      ))}
                    </div>

                    {/* Calendar grid */}
                    <div className="grid grid-cols-7 gap-1 mb-1">
                      {getDaysInMonth(currentMonth).map((date, index) => (
                        <button
                          key={index}
                          onClick={() => date && handleDateSelect(date)}
                          disabled={!date}
                          className={`
                            h-12 w-12 rounded-full text-sm font-medium transition-colors
                            ${!date ? 'cursor-default' : 'cursor-pointer hover:bg-gray-200 hover:text-black text-black '}
                            ${isDateSelected(date) ? 'bg-red-600 text-white out' : ''}
                            ${!isDateSelected(date) && isDateAvailable(date) ? 'bg-red-100 text-red-600' : ''}
                            ${!isDateSelected(date) && !isDateAvailable(date) && date ? 'text-gray-900' : ''}
                          `}
                        >
                          {date ? date.getDate() : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Zone Selector */}
                  <div className="mt-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Time zone
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
                      <option>GMT+05:00 Asia/Karachi (GMT+5)</option>
                      <option>GMT+10:00 Australia/Sydney (GMT+10)</option>
                      <option>GMT+08:00 Asia/Manila (GMT+8)</option>
                    </select>
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <div className="max-h-[600px] overflow-y-auto pr-2">
                    <div className="space-y-2">
                      {availableTimes.map((time, index) => (
                        <button
                          key={index}
                          onClick={() => handleTimeSelect(time)}
                          className={`w-full p-3 text-md font-medium rounded-lg border transition-colors text-left ${
                            selectedTime === time
                              ? 'bg-red-600 text-white border-red-600'
                              : 'bg-white text-red-700 border-red-700 hover:bg-gray-50'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookStrategyCall
