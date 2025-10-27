// 'use client'
// import FeaturesGrid from "@/component/FeaturesGrid";
// import Image from "next/image";
// import { FC, useEffect } from "react";
// import { AiOutlineShoppingCart } from "react-icons/ai";
// import { FaRupeeSign } from "react-icons/fa";
// import {
//   FaBolt,
//   FaTv,
//   FaGlobe,
//   FaMobileAlt,
//   FaFileInvoice,
//   FaShieldAlt,
//   FaTicketAlt,
//   FaStore,
//   FaPlus,
// } from "react-icons/fa";

// const HeroSection: FC = () => {
//   const features = [
//     "Feature 1",
//     "Feature 2",
//     "Feature 3",
//     "Feature 4",
//     "Feature 5",
//     "Feature 6",
//   ];

//   useEffect(() => {
//     // AOS initialization with responsive configuration
//     const initAOS = async () => {
//       try {
//         const AOS = await import('aos');
//         await import('aos');
        
//         // Check if device is mobile/tablet
//         const isMobile = window.innerWidth <= 768;
//         // const isTablet = window.innerWidth <= 1024 && window.innerWidth > 768;
        
//         AOS.default.init({
//           duration: isMobile ? 800 : 1000,
//           easing: 'ease-out-cubic',
//           once: true,
//           offset: isMobile ? 50 : 100,
//           delay: 0,
//           disable: false, // Never disable, just adjust
//         });

//         // Refresh on resize for better responsiveness
//         const handleResize = () => {
//           AOS.default.refresh();
//         };

//         window.addEventListener('resize', handleResize);
//         return () => window.removeEventListener('resize', handleResize);
        
//       } catch (error) {
//         console.log('AOS not available, animations will be skipped',error);
//       }
//     };

//     initAOS();
//   }, []);




//   return (
//     <>
//       {/* Hero Section */}
//       <section className="relative bg-[#f5fff6] mb-20  ">
      
//         <div className="absolute bottom-0 left-0 w-full h-72 bg-green-500 rounded-t-[100%]" />

       
//         <div className="max-w-6xl mx-auto text-center px-6 pt-32 pb-48 relative z-10">
         
//           <p className="text-sm text-gray-500 mb-2" data-aos="fade-down"
//             data-aos-delay="50">
//             A Product of Kashish India Pvt.Ltd
//           </p>

        
//           <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight" data-aos="fade-up"
//             data-aos-delay="100"
//             data-aos-duration="1000">
//             Smart, trusted digital <br />
//             solution built for the{" "}
//             <span className="text-green-600">New Age India.</span>
//           </h1>

        
//           <p className="mt-4 text-gray-600 max-w-2xl mx-auto" data-aos="fade-up"
//             data-aos-delay="200" >
//             Drive conversion with an all-in-one payments platform fueled by
//             430M+ million active accounts.
//           </p>
//         </div>

      
//         <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-20"  data-aos="zoom-in"
//           data-aos-delay="300"
//           data-aos-duration="800">
//           <Image
//             src="/image6.png" // ✅ Dashboard image
//             alt="Dashboard"
//             width={800}
//             height={500}
//             className="rounded-2xl shadow-2xl"
//           />
//         </div>
//       </section>

      
//       <section className="bg-white py-24 px-6  relative ">
//         <div className="max-w-6xl  mx-auto mt-20">
//           {/* LEFT CONTENT */}
//           <div className="relative flex flex-col ">
//             <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900" data-aos="slide-right"
//                 data-aos-duration="800">
//               Gift Voucher
//             </h2>

//             <p className="mt-6 text-lg text-gray-700 leading-relaxed max-w-md" data-aos="slide-right"
//                 data-aos-delay="100">
//               KredPay helps settling up feel more like catching up. Send and
//               receive money to split everyday necessities, bills, and shared
//               activities like takeout or travel.
//             </p>

//             <p className="mt-4 text-lg text-gray-700 leading-relaxed max-w-md" data-aos="slide-right"
//                 data-aos-delay="200">
//               Need a gift? Keep it simple and make any payment feel extra
//               special with KredPay.
//             </p>

//             {/* <button className="mt-8 w-fit px-6 py-3 border border-green-600 text-green-700 rounded-full font-semibold hover:bg-green-600 hover:text-white transition duration-300">
//               Learn more
//             </button> */}

            
//       <button
//         className="relative w-fit inline-block mt-8 px-6 py-3 text-black font-medium rounded-full
//                    border border-gray-300 bg-white overflow-hidden" data-aos="flip-up"
//                 data-aos-delay="300"
//       >
//         <span
//           className="absolute inset-0 rounded-full translate-x-1 translate-y-1
//           bg-green-500 -z-0"
//         ></span>
//           <span className="relative z-10" >Learn more</span>
//       </button>
//           </div>

