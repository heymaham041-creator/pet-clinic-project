import React from 'react';
import Image from 'next/image';

const Surgery = () => {
    return (
        <div>
            <section className='bg-[#E8F0F2] p-12'>
                <div className='m-10'>
                    <h1 className='text-5xl font-medium text-[#262062] mb-8'><u>Pet Surgery</u></h1>
                    <div className='flex justify-between'>
                        <div className='w-190'>
                            <p className='text-lg text-[#4A4A4A]'>Our veterinary surgery services provide your pet with the highest level of care, utilizing advanced technology and techniques to ensure a safe and successful procedure. Our experienced surgeons and medical team are dedicated to providing compassionate and personalized care, making sure your pet receives the best possible outcome.</p>
                            <ul className="flex flex-col gap-4 p-10">
                                <li className='list-decimal text-2xl'>Spay/Neuter procedures</li>
                                <li className='list-decimal text-2xl'>Tumor removals</li>
                                <li className='list-decimal text-2xl'>Orthopedic surgeries</li>
                                <li className='list-decimal text-2xl'>Dental surgeries</li>
                            </ul>
                        </div>
                        <div>
                            <img src="/images/sur.jpg" alt="Surgery image" className='rounded-lg shadow-lg' width={300} />
                        </div>
                    </div>
                </div>
                <div className='m-10'>
                    <h2 className='text-5xl font-medium text-[#FF6B6B] mb-8'>Why Choose Our Surgery Services?</h2>
                    <p className='text-lg text-[#4A4A4A]'>Our surgical team is led by experienced veterinarians who are committed to providing the highest level of care. We use advanced technology and techniques to ensure a safe and successful procedure, and our state-of-the-art facilities are designed to provide a comfortable and stress-free environment for your pet.</p>
                    <div className='flex justify-between mt-10'>
                        <div>
                            <img src="/images/sur1.jpg" alt="Surgery image" className='rounded-lg shadow-lg' width={500} />
                        </div>
                        <div className='w-190'>
                            <ul className="flex flex-col gap-4 p-10">
                                <li className='list-decimal text-2xl'>Experienced surgeons</li>
                                <li className='list-decimal text-2xl'>Advanced technology</li>
                                <li className='list-decimal text-2xl'>State-of-the-art facilities</li>
                                <li className='list-decimal text-2xl'>Compassionate care</li>
                            </ul>
                        </div>
                    </div><br />
                    <p><b><i>Pet surgery</i></b> is a vital aspect of veterinary care, providing pets with the medical attention they need to recover from injuries, illnesses, and diseases. Our veterinary surgery services offer a range of procedures, from routine spay/neuter surgeries to complex orthopedic and dental surgeries, all performed by experienced and skilled veterinarians using advanced technology and techniques. Our state-of-the-art facilities are designed to provide a safe and comfortable environment for your pet, with advanced monitoring equipment and sterile surgical suites to minimize the risk of complications. Before surgery, our veterinarians will conduct a thorough examination and consultation to discuss the procedure, risks, and benefits, as well as answer any questions you may have, ensuring you are fully informed and confident in the care your pet is receiving. During surgery, our skilled veterinarians and surgical team will work together to ensure your pet receives the best possible care, using the latest techniques and technology to minimize pain and discomfort. After surgery, our compassionate and experienced veterinary team will provide post-operative care and guidance, helping your pet recover quickly and comfortably, and ensuring a smooth transition back to their normal routine. Whether your pet needs a routine procedure or a more complex surgery, our veterinary surgery services are designed to provide the highest level of care and compassion, giving you peace of mind and ensuring your pet receives the best possible outcome.</p>
                </div>
            </section>
        </div>
    );
};

export default Surgery;