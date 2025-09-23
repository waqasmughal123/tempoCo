import Button from '../../components/Button'

const ImpactSection = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
            Make an Impact Today
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Ready to join us in creating positive change? Partner with Tempo Co. and know that every step forward for your business also makes a difference in the lives of others. Click below to learn more about our initiatives and how you can contribute.
          </p>
          <Button
            size="large"
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold"
          >
            Make a Change
          </Button>
        </div>
      </div>
    </section>
  )
}

export default ImpactSection
