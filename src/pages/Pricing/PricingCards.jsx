import { EnterprisePlan, ProPlan, StarterPlan } from '@/assets/images'
import React from 'react'

const PricingCards = () => {

    const Plans = [
        {
            title:"STARTER",
            subTitle:"Brand Starter",
            price:"1500",
            action:"buy",
            image:StarterPlan,
            features:[
                "Web Design (upto 5 pages)",
                "Basic Branding & Logo",
                "1 Graphic Design pack",
                "1 Short Animation (5–10 sec)",
            ]
        },
        {
            title:"PRO",
            subTitle:"Website Package (Most Popular)",
            price:"3500+",
            action:"buy",
            image:ProPlan,
            features:[
                "Web Design (upto 5 pages)",
                "Mobile App UI/UX (up to 10 screens)",
                "Advanced Branding",
                "2 Graphic Design Packs",
                " 1 Motion 3D Visual",
            ]
        },
        {
            title:"ENTERPRISE",
            subTitle:"Brand + Website",
            price:"6500+",
            action:"contact",
            image:EnterprisePlan,
            features:[
                "Custom Web & Mobile Design",
                "Full Branding System",
                "Unlimited Graphics",
                "Full Animation Suite",
                "Complex Motion 3D Projects",
                "Brand Strategy Workshop",
            ]
        },
    ]

  return (
    <div className='container mx-auto h-auto flex justify-center items-start gap-12'>
        
    </div>
  )
}

export default PricingCards
