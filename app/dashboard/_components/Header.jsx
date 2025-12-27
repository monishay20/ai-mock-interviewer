"use client"
import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'
import Link from "next/link";

function Header() {

  const path = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Questions", href: "/dashboard/questions" },
    { name: "Upgrade", href: "/dashboard/upgrade" },
    { name: "How it Works?", href: "/dashboard/how-it-works" },
  ];

  return (
    <div className='header w-screen flex px-20 items-center justify-between'>
      
      {/* Logo */}
      <Image src={'/logo.png'} width={130} height={100} alt='logo' />

      {/* Navigation */}
      <ul className="hidden md:flex gap-12">
        {navItems.map((item) => {
          const isActive = path === item.href;

          return (
            <li key={item.name}>
              <Link href={item.href}>
                <span
                  className={`relative text-white text-lg group hover:cursor-pointer
                    after:content-[''] after:absolute after:left-0 after:-bottom-[5px]
                    after:h-[2px] after:bg-white after:transition-all after:duration-300
                    ${isActive ? "after:w-full" : "after:w-0 group-hover:after:w-full"}`}
                >
                  {item.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Clerk Profile Button */}
      <UserButton />
    </div>
  )
}

export default Header
