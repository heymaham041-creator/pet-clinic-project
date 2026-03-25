import React from 'react';
import Image from 'next/image';

const DentalCare = () => {
    return (
        <div>
            <section className='p-12'>
                <div className='m-10'>
                    <h1 className='text-5xl font-medium text-[#262062] mb-8'><u>Pet Dental Care</u></h1>
                    <div className='flex justify-between'>
                        <div>
                            <img src="/images/dental.jpg" alt="Dental image" className='rounded-lg shadow-lg' width={300} />
                        </div>
                        <div className='w-190'>
                            <p className='text-lg text-[#4A4A4A]'>Dental care is an essential part of your pet's overall health and wellbeing. Our veterinary dental services provide your pet with the highest level of care, using advanced technology and techniques to diagnose and treat dental problems.</p>
                            <ul className="flex flex-col gap-4 p-10">
                                <li className='list-decimal text-2xl'>Dental examinations and cleanings</li>
                                <li className='list-decimal text-2xl'>Tooth extractions</li>
                                <li className='list-decimal text-2xl'>Dental surgeries</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className='m-10'>
                    <h2 className='text-5xl font-medium text-[#FF6B6B] mb-8'>Why Dental Care is Important</h2>
                    <p className='text-lg text-[#4A4A4A]'>Dental problems are common in pets, and if left untreated, can lead to serious health issues such as heart disease, kidney disease, and even death. Regular dental care can help prevent these problems and ensure your pet has a healthy and happy life.</p>
                    <div className='flex justify-between mt-10'>
                        <div>
                            <img src="/images/dental1.jpg" alt="Dental image" className='rounded-lg shadow-lg' width={300} />
                        </div>
                        <div className='w-190'>
                            <ul className="flex flex-col gap-4 p-10">
                                <li className='list-decimal text-2xl'>Prevents dental problems</li>
                                <li className='list-decimal text-2xl'>Reduces risk of related health issues</li>
                                <li className='list-decimal text-2xl'>Improves overall health and wellbeing</li>
                                <li className='list-decimal text-2xl'>Increases lifespan</li>
                            </ul>
                            <p>Dental care is a crucial aspect of your pet's overall health and wellbeing. Just like humans, pets can suffer from dental problems such as tartar buildup, gum disease, and tooth decay, which can lead to pain, discomfort, and even serious health issues if left untreated. Regular dental care, including brushing, dental exams, and cleanings, can help prevent these problems and ensure your pet has a healthy and happy life. A healthy mouth is essential for your pet's overall health, as bacteria from dental problems can spread to other parts of the body, leading to conditions such as heart disease and kidney disease. By prioritizing your pet's dental care, you can help prevent these risks and ensure they live a long, healthy, and happy life.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DentalCare;