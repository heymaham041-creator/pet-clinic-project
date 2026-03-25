import React from 'react';
import Image from 'next/image';

const Laboratory = () => {
  return (
    <div>
      <section className='bg-[#F7F7F7] p-6'>
        <div className='m-2'>
          <h1 className='text-5xl font-medium text-[#262062] mb-8'><u>Laboratory Services</u></h1>
          <div className='flex justify-around'>
            <div className='w-150'>
              <p className='text-lg text-[#4A4A4A]'>Our laboratory is equipped with advanced diagnostic equipment, including CBC, LFT, RFT, Chemistry Analyser, and Ultrasound machines, to provide accurate and reliable test results for your pet's health needs.</p>
              <ul className="flex flex-col gap-4 p-10 font-serif">
                <li className='list-decimal text-2xl'>Complete Blood Count (CBC)</li>
                <li className='list-decimal text-2xl'>Liver Function Test (LFT)</li>
                <li className='list-decimal text-2xl'>Renal Function Test (RFT)</li>
                <li className='list-decimal text-2xl'>Chemistry Analyser</li>
                <li className='list-decimal text-2xl'>Ultrasound</li>
              </ul>
            </div>
            <div>
              <img src="/images/lab.jpg" alt="Lab image" className='rounded-lg shadow-lg' width={250} />
            </div>
          </div>
        </div>
        <div className='m-5'>
          <h2 className='text-5xl font-medium text-[#FF6B6B] mb-8'>Why Choose Our Laboratory Services?</h2>
          <p className='text-lg text-[#4A4A4A]'>Our laboratory services are designed to provide quick and accurate test results, helping our veterinarians diagnose and treat your pet's condition effectively.</p>
          <div className='flex justify-between mt-5'>
            <div>
              <img src="/images/lab2.jpg" alt="Lab image" className='rounded-lg shadow-lg' width={300} />
            </div>
            <div className='w-190'>
              <ul className="flex flex-col gap-4 p-10 font-serif">
                <li className='list-disc text-2xl'>Accurate Diagnosis</li>
                <li className='list-disc text-2xl'>Experienced lab technicians</li>
                <li className='list-disc text-2xl'>Accurate and reliable results</li>
                <li className='list-disc text-2xl'>Cost-Effective</li>
                <li className='list-disc text-2xl'>Quick Turnaround Time</li>
                <li className='list-disc text-2xl'>Advanced Technology</li>
                <li className='list-disc text-2xl'>Monitoring Disease Progression</li>
                <li className='list-disc text-2xl'>Reduced Anxiety</li>
                <li className='list-disc text-2xl'>Increased Pet Owner Confidence</li>
              </ul>
            </div>
          </div>
        </div>
        <div className='flex flex-col gap-5 font-serif w-350 m-5 p-10 rounded-xl bg-[#e6f4f4] shadow-lg'>
          <h2 className='font-mono text-2xl w-210 font-medium items-center text-[#ea1a24]'>Complete Blood Count (CBC)</h2>
          <p>A Complete Blood Count (CBC) is a comprehensive blood test that evaluates your pet's overall health and detects any underlying medical conditions. This test measures various components of the blood, including red blood cells, white blood cells, platelets, and hemoglobin. The CBC test can help diagnose conditions such as anemia, infection, inflammation, and blood clotting disorders. It can also monitor the progression of certain diseases and the effectiveness of treatment. Our CBC test is performed using advanced hematology analyzers, ensuring accurate and reliable results.</p>
          <h2 className='font-mono text-2xl w-210 font-medium items-center text-[#ea1a24]'>Liver Function Test (LFT)</h2>
          <p>A Liver Function Test (LFT) is a blood test that evaluates the health of your pet's liver and detects any liver damage or disease. This test measures liver enzymes, proteins, and other substances in the blood, providing valuable information about liver function. LFT can help diagnose conditions such as hepatitis, cirrhosis, and liver cancer. It can also monitor the progression of liver disease and the effectiveness of treatment. Our LFT is performed using advanced chemistry analyzers, ensuring accurate and reliable results.</p>
          <h2 className='font-mono text-2xl w-210 font-medium items-center text-[#ea1a24]'>Renal Function Test (RFT)</h2>
          <p>A Renal Function Test (RFT) is a blood test that evaluates the health of your pet's kidneys and detects any kidney damage or disease. This test measures waste products, such as creatinine and urea, in the blood, providing valuable information about kidney function. RFT can help diagnose conditions such as kidney disease, kidney failure, and urinary tract infections. It can also monitor the progression of kidney disease and the effectiveness of treatment. Our RFT is performed using advanced chemistry analyzers, ensuring accurate and reliable results.</p>
          <h2 className='font-mono text-2xl w-210 font-medium items-center text-[#ea1a24]'>Chemistry Analyser</h2>
          <p>Our Chemistry Analyser is a comprehensive diagnostic tool that evaluates various biochemical parameters in your pet's blood, providing valuable information about their overall health. This test measures electrolytes, enzymes, and other substances in the blood, helping diagnose conditions such as diabetes, pancreatitis, and electrolyte imbalances. Our Chemistry Analyser is a reliable and accurate diagnostic tool that helps our veterinarians make informed decisions about your pet's care.</p>
          <h2 className='font-mono text-2xl w-210 font-medium items-center text-[#ea1a24]'>Ultrasound</h2>
          <p>Our Ultrasound service uses high-frequency sound waves to create images of your pet's internal organs, providing valuable information about their structure and function. This non-invasive test is used to evaluate the liver, gallbladder, spleen, kidneys, and other abdominal organs. Ultrasound can help diagnose conditions such as tumors, cysts, and organ damage. It can also monitor the progression of disease and the effectiveness of treatment. Our Ultrasound service is performed by experienced veterinarians, ensuring accurate and reliable results.</p>
        </div>
      </section>
    </div>
  );
};

export default Laboratory;