import Button from '../../../components/Button'

const JoinUsSection = () => {
  return (
    <section className="py-20 bg-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Join Us
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Ready to partner with VAs who are trained to excel? When you work with TempoCo, 
          you're not just hiring a VA – you're gaining a highly-trained professional who's 
          ready to make an immediate impact on your business.
        </p>
        <Button 
          size="large" 
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold rounded-lg"
        >
          Hire A VA
        </Button>
      </div>
    </section>
  )
}

export default JoinUsSection
