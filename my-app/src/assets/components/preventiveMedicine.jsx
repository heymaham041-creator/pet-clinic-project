import React from 'react';
import Image from 'next/image';

const PreventiveMedicine = () => {
  return (
    <div>
      <section className='bg-[#F7F7F7] p-12'>
        <div className='m-10'>
          <h1 className='text-5xl font-medium text-[#262062] mb-8'><u>Preventive Medicine</u></h1>
          <div className='flex justify-between'>
            <div className='w-190'>
              <p className='text-lg text-[#4A4A4A]'>Preventive medicine is an essential part of your pet's healthcare. Our preventive medicine services are designed to prevent diseases and detect health issues early, ensuring your pet lives a long and healthy life.</p>
              <ul className="flex flex-col gap-4 p-10">
                <li className='list-decimal text-2xl'>Vaccinations</li>
                <li className='list-decimal text-2xl'>Parasite Control</li>
                <li className='list-decimal text-2xl'>Dental Care</li>
                <li className='list-decimal text-2xl'>Nutrition Counseling</li>
                <li className='list-decimal text-2xl'>Wellness Exams</li>
              </ul>
            </div>
            <div>
              <img src="/images/preventive-medicine.jpg" alt="Preventive Medicine image" className='rounded-lg shadow-lg' width={300} />
            </div>
          </div>
        </div>
        <div className='font-serif w-350 p-15 rounded-xl bg-[#e6f4f4] shadow-lg'>
            <p>Preventive medicine is an essential part of your pet's healthcare, focusing on preventing diseases and detecting health issues early to ensure your pet lives a long and healthy life. Our preventive medicine services are designed to provide comprehensive care for your pet, addressing their unique needs and risk factors. We offer a range of services, including vaccinations to protect against infectious diseases, parasite control to prevent infestations, dental care to maintain oral health, nutrition counseling to ensure optimal nutrition, and wellness exams to monitor overall health. Our experienced veterinarians and veterinary technicians work with you to develop a personalized preventive care plan, taking into account your pet's age, breed, lifestyle, and health status. By prioritizing preventive care, you can help prevent diseases, detect health issues early, and ensure your pet receives the best possible care. Our goal is to help your pet thrive, providing them with the best possible quality of life. Through education, guidance, and support, we empower you to make informed decisions about your pet's health, ensuring they receive the care they deserve. By working together, we can help your pet live a happy, healthy life.</p>
        </div>
        <div className='m-10'>
          <h2 className='text-5xl font-medium text-[#FF6B6B] mb-8'>Why Choose Our Preventive Medicine Services?</h2>
          <p className='text-lg text-[#4A4A4A]'>Our preventive medicine services are designed to provide comprehensive care for your pet, preventing diseases and detecting health issues early.</p>
          <div className='flex justify-between mt-10'>
            <div className='w-200 flex'>
              <ul className="flex flex-col gap-4 p-10 w-100">
                <li className='list-disc text-2xl'>Personalized Care</li>
                <li className='list-disc text-2xl'>Early Detection</li>
                <li className='list-disc text-2xl'>Supports a Longer and Healthier Life</li>
                <li className='list-disc text-2xl'>Disease Prevention</li>
                <li className='list-disc text-2xl'>Improved Quality of Life</li>
                <li className='list-disc text-2xl'>Cost-Effective</li>
              </ul>
              <ul className="flex flex-col gap-4 p-10 w-100">
                <li className='list-disc text-2xl'>Reduces the Risk of Chronic Diseases</li>
                <li className='list-disc text-2xl'>Disease Prevention</li>
                <li className='list-disc text-2xl'>Enhances Quality of Life</li>
                <li className='list-disc text-2xl'>Provides Peace of Mind for Pet Owners</li>
                <li className='list-disc text-2xl'>Helps Reduce Veterinary Costs in the Long Run</li>
              </ul>
            </div>
            <div>
              <img src="/images/preventive-medicine2.jpg" alt="Preventive Medicine image" className='rounded-lg shadow-lg' width={300} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PreventiveMedicine;