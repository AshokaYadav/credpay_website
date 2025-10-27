'use client'
import FeatrueGrid1 from "@/component/FeatrueGrid1";
// import FeaturesGrid from "@/component/FeaturesGrid";

import { FC, useEffect } from "react";


const HeroSection: FC = () => {
    useEffect(() => {
        // AOS initialization with responsive configuration
        const initAOS = async () => {
          try {
            const AOS = await import('aos');
            await import('aos');
    
            // Check if device is mobile/tablet
            const isMobile = window.innerWidth <= 768;
            // const isTablet = window.innerWidth <= 1024 && window.innerWidth > 768;
    
            AOS.default.init({
              duration: isMobile ? 800 : 1000,
              easing: 'ease-out-cubic',
              once: true,
              offset: isMobile ? 50 : 100,
              delay: 0,
              disable: false, // Never disable, just adjust
            });
    
            // Refresh on resize for better responsiveness
            const handleResize = () => {
              AOS.default.refresh();
            };
    
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
    
          } catch (error) {
            console.log('AOS not available, animations will be skipped', error);
          }
        };
    
        initAOS();
      }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#f5fff6] mb-20  ">
        {/* Green Arc Background */}
        <div className="absolute bottom-0 left-0 w-full h-72 bg-green-500 rounded-t-[100%]" />

        {/* Content */}
        <div className="max-w-6xl mx-auto text-center px-6 pt-32 pb-48 relative z-10" data-aos="fade-up" data-aos-delay="200">
          {/* Small Text */}
          <p className="text-sm text-gray-500 mb-2">
            A Product of Kashish India Pvt.Ltd
          </p>

          {/* Main Heading */}
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Smart, trusted digital <br />
            solution built for the{" "}
            <span className="text-green-600">New Age India.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Drive conversion with an all-in-one payments platform fueled by
            430M+ million active accounts.
          </p>
        </div>
      </section>
 <FeatrueGrid1/>
     
     
      

          
    </>
  );
};

export default HeroSection;
