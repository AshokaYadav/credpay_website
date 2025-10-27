// 'use client'
// import { useEffect, useState } from "react";
// import { FaBolt, FaTv, FaGlobe, FaMobileAlt, FaFileInvoice, FaShieldAlt, FaTicketAlt, FaStore } from "react-icons/fa";

// const features = [
//   { icon: <FaBolt className="text-green-500 text-2xl" />, title: "Electricity Bill" },
//   { icon: <FaTv className="text-green-500 text-2xl" />, title: "DTH" },
//   { icon: <FaGlobe className="text-green-500 text-2xl" />, title: "Internet" },
//   { icon: <FaMobileAlt className="text-green-500 text-2xl" />, title: "Mobile" },
//   { icon: <FaFileInvoice className="text-green-500 text-2xl" />, title: "Bills" },
//   { icon: <FaShieldAlt className="text-green-500 text-2xl" />, title: "Insurance" },
//   { icon: <FaTicketAlt className="text-green-500 text-2xl" />, title: "Voucher" },
//   { icon: <FaStore className="text-green-500 text-2xl" />, title: "Merchant" },
// ];

// export default function FeaturesGrid() {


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
//         console.log('AOS not available, animations will be skipped', error);
//       }
//     };

//     initAOS();
//   }, []);
//   return (
//     <div className="max-w-6xl mx-auto px-4 py-16">
//       {/* Heading */}
//       <div className="text-center mb-12" data-aos="fade-up" data-aos-delay="200">
//         <h2 className="text-3xl font-bold">Do it all</h2>
//         <p className="text-3xl font-bold">At one place.</p>
//       </div>

//       {/* Features Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//         {features.map((item, index) => (
//           <div
//             key={index}
//             className="flex flex-col items-center text-center p-6 rounded-2xl shadow hover:shadow-lg transition"

//             data-aos={
//               window.innerWidth < 640
//                 ? index % 2 === 0
//                   ? "fade-up"
//                   : "fade-down"
//                 : index % 2 === 0
//                   ? "fade-right"
//                   : "fade-left"
//             }
//             data-aos-delay={200 + index * 100}
//           >
  
//             <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-50 mb-4">
//               {item.icon}
//             </div>
//             <h3 className="font-semibold mb-2">{item.title}</h3>
//             <p className="text-gray-500 text-sm">
//               This feature of KredPay help in uplifting the user experience and this is its description
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

'use client'
import { useEffect, useState } from "react";
import { FaBolt, FaTv, FaGlobe, FaMobileAlt, FaFileInvoice, FaShieldAlt, FaTicketAlt, FaStore } from "react-icons/fa";

const features = [
  { icon: <FaBolt className="text-green-500 text-2xl" />, title: "Electricity Bill" },
  { icon: <FaTv className="text-green-500 text-2xl" />, title: "DTH" },
  { icon: <FaGlobe className="text-green-500 text-2xl" />, title: "Internet" },
  { icon: <FaMobileAlt className="text-green-500 text-2xl" />, title: "Mobile" },
  { icon: <FaFileInvoice className="text-green-500 text-2xl" />, title: "Bills" },
  { icon: <FaShieldAlt className="text-green-500 text-2xl" />, title: "Insurance" },
  { icon: <FaTicketAlt className="text-green-500 text-2xl" />, title: "Voucher" },
  { icon: <FaStore className="text-green-500 text-2xl" />, title: "Merchant" },
];

export default function FeaturesGrid() {
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Mark as client-side rendered
    setIsClient(true);
    
    // Set initial mobile state
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();

    // AOS initialization with responsive configuration
    const initAOS = async () => {
      try {
        const AOS = await import('aos');
        
        // Check if device is mobile/tablet for better animations
        const isMobileDevice = window.innerWidth <= 768;

        AOS.default.init({
          duration: isMobileDevice ? 800 : 1000,
          easing: 'ease-out-cubic',
          once: true,
          offset: isMobileDevice ? 50 : 100,
          delay: 0,
          disable: false,
        });

        // Refresh on resize for better responsiveness
        const handleResize = () => {
          checkMobile();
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

  // Get animation direction based on screen size and index
  const getAnimationDirection = (index:any) => {
    if (!isClient) return "fade-up"; // Default for SSR
    return isMobile 
      ? (index % 2 === 0 ? "fade-up" : "fade-down")
      : (index % 2 === 0 ? "fade-right" : "fade-left");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 bg-gray-50">
      {/* Heading */}
      <div className="text-center mb-12" data-aos="fade-down" data-aos-delay="200">
        <h2 className="text-3xl font-bold text-gray-900">Do it all</h2>
        <p className="text-3xl font-bold text-gray-900">At one place.</p>
        <div className="w-20 h-1 bg-green-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {features.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            data-aos={getAnimationDirection(index)}
            data-aos-delay={200 + index * 100}
          >
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-green-50 mb-6 group-hover:bg-green-100 transition-colors">
              {item.icon}
            </div>
            <h3 className="font-semibold mb-3 text-gray-900">{item.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              This feature of KredPay helps in uplifting the user experience and this is its description
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}