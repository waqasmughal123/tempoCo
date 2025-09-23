const ClientLogos = () => {
  return (
    <section className="bg-[#fad3ad] py-6">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-8">
          {/* Heading */}
          <div className="flex-shrink-0">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 whitespace-nowrap">OUR CLIENTS:</h2>
          </div>

          {/* Logo Carousel */}
          <div className="relative w-full overflow-hidden">
            <div className="flex animate-carousel-move">
              {/* First set of 6 logos */}
              <div className="flex-shrink-0 flex justify-around items-center w-full">
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114faccdd1dfcc84e0e9.png" alt="Client 1" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114f6debad2e0032390a.png" alt="Client 2" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114f6debad2e0032390a.png" alt="Client 3" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114f5d20c89fc172d533.png" alt="Client 4" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114f6debad236432390d.png" alt="Client 5" className="h-10 md:h-12 w-auto filter grayscale opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f1150070992c58e510844.png" alt="Client 6" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
              </div>

              {/* Second, identical set of 6 logos for seamless loop */}
              <div className="flex-shrink-0 flex justify-around items-center w-full">
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114faccdd1dfcc84e0e9.png" alt="Client 1" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114f6debad2e0032390a.png" alt="Client 2" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114f6debad2e0032390a.png" alt="Client 3" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114f5d20c89fc172d533.png" alt="Client 4" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f114f6debad236432390d.png" alt="Client 5" className="h-10 md:h-12 w-auto filter grayscale opacity-60 transition-opacity hover:opacity-100 mx-4" />
                <img src="https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/678f1150070992c58e510844.png" alt="Client 6" className="h-10 md:h-12 w-auto filter brightness-0 opacity-60 transition-opacity hover:opacity-100 mx-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ClientLogos
