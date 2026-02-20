'use client'

import React, { useState, useRef } from 'react'
import Image from 'next/image'
import { Poppins } from 'next/font/google'

// poppins font
const poppinsFont = Poppins({
  subsets: ['latin'],
  weight: '400',
})

function Card({ onSave }) {

  const inputRef = useRef(null)
  const apiKey = 'c7778d3da8992adbc6bafb33fe2df317'
  const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q='

  const [cityName, setCityName] = useState('city name')
  const [temp, setTemp] = useState('0')
  const [humidity, setHumidity] = useState('00')
  const [wind, setWind] = useState('00')
  const [weatherIcon, setWeatherIcon] = useState('/')
  const [errorStatus, setErrorStatus] = useState('nothing')

  const time = new Date()

  async function checkWeather(city) {
    if (!city.trim()) return

    try {
      const response = await fetch(apiUrl + city +`&appid=${apiKey}`)

      if (response.status === 404) {
        setErrorStatus('error')
        return
      }

      if (!response.ok) throw new Error('Error ...')

      const data = await response.json()

      setCityName(data.name)
      setTemp(Math.round(data.main.temp) + ' °C')
      setHumidity(data.main.humidity + ' %')
      setWind(data.wind.speed + ' km/h')

      const isNight = time.getHours() >= 19 || time.getHours() < 6
      const weather = data.weather[0].main

      if (weather === 'Clouds') setWeatherIcon(isNight ? '/clouds-n.png' : '/clouds.png')
      else if (weather === 'Clear') setWeatherIcon(isNight ? '/clear-n.png' : '/clear.png')
      else if (weather === 'Rain') setWeatherIcon(isNight ? '/rain-n.png' : '/rain.png')
      else if (weather === 'Drizzle') setWeatherIcon(isNight ? '/drizzle-n.png' : '/drizzle.png')
      else if (weather === 'Mist') setWeatherIcon(isNight ? '/mist-n.png' : '/mist.png')
      else if (weather === 'Snow') setWeatherIcon(isNight ? '/snow-n.png' : '/snow.png')
      else setWeatherIcon('/default.png') // for another weathers

      setErrorStatus('ok')
    } catch (err) {
      setErrorStatus('error')
    }
  }

  const handleSave = () => {
    if (errorStatus !== 'ok') return

    const cityData = {
      name: cityName,
      temp,
      humidity,
      wind,
      weatherIcon,
    }

    onSave(cityData)
  }

  return (
    <section className={`${poppinsFont.className} card`}>
      {/* search box */}
      <div className="flex items-center justify-center">
        <input
          type="text"
          ref={inputRef}
          placeholder="Enter city name"
          spellCheck="false"
          className="bg-white outline-none p-3 pl-5 rounded-full text-black"
          onKeyDown={(e) => {
            if (e.key === 'Enter') checkWeather(inputRef.current.value)
          }}
        />
        <button
          onClick={() => checkWeather(inputRef.current.value)}
          className="flex justify-center items-center bg-white rounded-full m-[8px] w-[45px] h-[45px]"
        >
          <Image src="/search.png" width={20} height={20} alt="Search" />
        </button>
      </div>

      {/* error message */}
      <div className={`w-90 text-left ml-[25px] ${errorStatus === 'error' ? 'block' : 'hidden'}`}>
        <p className="text-white">⚠️ Invalid city name</p>
      </div>

      {/* weather info */}
      <div className={`m-auto flex-col justify-center text-[#fff] w-75 ${errorStatus === 'ok' ? 'block' : 'hidden'}`}>
        <Image src={weatherIcon} width={120} height={120} alt="Weather" className="m-auto mt-[30px]" />

        <h1 className="temp text-center text-[80px] mb-0.5">{temp}</h1>
        <h2 className="text-center text-[45px] mb-5">{cityName}</h2>

        <div className="flex text-[0.7rem] items-end justify-between">
          <div className="flex items-center">
            <Image src="/humidity.png" width={35} height={35} alt="Humidity" />
            <div className="ml-[10px]">
              <p>{humidity}</p>
              <p>Humidity</p>
            </div>
          </div>

          <div className="flex items-center">
            <Image src="/wind.png" width={35} height={35} alt="Wind" />
            <div className="ml-[10px]">
              <p>{wind}</p>
              <p>Wind Speed</p>
            </div>
          </div>
        </div>

        {/* دکمه ذخیره */}
        <div className='min-w-full flex justify-center'>
          <button
            onClick={handleSave}
            disabled={errorStatus !== 'ok'}
            className={`mt-2  p-2 rounded-lg font-medium transition flex
              ${errorStatus === 'ok' 
                ? ' hover:bg-blue-200/15 text-white' 
                : 'bg-gray-500 cursor-not-allowed text-gray-300'}`}
        >
          Save
          <Image src="/location-pin.svg" width={20} height={20} alt="save city" />
        </button>
        </div>
        
      </div>
    </section>
  )
}

export default Card