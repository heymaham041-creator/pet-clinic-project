import React from 'react';
import Image from 'next/image';

const Vaccination = () => {
    return (
        <div>
            <section className='bg-[#F7F7F7] p-12'>
                <div className='m-10'>
                    <h1 className='text-5xl font-medium text-[#262062] mb-8'><u>Pet Vaccination</u></h1>
                    <div className='flex justify-between'>
                        <div className='w-190'>
                            <p className='text-lg text-[#4A4A4A]'>Protect your pet from deadly diseases with our comprehensive vaccination services. Our experienced vets ensure your pet receives the right vaccines at the right time, keeping them healthy and happy.</p>
                            <ul className="flex flex-col gap-4 p-10">
                                <li className='list-decimal text-2xl'>Protects against contagious diseases</li>
                                <li className='list-decimal text-2xl'>Prevents life-threatening illnesses</li>
                                <li className='list-decimal text-2xl'>Reduces risk of disease transmission to humans</li>
                                <li className='list-decimal text-2xl'>Supports community pet health</li>
                            </ul>
                        </div>
                        <div>
                            <img src="/images/vac.jpg" alt="Vaccination image" className='rounded-lg shadow-lg ' width={300} />
                        </div>
                    </div>
                </div>
                <div>
                    <p className='text-left w-300 text-2xl'>Pet vaccination is a crucial aspect of responsible pet ownership, playing a vital role in protecting your furry friend from a range of serious and potentially life-threatening diseases. Vaccinations work by introducing a small, harmless amount of a virus or bacteria to your pet's body, triggering an immune response that helps to build defenses against future infections. By vaccinating your pet, you can help prevent the spread of diseases such as rabies, distemper, and parvovirus, which can be fatal if left untreated. Regular vaccinations also help to protect your pet from diseases that can cause significant discomfort and distress, such as kennel cough and leptospirosis.</p><br />
                    <p className='text-left w-300 text-2xl'>Moreover, vaccinations can help prevent the transmission of diseases from pets to humans, making them an essential part of public health efforts. It's essential to work with your veterinarian to develop a vaccination plan tailored to your pet's specific needs, taking into account factors such as their age, health, and lifestyle. By prioritizing your pet's vaccination needs, you can help ensure they lead a long, healthy, and happy life, free from the risks associated with preventable diseases. Additionally, vaccinations can also help reduce the risk of disease outbreaks in your community, making them a vital part of responsible pet ownership and community health initiatives. Consult with your veterinarian today to determine the best vaccination plan for your pet.</p>
                </div>
            </section>
            <div className='text-[#262062] text-center w-350 m-5 text-2xl'>
                <p>In Pakistan, pets are typically vaccinated against diseases such as rabies, distemper, hepatitis, and parvovirus. Kittens and puppies should receive their first vaccinations at around 6-8 weeks of age, with booster shots given every 2-4 weeks until they are around 16 weeks old. Adult pets should receive regular booster shots to maintain immunity.</p>
            </div>
            <div className='m-10 flex justify-between'>
                <div>
                    <img src="/images/vac2.jpg" alt="picture that showlove for cats" />
                </div>
                <div>
                    <h2 className='text-5xl w-210 font-medium text-[#FF6B6B]'>Some common vaccines for pets include:</h2>
                    <ul className="flex flex-col gap-4 p-10">
                        <li className='list-decimal'><b>Rabies vaccine: </b>protects against the deadly rabies virus, which can be transmitted to humans</li>
                        <li className='list-decimal'><b>Distemper vaccine: </b>protects against a highly contagious and potentially fatal disease that affects dogs</li>
                        <li className='list-decimal'><b>Hepatitis vaccine: </b>protects against a viral disease that affects the liver</li>
                        <li className='list-decimal'><b>Parvovirus vaccine: </b>protects against a highly contagious and potentially fatal disease that affects dogs</li>
                        <li className='list-decimal'><b>Leptospirosis vaccine: </b>protects against a bacterial disease that can be transmitted to humans</li>
                    </ul>
                    <p className='w-150 text-2xl text-[#4FA3D1] '>It's essential to consult with a veterinarian to determine the best vaccination plan for your pet, as they can provide personalized advice and ensure your pet receives the necessary vaccinations to stay healthy and protected.</p>
                </div>
            </div>
        </div>
    );
};

export default Vaccination;