//           <div className="flex justify-center items-center gap-x-60">
          
//             <div className="mt-28"    data-aos="slide-up"
//                   data-aos-delay="400">
//               <Image
//                 src="/Payscreen.png"
//                 alt="Payment Receipt"
//                 width={300}
//                 height={150}
//                 className="rounded-xl shadow-xl"
//               />
//             </div>

           
//             <div className="-mt-60 scale-150 origin-center"  data-aos="slide-up"
//                   data-aos-delay="500">
//               <Image
//                 src="/student.png"
//                 alt="Main Voucher"
//                 width={300}
//                 height={200}
//                 className="rounded-2xl shadow-2xl"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       <div className="flex flex-col md:flex-row items-center md:justify-between gap-8 mb-20 max-w-6xl mx-auto mt-20 px-4"    data-aos="fade-left">
     
//       <div className="w-full lg:w-auto">
//           <div className="grid grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-md mx-auto lg:max-w-none">
//             {[
//               { icon: FaBolt, label: "Electricity" },
//               { icon: FaTv, label: "DTH" },
//               { icon: FaGlobe, label: "Internet" },
//               { icon: FaMobileAlt, label: "Mobile" },
//               { icon: FaFileInvoice, label: "Bill" },
//               { icon: FaShieldAlt, label: "Insurance" },
//               { icon: FaTicketAlt, label: "Voucher" },
//               { icon: FaStore, label: "Merchant" },
//             ].map((item, index) => (
//               <div 
//                 key={item.label}
//                 className="flex flex-col items-center hover:scale-110 transition-all duration-300 cursor-pointer group"
//                 data-aos="zoom-in"
//                 data-aos-delay={index * 50}
//               >
//                 <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-2 text-green-600 text-lg sm:text-xl hover:bg-green-50 transition-colors duration-200 group-hover:text-green-700">
//                   <item.icon />
//                 </div>
//                 <span className="text-xs sm:text-sm text-center group-hover:font-semibold transition-all duration-200">{item.label}</span>
//               </div>
//             ))}
//           </div>

//           <div 
//             className="flex justify-center mt-4 hover:scale-110 transition-transform duration-300 cursor-pointer"
//             data-aos="zoom-in"
//             data-aos-delay="400"
//           >
//             <div className="flex flex-col items-center">
//               <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-2 text-green-600 text-lg sm:text-xl hover:bg-green-50 transition-colors duration-200">
//                 <FaPlus />
//               </div>
//               <span className="text-xs sm:text-sm">More</span>
//             </div>
//           </div>
//         </div>

//         {/* Text Section */}
//         <div className="max-w-md"  data-aos="slide-right"
//           data-aos-delay="200">
//           <h2 className="text-2xl font-bold mb-4">Do it all at one place.</h2>
//           <p className="text-gray-600 mb-4">
//             KredPay can be used for paying utility bills from in-stores and
//             online. Or paying EMIs bills at the last moments night dinner can
//             cover this morning latte.
//           </p>
//           {/* <p className="text-gray-600 mb-4">
//             Digital gift cards are also available to send for last-minute gifts,
//             special occasions, or just saying thanks.
//           </p> */}
//           <p className="text-gray-600 mb-4">
//             KredPay is India&apos;s trusted digital payment platform that makes mobile recharge and bill payments simple, secure, and instant. Whether you need to recharge a prepaid SIM, pay postpaid bills, or manage DTH services, KredPay offers a fast and reliable experience. With exclusive cashback offers and a user-friendly interface, KredPay ensures that your recharges are not only quick but also rewarding. Our platform is designed for users who value security, speed, and convenience in their digital transactions.
//           </p>
//           <button className="px-6 py-2 border border-green-500 text-green-500 rounded hover:bg-green-50 transition">
//             Learn more
//           </button>
//         </div>
//       </div>

