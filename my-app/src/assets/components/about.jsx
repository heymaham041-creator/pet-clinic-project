import React from 'react'
import Image from 'next/image'


const About = () => {
    return (
        <div className='bg-[#FFFFFF]'>
            <footer className='bg-[#e6f4f4] p-5'>
                <h1 className='text-5xl w-210 font-medium text-[#262062] text-left m-8'><u> Why This Clinic Was Started: </u></h1>
                <center>
                    <p className='text-[#4FA3D1] text-center w-250 text-2xl'><i><strong className='text-[#FF6B6B]'> City Vets pet clinic and Mart </strong></i> was established with the vision of creating a reliable and accessible healthcare center for pets. Many pet owners face difficulties in finding trustworthy veterinary services, which can lead to delayed treatments and health issues for their animals. Keeping this in mind, we started this clinic to provide a place where pets can receive proper medical attention without stress.</p><br />
                    <p className='text-[#4FA3D1] text-center w-250 text-2xl'>Our goal is to ensure that every pet, regardless of its breed or condition, receives the best possible care in a clean, safe, and friendly environment. We believe that timely treatment and proper guidance can significantly improve the quality of life for pets.</p><br />
                </center>
            </footer>
            <div className='flex gap-x-50 items-center m-8'>
                <div>
                    <h2 className='text-4xl w-210 font-medium items-center text-[#262062]'>Exceptional care for Your Beloved Pets</h2><br />
                    <p className='text-[#4FA3D1] text-1xl w-190'>Our mission is to provide outstanding, caring service, ensuring your pets stay happy,healthy, and secure in a warm, welcoming space where they feel at home.</p><br />
                    <p className='text-[#4FA3D1] text-1xl w-190'>Our clinic is built on a genuine love and passion for animals. We understand that pets are an important part of every family, and they deserve the same level of care and affection as any human member. This love for animals motivates us to go beyond basic treatment and provide emotional care and comfort to every pet that visits us. We handle each animal with <i> patience, kindness, and respect</i>, ensuring they feel safe and relaxed. Our team is dedicated to creating a positive experience for both pets and their owners, making every visit stress-free and comforting.</p><br />
                    <button className='text-[#e6f4f4] border-2 border-solid p-5 rounded-4xl bg-[#262062] cursor-pointer hover:bg-[#7fbab8] hover:text-[#1b353b]'>Browse services</button>
                </div>
                <img src="/images/imgg0.webp" alt="Pet clinic banner" width={400} className='rounded-4xl mr-30 mt-10' />
            </div><br />
            <section className='flex justify-around'>
                <div><img src="/images/imgg07.webp" alt="Golden Retriever, black kitten, and white puppy together showcasing the pet clinic" width={500} /></div>
                <div className='flex flex-col gap-8'><h3 className='text-center text-4xl w-210 font-medium items-center text-[#ea1a24]'>Experience with Pets</h3>
                    <p className='text-2xl text-[#4FA3D1] text-center w-200'>With years of hands-on experience, our team is highly skilled in dealing with a wide variety of pets, including cats, dogs, and small animals. We have successfully treated numerous cases ranging from minor health issues to complex medical conditions. Our experience allows us to understand animal behavior, which helps us handle pets gently and effectively during examinations and treatments. We also stay updated with the latest veterinary practices and techniques to provide modern and effective care. This combination of experience and continuous learning enables us to deliver the highest standard of service.</p></div>
            </section>
            <section className='flex flex-col gap-5 w-350 m-15 p-10 rounded-xl bg-[#e6f4f4] shadow-lg'>
                <p className='font-sans'>At <i className='text-[#262062]'>City Vets Pet Clinic</i>, we lead with excellence in veterinary medicine rooted in prevention, advanced care, and a passion for lifelong well-being. We strengthen the human-animal bond through every interaction, creating positive experiences that foster trust, understanding, and joy. Our team thrives on education, collaboration, and growth, united by compassion and a shared commitment to making a difference. Together, we honor our legacy and build a future of mutual respect, trust, and care for pets, people, and our community.</p>
                <h2 className='text-3xl w-210 font-medium text-[#262062]'>CORE VALUES</h2>
                <article>
                    <ul className='flex flex-col gap-5 font-serif'>
                        <li><p><strong className='font-mono text-2xl w-210 font-medium items-center text-[#ea1a24]'>Resilience: </strong>We show up for our patients and clients, even on difficult days, adapting with positivity and mental toughness to provide consistent, compassionate care. When challenges arise, we choose to problem-solve and remain optimistic to ensure every pet receives the attention they deserve.</p></li>
                        <li><p><strong className='font-mono text-2xl w-210 font-medium items-center text-[#ea1a24]'>Commitment: </strong>Our dedication shows in our practice of high-quality medicine, our support of the human-animal bond, and in standing by and supporting one another as a team through mentorship and growth. We're dependable and follow through on every promise, using flexibility and creativity to find the best outcome for each unique patient and situation.</p></li>
                        <li><p><strong className='font-mono text-2xl w-210 font-medium items-center text-[#ea1a24]'>Professionalism: </strong>We embody respect, compassion, and excellence in every interaction, bringing kindness and medical expertise to create a positive experience for every pet and family. Our commitment to continuing education and medical excellence ensures our patients receive the most current, comprehensive care available.</p></li>
                        <li><p><strong className='font-mono text-2xl w-210 font-medium items-center text-[#ea1a24]'>Purpose: </strong>We lead with purpose in everything we do, understanding and honoring the human-animal bond and letting our passion for veterinary medicine guide us. We believe every appointment, every patient, and every conversation matters—and we approach each one with integrity and the intention to create meaningful, lasting connections. </p></li>
                        <p>These values aren’t just words on paper—they're how we show up every day to create a lasting legacy of care and trust within our community. We appreciate your trust in allowing us to care for your family’s pets! </p>
                    </ul>
                </article>
            </section>
            <section className='flex justify-around m-8'>
                <div>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400.736954715384!2d74.28516327506976!3d31.5313838465988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903256913a433%3A0x256d481b7484895a!2sCity%20Vets%20Pet%20Clinic%20%26%20Mart!5e0!3m2!1sen!2s!4v1773985642108!5m2!1sen!2s" width="600" height="450" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
                </div>
                <div className='flex flex-col gap-5'>
                    <h2 className='text-3xl w-80 font-medium text-[#262062]'>VISIT OUR Clinic</h2>
                    <div className='flex flex-col gap-5'>
                        <p><b>Monday: </b>11:00 AM - 12:00 AM</p>
                        <p><b>Tuesday: </b>11:00 AM - 12:00 AM</p>
                        <p><b>Wednesday: </b>11:00 AM - 12:00 AM</p>
                        <p><b>Thursday: </b>11:00 AM - 12:00 AM</p>
                        <p><b>Friday: </b>11:00 AM - 12:00 AM</p>
                        <p><b>Saturday: </b>11:00 AM - 12:00 AM</p>
                        <p><b>Sunday: </b>11:00 AM - 12:00 AM</p>
                    </div>
                </div>
                <div>
                    <img src="/images/logo.png" alt="logo of our clinic" width={280} />
                    <div className='flex gap-5'>
                    <a href="https://www.facebook.com/share/1GfrpCsunP/" target='blank'><img src="/images/facebook.webp" alt="Facebook Icon" width={43} className='rounded-full bg-transparent'/></a>
                    <a href="https://www.instagram.com/cityvets.pk_official?igsh=M203ODFnbGFsc2sy" target='blank'><img src="/images/instagram.webp" alt="Instagram Icon" width={50} className='rounded-full bg-transparent'/></a>
                    <a href="https://www.tiktok.com/@cityvetspetsclinic?_r=1&_t=ZS-94pGY9LTUmd" target='blank'><img src="/images/tiktok.webp" alt="TikTok Icon" width={50} className='rounded-full bg-transparent'/></a>
                    <a href="https://youtube.com/@cityvetspetclinic?si=jr5FbiBDjxcvwcJk" target='blank'><img src="/images/youtube.webp" alt="Youtube Icon" width={50} className='rounded-full bg-transparent'/></a>
                    </div>
                </div>

            </section >
        </div >
    )
}

export default About