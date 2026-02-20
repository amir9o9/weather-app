'use client'
import Image from 'next/image'

function SavedCities({ savedCities, setSavedCities }) {
  const removeCity = (cityName) => {
    setSavedCities((prev) => prev.filter((c) => c.name !== cityName))
  }

  return (
    <section className="w-full md:w-80 lg:w-96 mx-auto mt-6 md:mt-0">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-5 shadow-lg">
        <p className="text-lg font-semibold text-white mb-3">Saved Cities </p>
        <hr className="border-white/20 mb-4" />

        {savedCities?.length > 0 ? (
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            {savedCities.map((city, index) => (
              <div
                key={`${city.name}-${index}`}
                className="relative bg-white/5 rounded-lg p-3 border border-white/10 hover:border-white/30 transition-all"
              >
                <div className="flex items-center justify-between gap-3">
                  {/* weather icon  */}
                  <Image
                    src={city.weatherIcon}
                    width={48}
                    height={48}
                    alt={`${city.name} weather`}
                    className="flex-shrink-0"
                  />

                  {/* city info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-white truncate">{city.name}</p>
                    <p className="text-sm text-gray-300">{city.temp}</p>
                  </div>

                  {/* delete icon  */}
                  <button
                    onClick={() => removeCity(city.name)}
                    className="text-red-400 hover:text-red-300 transition-colors p-1 rounded-full hover:bg-red-500/10"
                    title="delete"
                    aria-label={`delete ${city.name}`}
                  >
                    <Image
                      src="/remove-icon.svg"
                      width={20}
                      height={20}
                      alt="delete"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-6 text-sm">
            no city saved          
          </p>
        )}
      </div>
    </section>
  )
}

export default SavedCities