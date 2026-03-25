import React from 'react';
import Image from 'next/image';

const EmergencyCare = () => {
    return (
        <div>
            <section className='bg-[#F7F7F7] p-12'>
                <div className='m-10'>
                    <h1 className='text-5xl font-medium text-[#262062] mb-8'><u>Emergency Care</u></h1>
                    <p>Emergencies can happen at any time, and we're here to help. Our emergency care services are designed to provide prompt and effective treatment for your pet's urgent needs, 24/7. Our experienced emergency team is equipped with state-of-the-art equipment and facilities to handle a wide range of emergencies, from trauma and surgical intervention to critical care and diagnostic imaging. We're committed to providing compassionate and comprehensive care, communicating with your veterinarian to ensure your pet receives the best possible treatment. Whether it's a sudden illness, injury, or accident, we're here to help - anytime, day or night.</p> <br />
                    <div className='flex justify-between'>
                        <div className='w-190'>
                            <p className='text-lg text-[#4A4A4A]'>Emergencies can happen at any time, and we're here to help. Our emergency care services are designed to provide prompt and effective treatment for your pet's urgent needs.</p>
                            <ul className="flex flex-col gap-4 p-10">
                                <li className='list-decimal text-2xl'>24/7 Emergency Services</li>
                                <li className='list-decimal text-2xl'>Trauma Care</li>
                                <li className='list-decimal text-2xl'>Surgical Intervention</li>
                                <li className='list-decimal text-2xl'>Critical Care</li>
                                <li className='list-decimal text-2xl'>Diagnostic Imaging</li>
                            </ul>
                        </div>
                        <div>
                            <img src="/images/emergency-care.jpg" alt="Emergency Care image" className='rounded-lg shadow-lg' width={300} />
                        </div>
                    </div>
                </div>
                <div className='m-10'>
                    <h2 className='text-5xl font-medium text-[#FF6B6B] mb-8'>Why Choose Our Emergency Care Services?</h2>
                    <p className='text-lg text-[#4A4A4A]'>Our emergency care services are designed to provide prompt and effective treatment for your pet's urgent needs, 24/7.</p>
                    <div className='flex justify-between mt-10'>
                        <div>
                            <img src="/images/emergency-care2.jpg" alt="Emergency Care image" className='rounded-lg shadow-lg' width={300} />
                        </div>
                        <div className='w-190'>
                            <ul className="flex flex-col gap-4 p-10">
                                <li className='list-decimal text-2xl'>Experienced Emergency Team</li>
                                <li className='list-decimal text-2xl'>State-of-the-Art Equipment</li>
                                <li className='list-decimal text-2xl'>Prompt Response</li>
                                <li className='list-decimal text-2xl'>Comprehensive Care</li>
                                <li className='list-decimal text-2xl'>Communication with Your Veterinarian</li>
                            </ul>
                        </div>
                    </div><br />
                    <p>Emergencies can happen at any time, and we're here to help. Our emergency care services are designed to provide prompt and effective treatment for your pet's urgent needs, 24/7. Our experienced emergency team is equipped with state-of-the-art equipment and facilities to handle a wide range of emergencies, from trauma and surgical intervention to critical care and diagnostic imaging. We're committed to providing compassionate and comprehensive care, communicating with your veterinarian to ensure your pet receives the best possible treatment. Whether it's a sudden illness, injury, or accident, we're here to help - anytime, day or night. Our emergency care services include immediate stabilization, diagnostic testing, surgical intervention, and hospitalization, all aimed at getting your pet back to their happy, healthy self as quickly as possible.</p>
                </div>
            </section>
        </div>
    );
};

export default EmergencyCare;