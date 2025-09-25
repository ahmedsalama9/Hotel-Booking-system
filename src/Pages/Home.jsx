import React from 'react'
import CTA from '../Components/CTA'
import Hero from '../Components/Hero'
import SearchEngine from '../Components/SearchEngine'
import TrendingPlaces from '../Components/TrendingDestination'
import UniqueProperties from '../Components/UniqueProperties'
import Welcome from '../Components/Welcome'
import WhyChooseUs from '../Components/WhyChooseUs'

function Home() {
    return (
        <div>
            <Hero />
            <SearchEngine />
            <Welcome />
            <WhyChooseUs /> 
            <UniqueProperties />
            <TrendingPlaces /> 
            <CTA />

        </div>
    )
}

export default Home
