'use client';

import { useEffect } from "react";
import Image from "next/image";
import { FC } from "react";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaRupeeSign } from "react-icons/fa";
import {
  FaBolt,
  FaTv,
  FaGlobe,
  FaMobileAlt,
  FaFileInvoice,
  FaShieldAlt,
  FaTicketAlt,
  FaStore,
  FaPlus,
} from "react-icons/fa";
import FeaturesGrid from "@/component/FeaturesGrid";

const HeroSection: FC = () => {
  const features = [
    "Feature 1",
    "Feature 2", 
    "Feature 3",
    "Feature 4",
    "Feature 5",
    "Feature 6",
  ];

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
        console.log('AOS not available, animations will be skipped',error);
      }
    };

    initAOS();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#f5fff6] mb-10 sm:mb-20 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-32 sm:h-48 md:h-72 bg-green-500 rounded-t-[100%]" />

        <div className="max-w-6xl mx-auto text-center px-4 sm:px-6 pt-16 sm:pt-24 md:pt-32 pb-24 sm:pb-36 md:pb-48 relative z-10">
          <p 
            className="text-xs sm:text-sm text-gray-500 mb-2"
            data-aos="fade-down"
            data-aos-delay="50"
          >
            A Product of Kashish India Pvt.Ltd
          </p>

          <h1 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight px-2"
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="1000"
          >
            Smart, trusted digital <br className="hidden sm:block" />
            solution built for the{" "}
            <span className="text-green-600">New Age India.</span>
          </h1>

          <p 
            className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-2"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Drive conversion with an all-in-one payments platform fueled by
            430M+ million active accounts.
          </p>
        </div>

        <div 
          className="absolute -bottom-16 sm:-bottom-20 md:bottom-0 left-1/2 transform -translate-x-1/2 md:translate-y-1/2 z-20 px-4"
          data-aos="zoom-in"
          data-aos-delay="300"
          data-aos-duration="800"
        >
          <Image
            src="/image6.png"
            alt="Dashboard"
            width={800}
            height={500}
            className="w-72 sm:w-96 md:w-[600px] lg:w-[800px] h-auto rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl hover:scale-105 transition-transform duration-300"
          />
        </div>
      </section>

      {/* Gift Voucher Section */}
      <section className="bg-white py-12 sm:py-16 md:py-24 px-4 sm:px-6 relative mt-20 sm:mt-16 md:mt-0">
        <div className="max-w-6xl mx-auto mt-8 sm:mt-12 md:mt-20">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            {/* Text Content */}
            <div className="flex-1 text-center lg:text-left">
              <h2 
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900"
                data-aos="slide-right"
                data-aos-duration="800"
              >
                Gift Voucher
              </h2>

              <p 
                className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-700 leading-relaxed max-w-md mx-auto lg:mx-0"
                data-aos="slide-right"
                data-aos-delay="100"
              >
                KredPay helps settling up feel more like catching up. Send and
                receive money to split everyday necessities, bills, and shared
                activities like takeout or travel.
              </p>

              <p 
                className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-700 leading-relaxed max-w-md mx-auto lg:mx-0"
                data-aos="slide-right"
                data-aos-delay="200"
              >
                Need a gift? Keep it simple and make any payment feel extra
                special with KredPay.
              </p>

              <button 
                className="relative w-fit inline-block mt-6 sm:mt-8 px-6 py-3 text-black font-medium rounded-full border border-gray-300 bg-white overflow-hidden hover:scale-105 transition-all duration-300 group"
                data-aos="flip-up"
                data-aos-delay="300"
              >
                <span className="absolute inset-0 rounded-full translate-x-1 translate-y-1 bg-green-500 -z-0 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300"></span>
                <span className="relative z-10">Learn more</span>
              </button>
            </div>

            {/* Images */}
            <div className="flex-1 relative">
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 lg:gap-16">
                <div 
                  className="order-2 sm:order-1"
                  data-aos="slide-up"
                  data-aos-delay="400"
                >
                  <Image
                    src="/Payscreen.png"
                    alt="Payment Receipt"
                    width={300}
                    height={150}
                    className="w-48 sm:w-64 md:w-72 h-auto rounded-xl shadow-xl hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div 
                  className="order-1 sm:order-2 -mt-4 sm:mt-0 sm:-mt-16 md:-mt-20 lg:-mt-32"
                  data-aos="slide-down"
                  data-aos-delay="500"
                >
                  <Image
                    src="/student.png"
                    alt="Main Voucher"
                    width={300}
                    height={200}
                    className="w-56 sm:w-72 md:w-80 h-auto rounded-2xl shadow-2xl hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <div 
        className="flex flex-col lg:flex-row items-center lg:justify-between gap-8 lg:gap-12 mb-10 sm:mb-20 max-w-6xl mx-auto mt-12 sm:mt-20 px-4"
        data-aos="fade-up"
      >
        <div className="w-full lg:w-auto">
          <div className="grid grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-md mx-auto lg:max-w-none">
            {[
              { icon: FaBolt, label: "Electricity" },
              { icon: FaTv, label: "DTH" },
              { icon: FaGlobe, label: "Internet" },
              { icon: FaMobileAlt, label: "Mobile" },
              { icon: FaFileInvoice, label: "Bill" },
              { icon: FaShieldAlt, label: "Insurance" },
              { icon: FaTicketAlt, label: "Voucher" },
              { icon: FaStore, label: "Merchant" },
            ].map((item, index) => (
              <div 
                key={item.label}
                className="flex flex-col items-center hover:scale-110 transition-all duration-300 cursor-pointer group"
                data-aos="zoom-in"
                data-aos-delay={index * 50}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-2 text-green-600 text-lg sm:text-xl hover:bg-green-50 transition-colors duration-200 group-hover:text-green-700">
                  <item.icon />
                </div>
                <span className="text-xs sm:text-sm text-center group-hover:font-semibold transition-all duration-200">{item.label}</span>
              </div>
            ))}
          </div>

          <div 
            className="flex justify-center mt-4 hover:scale-110 transition-transform duration-300 cursor-pointer"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-2 text-green-600 text-lg sm:text-xl hover:bg-green-50 transition-colors duration-200">
                <FaPlus />
              </div>
              <span className="text-xs sm:text-sm">More</span>
            </div>
          </div>
        </div>

        <div 
          className="max-w-md text-center lg:text-left"
          data-aos="slide-left"
          data-aos-delay="200"
        >
          <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Do it all at one place.</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
            KredPay can be used for paying utility bills from in-stores and
            online. Or paying EMIs bills at the last moments night dinner can
            cover this morning latte.
          </p>
          <p className="text-sm sm:text-base text-gray-600 mb-4">
            KredPay is India&apos;s trusted digital payment platform that makes mobile recharge and bill payments simple, secure, and instant.
          </p>
          <button className="px-4 sm:px-6 py-2 border border-green-500 text-green-500 rounded text-sm sm:text-base hover:bg-green-50 hover:scale-105 transition-all duration-300">
            Learn more
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div 
        className="mb-12 sm:mb-20 max-w-6xl mx-auto mt-12 sm:mt-20 px-4"
        data-aos="fade-up"
      >
        <h2 
          className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12"
          data-aos="fade-down"
          data-aos-delay="100"
        >
          Do More with KredPay
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex flex-col items-start p-4 sm:p-6 rounded-lg hover:shadow-md transition-all duration-300 hover:scale-105 cursor-pointer group"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="text-green-500 mb-3 sm:mb-4 text-lg sm:text-xl group-hover:scale-110 transition-transform duration-200">
                <FaRupeeSign />
              </div>
              <h3 className="font-semibold mb-2 text-base sm:text-lg">{feature}</h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                This feature of KredPay help in uplifting the user experience
                and this is its description
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Grow Business Section */}
      <div 
        className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 max-w-6xl mx-auto mt-12 sm:mt-20 px-4"
        data-aos="fade-up"
      >
        <div 
          className="w-full lg:w-1/2 flex justify-center order-2 lg:order-1"
          data-aos="slide-right"
          data-aos-delay="100"
        >
          <div className="max-w-md text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Grow a business.</h2>
            <p className="text-sm sm:text-base text-gray-600 mb-4">
              Take business payments and engage customers with the help of a
              seamless checkout process and low charges for merchants because we
              know how hard it is to scale.
            </p>
            <button className="px-4 sm:px-6 py-2 border border-green-500 text-green-500 rounded text-sm sm:text-base hover:bg-green-50 hover:scale-105 transition-all duration-300">
              Learn more
            </button>
          </div>
        </div>

        <div 
          className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2"
          data-aos="slide-left"
          data-aos-delay="200"
        >
          <div className="text-green-500 text-6xl sm:text-7xl md:text-8xl hover:scale-110 transition-transform duration-300">
            <AiOutlineShoppingCart />
          </div>
        </div>
      </div>

      <FeaturesGrid/>

      {/* Phone Images Section */}
      <div 
        className="relative flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto mt-20 sm:mt-30 gap-6 sm:gap-10 px-4"
        data-aos="fade-up"
      >
        <div 
          className="relative w-full md:w-1/2 flex justify-center order-1"
          data-aos="slide-left"
          data-aos-delay="200"
        >
          <Image
            src="/handphone1.png"
            alt="Phone 1"
            width={320}
            height={240}
            className="w-64 sm:w-72 md:w-80 h-auto rounded-2xl shadow-2xl object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div 
          className="relative md:top-10 w-full md:w-1/2 flex justify-center order-2"
          data-aos="slide-right"
          data-aos-delay="400"
        >
          <Image
            src="/handPhone2.png"
            alt="Phone 2"
            width={320}
            height={240}
            className="w-64 sm:w-72 md:w-80 h-auto rounded-2xl shadow-2xl object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Electricity Bills Section */}
      <div 
        className="relative flex flex-col lg:flex-row items-center justify-around gap-8 sm:gap-12 lg:gap-16 max-w-6xl mx-auto mt-16 sm:mt-20 mb-20 sm:mb-32 px-4"
        data-aos="fade-up"
      >
        <div 
          className="relative flex items-center justify-center order-2 lg:order-1"
          data-aos="slide-right"
          data-aos-delay="100"
        >
          <div className="absolute w-60 sm:w-72 md:w-[320px] h-80 sm:h-96 md:h-[420px] bg-green-500 rounded-3xl -z-10"></div>
          
          <div className="flex items-end gap-2 sm:gap-4">
            <div 
              className="relative -bottom-4 sm:-bottom-6 md:-bottom-10"
              data-aos="slide-up"
              data-aos-delay="300"
            >
              <Image
                src="/Bil Payment Payment 1.png"
                alt="Phone screen 1"
                width={200}
                height={400}
                className="w-32 sm:w-40 md:w-48 h-auto rounded-xl sm:rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div 
              className="relative top-4 sm:top-6 md:top-10"
              data-aos="slide-down"
              data-aos-delay="500"
            >
              <Image
                src="/Bil Payment Payment 2.png"
                alt="Phone screen 2"
                width={200}
                height={400}
                className="w-32 sm:w-40 md:w-48 h-auto rounded-xl sm:rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>

        <div 
          className="max-w-md text-center lg:text-left order-1 lg:order-2"
          data-aos="slide-left"
          data-aos-delay="200"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">Pay Electricity Bills</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
            Pay your electricity bills instantly with KredPay&apos;s seamless and
            secure payment service. Enjoy hassle-free transactions for all major
            electricity providers through the KredPay app.
          </p>
          <button 
            className="px-4 sm:px-6 py-2 sm:py-3 bg-green-600 text-white rounded-full shadow text-sm sm:text-base hover:bg-green-700 hover:scale-105 transition-all duration-300"
            data-aos="flip-up"
            data-aos-delay="400"
          >
            Learn more
          </button>
        </div>
      </div>
    </>
  );
};

export default HeroSection;