//       {/* Features Section */}
//       <div className="mb-20 max-w-6xl  mx-auto mt-20" data-aos="fade-up">
//         <h2 className="text-3xl font-bold text-center mb-12" data-aos="fade-down"
//           data-aos-delay="100">
//           Do More with KredPay
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {features.map((feature, index) => (
//             <div
//               key={index}
//               className="flex flex-col items-start p-6  rounded-lg hover:shadow-md transition" data-aos="fade-up"
//               data-aos-delay={index * 50}
//             >
//               <div className="text-green-500 mb-4 text-xl">
//                 <FaRupeeSign />
//               </div>
//               <h3 className="font-semibold mb-2">{feature}</h3>
//               <p className="text-gray-600 text-sm">
//                 This feature of KredPay help in uplifting the user experience
//                 and this is its description
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Grow Business Section */}
//       <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-6xl mx-auto mt-20"  data-aos="fade-up">
//         {/* Left Content */}
//         <div className="w-full md:w-1/2 flex justify-center"  data-aos="slide-right"
//           data-aos-delay="100">
//           <div className="max-w-md text-center md:text-left">
//             <h2 className="text-3xl font-bold mb-4">Grow a business.</h2>
//             <p className="text-gray-600 mb-4">
//               Take business payments and engage customers with the help of a
//               seamless checkout process and low charges for merchants because we
//               know how hard it is to scale.
//             </p>
//             <button className="px-6 py-2 border border-green-500 text-green-500 rounded hover:bg-green-50 transition">
//               Learn more
//             </button>
//           </div>
//         </div>

//         {/* Right Icon */}
//         <div className="w-full md:w-1/2 flex justify-center"  data-aos="slide-up"
//           data-aos-delay="200">
//           <div className="text-green-500 text-8xl">
//             <AiOutlineShoppingCart />
//           </div>
//         </div>
//       </div>

//       <FeaturesGrid/>

//       <div className="relative flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto  mt-30 gap-10 px-4" data-aos="fade-up">
//         {/* Left Image (upper) */}
//         <div className="relative -top-10 w-full md:w-1/2 flex justify-center"  data-aos="slide-up"
//           data-aos-delay="200">
//           <Image
//             src="/handphone1.png"
//             alt="Phone 1"
//             width={320}
//             height={240}
//             className="rounded-2xl shadow-2xl object-cover"
//           />
//         </div>

//         {/* Right Image (lower) */}
//         <div className="relative top-10 w-full md:w-1/2 flex justify-center"  data-aos="slide-right"
//           data-aos-delay="400">
//           <Image
//             src="/handPhone2.png"
//             alt="Phone 2"
//             width={320}
//             height={240}
//             className="rounded-2xl shadow-2xl object-cover"
//           />
//         </div>
//       </div>

//       <div className="relative flex flex-col md:flex-row items-center justify-around gap-16 max-w-6xl mx-auto mt-20 mb-32" data-aos="fade-up">
//         {/* LEFT SIDE */}
//         <div className="relative flex items-end" data-aos="slide-right"
//           data-aos-delay="100">
//           {/* Green background */}
//           <div className="absolute left-20 bottom-0 w-[320px] h-[420px] bg-green-500 rounded-3xl -z-10"  data-aos="slide-up"
//               data-aos-delay="300"></div>

//           {/* Left phone */}
//           <div className="relative bottom-10 mr-6" data-aos="slide-up"
//               data-aos-delay="300">
//             <Image
//               src="/Bil Payment Payment 1.png"
//               alt="Phone screen 1"
//               width={200}
//               height={400}
//               className="rounded-2xl shadow-2xl"
//             />
//           </div>

//           {/* Right phone */}
//           <div className="relative top-10 "  data-aos="slide-down"
//               data-aos-delay="500">
//             <Image
//               src="/Bil Payment Payment 2.png"
//               alt="Phone screen 2"
//               width={200}
//               height={400}
//               className="rounded-2xl shadow-2xl"
//             />
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="max-w-md text-center md:text-left">
//           <h2 className="text-4xl font-bold mb-4">Pay Electricity Bills</h2>
//           <p className="text-gray-600 mb-6">
//             Pay your electricity bills instantly with KredPay&apos;s seamless and
//             secure payment service. Enjoy hassle-free transactions for all major
//             electricity providers through the KredPay app.
//           </p>
//           <button className="px-6 py-3 bg-green-600 text-white rounded-full shadow hover:bg-green-700 transition">
//             Learn more
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default HeroSection;


'use client'
import FeaturesGrid from "@/component/FeaturesGrid";
import Image from "next/image";
import { FC, useEffect } from "react";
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
        console.log('AOS not available, animations will be skipped', error);
      }
    };

    initAOS();
  }, []);




  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#f5fff6] mb-20  ">

        <div className="absolute bottom-0 left-0 w-full h-72 bg-green-500 rounded-t-[100%]" />


        <div className="max-w-6xl mx-auto text-center px-6 pt-32 pb-48 relative z-10">

          <p className="text-sm text-gray-500 mb-2" data-aos="fade-down"
            data-aos-delay="50">
            A Product of Kashish India Pvt.Ltd
          </p>


          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight" data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="1000">
            Smart, trusted digital <br />
            solution built for the{" "}
            <span className="text-green-600">New Age India.</span>
          </h1>


          <p className="mt-4 text-gray-600 max-w-2xl mx-auto" data-aos="fade-up"
            data-aos-delay="200" >
            Drive conversion with an all-in-one payments platform fueled by
            430M+ million active accounts.
          </p>
        </div>


        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-20" data-aos="zoom-in"
          data-aos-delay="300"
          data-aos-duration="800">
          <Image
            src="/image6.png" // ✅ Dashboard image
            alt="Dashboard"
            width={800}
            height={500}
            className="rounded-2xl shadow-2xl"
          />
        </div>
      </section>


      <section className="bg-white py-24 px-6  relative ">
        <div className="max-w-6xl  mx-auto mt-20">
          {/* LEFT CONTENT */}
          <div className="relative flex flex-col ">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900" data-aos="slide-right"
              data-aos-duration="800">
              Gift Voucher
            </h2>

            <p className="mt-6 text-lg text-gray-700 leading-relaxed max-w-md" data-aos="slide-right"
              data-aos-delay="100">
              KredPay helps settling up feel more like catching up. Send and
              receive money to split everyday necessities, bills, and shared
              activities like takeout or travel.
            </p>

            <p className="mt-4 text-lg text-gray-700 leading-relaxed max-w-md" data-aos="slide-right"
              data-aos-delay="200">
              Need a gift? Keep it simple and make any payment feel extra
              special with KredPay.
            </p>

            {/* <button className="mt-8 w-fit px-6 py-3 border border-green-600 text-green-700 rounded-full font-semibold hover:bg-green-600 hover:text-white transition duration-300">
              Learn more
            </button> */}


            <button
              className="relative w-fit inline-block mt-8 px-6 py-3 text-black font-medium rounded-full
                   border border-gray-300 bg-white overflow-hidden" data-aos="flip-up"
              data-aos-delay="300"
            >
              <span
                className="absolute inset-0 rounded-full translate-x-1 translate-y-1
          bg-green-500 -z-0"
              ></span>
              <span className="relative z-10" >Learn more</span>
            </button>
          </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-12 md:gap-24 lg:gap-60 px-4">
  {/* Payment Receipt Image */}
  <div className="mt-8 sm:mt-16 md:mt-20 lg:mt-28 order-2 sm:order-1" data-aos="slide-up" data-aos-delay="400">
    <Image
      src="/Payscreen.png"
      alt="Payment Receipt"
      width={200}
      height={100}
      className="rounded-lg sm:rounded-xl shadow-lg sm:shadow-xl w-[200px] sm:w-[220px] md:w-[260px] lg:w-[300px] h-auto"
    />
  </div>

  {/* Main Student Image */}
  <div className="-mt-4 sm:-mt-20 md:-mt-40 lg:-mt-60 scale-110 sm:scale-125 md:scale-140 lg:scale-150 origin-center order-1 sm:order-2" data-aos="slide-up" data-aos-delay="500">
    <Image
      src="/student.png"
      alt="Main Voucher"
      width={220}
      height={147}
      className="rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl w-[220px] sm:w-[240px] md:w-[270px] lg:w-[300px] h-auto"
    />
  </div>
