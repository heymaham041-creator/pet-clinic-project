"use client";
import React, { useState } from 'react';

import Grooming from './grooming';
import Vaccination from './vaccination';
import Surjery from './surjery';
import DentalCare from './dentalCare';
import PetBoarding from './boarding';
import Laboratory from './laboratory';
import PreventiveMedicine from './preventiveMedicine';
import EmergencyCare from './emergencyCare';

const Services = () => {
  const [active, setActive] = useState(null);

  const toggle = (service) => {
    setActive(active === service ? null : service);
  };

  return (
    <div className="p-10 m-5 bg-[#e6f4f4]">

      <div className="h-[60vh] bg-[url('/images/banner.webp')] bg-cover bg-center flex items-center justify-center rounded-3xl mb-10">
        <div className="bg-black/50 p-10 rounded-2xl text-center">
          <h1 className="text-white text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-gray-200 text-xl">Caring for your pets with love & professionalism</p>
        </div>
      </div>

      <div className='flex justify-around gap-10 flex-wrap'>
        
        <div className="w-100 flex flex-col items-center">
          <button onClick={() => toggle("grooming")}
            className="w-100 text-center text-3xl font-semibold bg-[#262062] text-white rounded-xl cursor-pointer p-14
            transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center">

            Pet Grooming
            <div className="mt-4">
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm">Learn More →</span>
              <p className="text-sm text-gray-200 mt-2">Click to explore full details</p>
            </div>
            <img src="/images/grooming.jpg" width={150} className="mt-4 mx-auto rounded-xl" />
          </button>
        </div>

        <div className="w-100 flex flex-col items-center">
          <button onClick={() => toggle("vaccination")}
            className="w-100 text-center text-3xl font-semibold bg-[#262062] text-white rounded-xl cursor-pointer p-14
            transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center">

            Vaccination
            <div className="mt-4">
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm">Learn More →</span>
              <p className="text-sm text-gray-200 mt-2">Click to explore full details</p>
            </div>
            <img src="/images/vaccine.jpg" width={150} className="mt-4 mx-auto rounded-xl" />
          </button>
        </div>

        <div className="w-100 flex flex-col items-center">
          <button onClick={() => toggle("surgery")}
            className="w-100 text-center text-3xl font-semibold bg-[#262062] text-white rounded-xl cursor-pointer p-14
            transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center">

            Surgery
            <div className="mt-4">
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm">Learn More →</span>
              <p className="text-sm text-gray-200 mt-2">Click to explore full details</p>
            </div>
            <img src="/images/surgery.jpg" width={150} className="mt-4 mx-auto rounded-xl" />
          </button>
        </div>

      </div>

      {(active === "grooming" || active === "vaccination" || active === "surgery") && (
        <div className="mt-10 w-full">
          {active === "grooming" && <Grooming />}
          {active === "vaccination" && <Vaccination />}
          {active === "surgery" && <Surjery />}
        </div>
      )}

      <div className='flex justify-around gap-10 flex-wrap mt-10'>

        <div className="w-100 flex flex-col items-center">
          <button onClick={() => toggle("dental")}
            className="w-100 text-center text-3xl font-semibold bg-[#262062] text-white rounded-xl cursor-pointer p-14
            transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center">

            Dental Care
            <div className="mt-4">
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm">Learn More →</span>
              <p className="text-sm text-gray-200 mt-2">Click to explore full details</p>
            </div>
            <img src="/images/dentalCare3.jpg" width={150} className="mt-4 mx-auto rounded-xl" />
          </button>
        </div>

        <div className="w-100 flex flex-col items-center">
          <button onClick={() => toggle("boarding")}
            className="w-100 text-center text-3xl font-semibold bg-[#262062] text-white rounded-xl cursor-pointer p-14
            transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center">

            Pet Boarding
            <div className="mt-4">
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm">Learn More →</span>
              <p className="text-sm text-gray-200 mt-2">Click to explore full details</p>
            </div>
            <img src="/images/emergency-care.jpg" width={140} className="mt-4 mx-auto rounded-xl" />
          </button>
        </div>

        <div className="w-100 flex flex-col items-center">
          <button onClick={() => toggle("lab")}
            className="w-100 text-center text-3xl font-semibold bg-[#262062] text-white rounded-xl cursor-pointer p-14
            transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center">

            Laboratory
            <div className="mt-4">
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm">Learn More →</span>
              <p className="text-sm text-gray-200 mt-2">Click to explore full details</p>
            </div>
            <img src="/images/lab3.jpg" width={150} className="mt-4 mx-auto rounded-xl" />
          </button>
        </div>

      </div>

      {(active === "dental" || active === "boarding" || active === "lab") && (
        <div className="mt-10 w-full">
          {active === "dental" && <DentalCare />}
          {active === "boarding" && <PetBoarding />}
          {active === "lab" && <Laboratory />}
        </div>
      )}

      <div className='flex justify-around gap-10 flex-wrap mt-10'>

        <div className="w-100 flex flex-col items-center">
          <button onClick={() => toggle("preventive")}
            className="w-100 text-center text-3xl font-semibold bg-[#262062] text-white rounded-xl cursor-pointer p-14
            transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center">

            Preventive Medicine
            <div className="mt-4">
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm">Learn More →</span>
              <p className="text-sm text-gray-200 mt-2">Click to explore full details</p>
            </div>
            <img src="/images/medication.jpg" width={150} className="mt-4 mx-auto rounded-xl" />
          </button>
        </div>

        <div className="w-100 flex flex-col items-center">
          <button onClick={() => toggle("emergency")}
            className="w-100 text-center text-3xl font-semibold bg-[#262062] text-white rounded-xl cursor-pointer p-14
            transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center">

            Emergency Care
            <div className="mt-4">
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm">Learn More →</span>
              <p className="text-sm text-gray-200 mt-2">Click to explore full details</p>
            </div>
            <img src="/images/emergency-kit.jpg" width={150} className="mt-4 mx-auto rounded-xl" />
          </button>
        </div>

      </div>

      {(active === "preventive" || active === "emergency") && (
        <div className="mt-10 w-full">
          {active === "preventive" && <PreventiveMedicine />}
          {active === "emergency" && <EmergencyCare />}
        </div>
      )}

    </div>
  );
};

export default Services;