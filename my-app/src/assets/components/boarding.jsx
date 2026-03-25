import React from 'react';
import Image from 'next/image';

const PetBoarding = () => {
    return (
        <div>
            <section className='bg-[#2A9D8] py-20'>
                <div className='px-4'>
                    <h1 className='text-5xl font-medium mb-8 text-[#262062]'><u>Pet Boarding</u></h1>
                    <div className='flex gap-10'>
                        <div>
                            <p className='text-[#4A4A4A]'>Leave your pet with us and know they're in good hands! Our pet boarding services provide a safe, comfortable, and fun environment for your furry friends.</p>
                            <ul className="flex flex-col gap-4 p-10 ">
                                <li className='list-disc'>Comfortable accommodations</li>
                                <li className='list-disc'>Regular exercise and playtime</li>
                                <li className='list-disc'>Nutritious meals and snacks</li>
                                <li className='list-disc'>24/7 care and attention</li>
                            </ul>
                            <div className='w-200'>
                                <p>Our pet boarding services provide a safe, comfortable, and fun environment for your furry friends when you're away. We understand that leaving your pet behind can be stressful, which is why we go above and beyond to ensure they receive the best care possible. Our experienced and caring staff will give your pet the attention and love they deserve, providing regular exercise and playtime, nutritious meals and snacks, and comfortable accommodations. Our facilities are designed to provide a home away from home, with clean and comfortable living spaces, play areas, and outdoor spaces for exercise and relaxation.</p>
                            </div>
                        </div>
                        <div>
                            <img src="/images/boarding.jpg" alt="Boarding image" className='rounded-lg shadow-lg' width={900} />
                        </div>
                    </div>
                </div>
            </section>
            <section className='bg-[#F7F7F7] py-20'>
                <div className= 'm-10'>
                    <h2 className='text-4xl font-medium text-[#EF476F] mb-8'>Why Choose Our Pet Boarding?</h2>
                    <div className='flex gap-10 justify-around'>
                        <div>
                            <img src="/images/boarding2.jpg" alt="Boarding image" className='rounded-lg shadow-lg' width={300}/>
                        </div>
                        <div className='w-150'>
                            <p className='text-lg text-[#4A4A4A]'>Our pet boarding services are designed to provide your pet with a fun, safe, and comfortable experience. Our experienced staff will give your pet the attention and care they deserve, so you can relax and enjoy your time away.</p>
                            <ul className="flex flex-col gap-4 p-10">
                                <li className='list-disc'>Experienced and caring staff</li>
                                <li className='list-disc'>Clean and comfortable facilities</li>
                                <li className='list-disc'>Regular updates and photos</li>
                                <li className='list-disc'>Competitive pricing</li>
                            </ul>
                            <p>We also provide regular updates and photos so you can stay connected with your pet while you're away. Whether you're going on a weekend getaway or an extended trip, we have a boarding package to suit your needs. Our goal is to provide a stress-free experience for both you and your pet, so you can enjoy your time away knowing your furry friend is in good hands. We cater to pets of all ages, breeds, and sizes, and our experienced staff are trained to handle pets with special needs or requirements. By choosing our pet boarding services, you can rest assured that your pet will receive the care and attention they deserve, and you'll have peace of mind knowing they're in a safe and loving environment. We'll treat your pet like family, and make sure they have a paw-some time while you're away!</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PetBoarding;