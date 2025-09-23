const FinalCTASection = () => {
  return (
    <section className="bg-[#fad3ad] pt-12 pb-20 bg-[#E75A4D] text-center">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <h2 data-aos ="fade-right" className="text-3xl md:text-4xl font-bold text-red-500 mb-6">
          Book your strategy session in with us today.
        </h2>
        <a data-aos ="fade-left"
          href="/strategy-call"
          target="_blank"
          rel="noreferrer noopener"
          className="inline-block bg-[#f8b87b] text-black px-8 py-4 rounded-full shadow-md hover:scale-105 transition border-2 border-white-900"
        >
          BOOK A DISCOVERY CALL
        </a>
      </div>
    </section>
  )
}

export default FinalCTASection