</div>
        </div>
      </section>

      <div className="flex flex-col md:flex-row items-center md:justify-between gap-8 mb-20 max-w-6xl mx-auto mt-20 px-4" data-aos="fade-right">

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
                data-aos="zoom-up"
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

        {/* Text Section */}
        <div className="max-w-md" data-aos="slide-right"
          data-aos-delay="200">
          <h2 className="text-2xl font-bold mb-4">Do it all at one place.</h2>
          <p className="text-gray-600 mb-4">
            KredPay can be used for paying utility bills from in-stores and
            online. Or paying EMIs bills at the last moments night dinner can
            cover this morning latte.
          </p>
          {/* <p className="text-gray-600 mb-4">
            Digital gift cards are also available to send for last-minute gifts,
            special occasions, or just saying thanks.
          </p> */}
          <p className="text-gray-600 mb-4">
            KredPay is India&apos;s trusted digital payment platform that makes mobile recharge and bill payments simple, secure, and instant. Whether you need to recharge a prepaid SIM, pay postpaid bills, or manage DTH services, KredPay offers a fast and reliable experience. With exclusive cashback offers and a user-friendly interface, KredPay ensures that your recharges are not only quick but also rewarding. Our platform is designed for users who value security, speed, and convenience in their digital transactions.
          </p>
          <button className="px-6 py-2 border border-green-500 text-green-500 rounded hover:bg-green-50 transition">
            Learn more
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="mb-20 max-w-6xl  mx-auto mt-20" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-center mb-12" data-aos="fade-down"
          data-aos-delay="100">
          Do More with KredPay
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-start p-6  rounded-lg hover:shadow-md transition" data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="text-green-500 mb-4 text-xl">
                <FaRupeeSign />
              </div>
              <h3 className="font-semibold mb-2">{feature}</h3>
              <p className="text-gray-600 text-sm">
                This feature of KredPay help in uplifting the user experience
                and this is its description
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Grow Business Section */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-6xl mx-auto mt-20" data-aos="fade-up">
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex justify-center" data-aos="slide-right"
          data-aos-delay="100">
          <div className="max-w-md text-center md:text-left">
            <h2 className="text-3xl font-bold mb-4">Grow a business.</h2>
            <p className="text-gray-600 mb-4">
              Take business payments and engage customers with the help of a
              seamless checkout process and low charges for merchants because we
              know how hard it is to scale.
            </p>
            <button className="px-6 py-2 border border-green-500 text-green-500 rounded hover:bg-green-50 transition">
              Learn more
            </button>
          </div>
        </div>

        {/* Right Icon */}
        <div className="w-full md:w-1/2 flex justify-center" data-aos="slide-up"
          data-aos-delay="200">
          <div className="text-green-500 text-8xl">
            <AiOutlineShoppingCart />
          </div>
        </div>
      </div>

      <FeaturesGrid />

      <div className="relative flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto  mt-30 gap-10 px-4" data-aos="fade-up">
        {/* Left Image (upper) */}
        <div className="top-6 sm:top-8 lg:top-10 w-full sm:w-3/4 md:w-1/2 flex justify-center px-4 sm:px-0" data-aos="slide-up"
          data-aos-delay="200">
          <Image
            src="/handphone1.png"
            alt="Phone 1"
            width={320}
            height={240}
            className="rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl object-cover w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[360px] h-auto"
          />
        </div>

        {/* Right Image (lower) */}

        <div className="relative top-6 sm:top-8 lg:top-10 w-full sm:w-3/4 md:w-1/2 flex justify-center px-4 sm:px-0" data-aos="slide-right" data-aos-delay="400">
          <Image
            src="/handPhone2.png"
            alt="Phone 2"
            width={240}
            height={180}
            className="rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl object-cover w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[360px] h-auto"
          />
        </div>
      </div>

      <div className="relative flex flex-col md:flex-row items-center justify-around gap-16 max-w-6xl mx-auto mt-20 mb-32" data-aos="fade-up">
        {/* LEFT SIDE */}
      <div className="relative flex items-end justify-center w-full" data-aos="slide-right" data-aos-delay="100">
  {/* Green background - Centered between phones */}
  <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-[200px] sm:w-[240px] md:w-[280px] lg:w-[320px] h-[250px] sm:h-[300px] md:h-[360px] lg:h-[560px] bg-green-500 rounded-2xl sm:rounded-3xl -z-10" data-aos="slide-up" data-aos-delay="300"></div>

  {/* Left phone - Mobile responsive */}
  <div className="relative bottom-6 sm:bottom-8 md:bottom-10 mr-2 sm:mr-4 md:mr-6" data-aos="slide-up" data-aos-delay="300">
    <Image
      src="/Bil Payment Payment 1.png"
      alt="Phone screen 1"
      width={120}
      height={240}
      className="rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl w-[120px] sm:w-[140px] md:w-[160px] lg:w-[260px] h-auto"
    />
  </div>

  {/* Right phone - Mobile responsive */}
  <div className="relative top-6 sm:top-8 md:top-10" data-aos="slide-down" data-aos-delay="500">
    <Image
      src="/Bil Payment Payment 2.png"
      alt="Phone screen 2"
      width={120}
      height={240}
      className="rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl w-[120px] sm:w-[140px] md:w-[160px] lg:w-[260px] h-auto"
    />
  </div>
</div>

        {/* RIGHT SIDE */}
        <div className="max-w-md text-center md:text-left">
          <h2 className="text-4xl font-bold mb-4">Pay Electricity Bills</h2>
          <p className="text-gray-600 mb-6">
            Pay your electricity bills instantly with KredPay&apos;s seamless and
            secure payment service. Enjoy hassle-free transactions for all major
            electricity providers through the KredPay app.
          </p>
          <button className="px-6 py-3 bg-green-600 text-white rounded-full shadow hover:bg-green-700 transition">
            Learn more
          </button>
        </div>
      </div>
    </>
  );
};

export default HeroSection;

