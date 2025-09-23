const StatsSection = () => {
  return (
    <section className="py-20 bg-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-white mb-2">500+</div>
            <div className="text-red-100">VAs Trained</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">200+</div>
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
  )
}

export default StatsSection
