import React from 'react'
import Image from 'next/image'

const Grooming = () => {
    return (
        <div>
            <section>
                <div className='bg-[#4FA3D1] flex p-10'>
                    <div className='p-15 flex flex-col gap-8'>
                        <h1 className='text-5xl w-210 font-medium text-[#262062]'><u>Pet Grooming</u></h1>
                        <p className='text-white text-left w-150 text-2xl'>Our pet grooming services are designed to keep your pets clean, healthy, and looking their best. Regular grooming is not just about appearance—it also plays an important role in maintaining your pet’s overall health and hygiene. At our clinic, we provide gentle and professional grooming services in a safe and comfortable environment where your pets feel relaxed and cared for.</p>
                    </div>
                    <img src="/images/cat.jpg" alt="Cat picture" width={320} />
                </div>
                <div className="h-screen bg-[url('/images/banner.webp')] bg-cover bg-center opacity-60"></div>
                <div className='flex justify-around'>
                    <div className='m-8'>
                        <h2 className='text-5xl w-210 font-medium text-[#FF6B6B]'>What We Offer</h2><br />
                        <p className='text-center w-150 text-2xl text-[#4FA3D1]'>We provide a complete range of grooming services tailored to your pet’s needs:</p>
                        <ul className="flex flex-col gap-4 p-10">
                            <li className='list-decimal'>Bathing with high-quality, pet-safe shampoos</li>
                            <li className='list-decimal'>Hair trimming and styling</li>
                            <li className='list-decimal'>Nail clipping and paw care</li>
                            <li className='list-decimal'>Ear cleaning and hygiene</li>
                            <li className='list-decimal'>Brushing and de-shedding</li>
                            <li className='list-decimal'>Flea and tick treatment</li>
                        </ul>
                        <p className='text-center w-150 text-2xl text-[#4FA3D1]'>Each service is performed with care to ensure your pet stays comfortable throughout the process.</p>
                    </div>
                    <div>
                        <img src="/images/cat-g.jpg" alt="Golder kitten grooming image" className='rounded-4xl mr-30 mt-10' width={300} />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Grooming;