import Button from '../../components/Button'

const CommunitySection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-8">
            The Tempo Co Community
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            At Tempo Co, our community spans across the globe, bringing together talented professionals from diverse backgrounds to deliver exceptional virtual assistance services.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Join Our Global Team
          </h3>
          <p className="text-lg text-gray-700 mb-8">
            We're always looking for talented individuals who share our passion for excellence and commitment to client success.
          </p>
          <Button
            size="large"
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold"
          >
            View Open Positions
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CommunitySection
