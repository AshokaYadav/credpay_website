// 'use client'
// import Link from 'next/link'
// import Image from 'next/image'
// import { usePathname } from 'next/navigation'

// export default function Header() {
//   const pathname = usePathname()

//   const navItems = [
//     { name: 'About KredPay', href: '/about' },
//     { name: 'Services', href: '/services' },
//     { name: 'Features', href: '/features' },
//     { name: 'Help Center', href: '/help' },
//   ]

//   return (
//     <header className="w-full flex justify-center fixed top-8 z-50">
      // <div className="flex items-center justify-between w-[90%] max-w-7xl 
      //                 bg-white/30 backdrop-blur-md border border-white/20 
      //                 rounded-full px-8 py-3 shadow">

      //   {/* Left - Logo */}
      //   <div className="flex items-center gap-2 rounded-full">
      //     <Link href={'/'}> 
      //      <Image
      //       src="/load1.png"
      //       alt="KredPay Logo"
      //       width={120}
      //       height={40}
      //     />
          
      //     </Link>
         
      //   </div>

//         {/* Center - Nav Links */}
//         <nav className="hidden md:flex gap-8">
//           {navItems.map((item) => (
//             <Link
//               key={item.name}
//               href={item.href}
//               className={`text-gray-700 hover:text-gray-900 transition text-sm 
//                 ${pathname === item.href ? 'font-semibold text-gray-900' : ''}`}
//             >
//               {item.name}
//             </Link>
//           ))}
//         </nav>

//         {/* Right - Button */}

//         <div>
//           <Link
//             href="/"
//             className="bg-green-500 flex items-center hover:bg-green-600 text-white px-5 py-2 rounded-full text-sm font-medium shadow transition-colors duration-200"
//           >
//             <Image
//               src="/icon.png"
//               alt="KredPay Logo"
//               width={30}
//               height={30}
//               className="mr-2"
//             />
//             Get KredPay
//           </Link>
//         </div>
//       </div>
//     </header>
//   )
// }












'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { AlignCenter, AlignCenterIcon, AlignLeft, Menu, X } from 'lucide-react'

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'About KredPay', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Features', href: '/features' },
    { name: 'Help Center', href: '/help' },
  ]

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className="w-full flex justify-center fixed top-8 z-50">
     <div
  className={`flex flex-col md:flex-row items-center justify-between w-[90%] max-w-7xl
    bg-white/30 backdrop-blur-md border border-white/20 
    ${isMenuOpen ? 'rounded-2xl' : 'rounded-full'}
    px-6 py-3 shadow transition-[opacity,transform,height] duration-300`}
>
        {/* Top row (Logo + button) */}
        <div className="flex w-full items-center justify-between">
          {/* Left - Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/load1.png"
              alt="KredPay Logo"
              width={120}
              height={40}
            />
          </Link>

          {/* Center - Nav Links (Desktop only) */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-gray-700 hover:text-gray-900 transition text-sm 
                  ${pathname === item.href ? 'font-semibold text-gray-900' : ''}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right - Button (Desktop only) */}
          <div className="hidden md:block">
            <Link
              href="/"
              className="bg-green-500 flex items-center hover:bg-green-600 text-white px-5 py-2 rounded-full text-sm font-medium shadow transition-colors duration-200"
            >
              <Image
                src="/icon.png"
                alt="KredPay Logo"
                width={30}
                height={30}
                className="mr-2"
              />
              Get KredPay
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
         <div className='bg-green-500 rounded-full p-2 md:hidden'>
           <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-white hover:white font-bold transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <AlignCenterIcon size={24} className='' />}
          </button>
         </div>
        </div>

        {/* Mobile Nav Links (Inside same rounded container) */}
        {isMenuOpen && (
          <nav className="flex flex-col w-full mt-6 space-y-4 md:hidden">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={toggleMenu}
                className={`text-gray-700 hover:text-gray-900 transition text-base 
                  ${pathname === item.href ? 'font-semibold text-gray-900' : ''}`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/"
              onClick={toggleMenu}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl text-center font-medium shadow transition-colors duration-200 flex items-center justify-center"
            >
              <Image
                src="/icon.png"
                alt="KredPay Icon"
                width={24}
                height={24}
                className="mr-2"
              />
              Get KredPay
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}












// 'use client'
// import Link from 'next/link'
// import Image from 'next/image'
// import { usePathname } from 'next/navigation'
// import { useState } from 'react'
// import { Menu, X } from 'lucide-react'

// export default function Header() {
//   const pathname = usePathname()
//   const [isMenuOpen, setIsMenuOpen] = useState(false)

//   const navItems = [
//     { name: 'About KredPay', href: '/about' },
//     { name: 'Services', href: '/services' },
//     { name: 'Features', href: '/features' },
//     { name: 'Help Center', href: '/help' },
//   ]

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen)
//   }

//   return (
//     <>
//       {/* Main Header */}
//       <header className="w-full flex justify-center fixed top-8 z-50">
//         <div className={`w-full max-w-7xl bg-white/90 backdrop-blur-md border border-white/20 shadow-lg transition-all duration-300 ${
//           isMenuOpen ? 'rounded-3xl' : 'rounded-full'
//         }`}>
          
//           {/* Header Bar */}
//           <div className="flex items-center justify-between px-4 md:px-8 py-3">
//             {/* Left - Logo */}
//             <div className="flex items-center">
//               <Link href={'/'} className="flex items-center"> 
//                 <Image
//                   src="/load1.png"
//                   alt="KredPay Logo"
//                   width={120}
//                   height={32}
//                   className="md:w-[120px] md:h-[40px]"
//                 />
//               </Link>
//             </div>

//             {/* Center - Nav Links (Desktop only) */}
//             <nav className="hidden md:flex gap-8">
//               {navItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   href={item.href}
//                   className={`text-gray-700 hover:text-gray-900 transition text-sm 
//                     ${pathname === item.href ? 'font-semibold text-gray-900' : ''}`}
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </nav>

//             {/* Right - Desktop Button & Mobile Menu */}
//             <div className="flex items-center gap-3">
//               {/* Desktop Get KredPay Button */}
//               <Link
//                 href="/"
//                 className="hidden sm:flex bg-green-500 hover:bg-green-600 text-white px-4 md:px-5 py-2 rounded-full text-sm font-medium shadow transition-colors duration-200 items-center"
//               >
//                 <Image
//                   src="/icon.png"
//                   alt="KredPay Icon"
//                   width={24}
//                   height={24}
//                   className="mr-2 md:w-[30px] md:h-[30px]"
//                 />
//                 <span className="hidden md:inline">Get KredPay</span>
//               </Link>

//               {/* Mobile Get KredPay Button (Icon only) */}
//               <Link
//                 href="/"
//                 className="sm:hidden bg-green-500 hover:bg-green-600 text-white p-2 rounded-full shadow transition-colors duration-200"
//               >
//                 <Image
//                   src="/icon.png"
//                   alt="KredPay Icon"
//                   width={24}
//                   height={24}
//                 />
//               </Link>

//               {/* Mobile Menu Button */}
              // <button
              //   onClick={toggleMenu}
              //   className="md:hidden p-2 text-gray-700 hover:text-gray-900 transition-colors"
              //   aria-label="Toggle menu"
              // >
              //   {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              // </button>
//             </div>
//           </div>

//           {/* Mobile Navigation Menu - Inside the same container */}
          // {isMenuOpen && (
          //   <div className="md:hidden border-t border-white/20 px-6 py-4">
          //     <nav className="flex flex-col space-y-4">
          //       {navItems.map((item) => (
          //         <Link
          //           key={item.name}
          //           href={item.href}
          //           onClick={toggleMenu}
          //           className={`text-gray-700 hover:text-gray-900 transition text-base py-2
          //             ${pathname === item.href ? 'font-semibold text-gray-900' : ''}`}
          //         >
          //           {item.name}
          //         </Link>
          //       ))}
          //        <Link
          //       href="/"
          //       onClick={toggleMenu}
          //       className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl text-center font-medium shadow transition-colors duration-200 flex items-center justify-center mt-4"
          //     >
          //       <Image
          //         src="/icon.png"
          //         alt="KredPay Icon"
          //         width={24}
          //         height={24}
          //         className="mr-2"
          //       />
          //       Get KredPay
          //     </Link>
          //     </nav>
          //   </div>
          // )}
//         </div>
//       </header>
//     </>
//   )
// }