"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import logo from "@/public/img/navlogo.png";
import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { SidebarTrigger } from "@/components/ui/sidebar";
import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export const Navbar = () => {


    const { setTheme } = useTheme()


    return (

        <nav className="bg-[linear-gradient(105.18deg,_#1E3C72_-2.04%,_#2A5298_107.42%)] w-full h-[71px] mt-[21px] bg-[var(--background)] text-[var(--foreground)] shadow-sm">
            <div className=" hover:bg-[linear-gradient(105.18deg,_#2A5298_-2.04%,_#1E3C72_107.42%)] max-w-7xl mx-auto h-full flex items-center justify-between px-6">
                <div className='flex mx-2 items-center gap-2'>
                    <SidebarTrigger />
                    <Image src={logo} className='w-[29px]' alt="Logo" />
                    <h1 className="font-['Porter_Sans_Block'] font-normal text-[20px] leading-[24px] tracking-[0px] align-middle">
                        Worz
                    </h1>
                </div>
                <div>
                    <ul className="flex gap-10">
                        <li>
                            <Link href="/">Home</Link>
                        </li>
                        <li>
                            <Link href="/advertise">Advertise</Link>
                        </li>
                        <li>
                            <Link href="/support">Support</Link>
                        </li>
                        <li>
                            <Link href="/contact">Contact</Link>
                        </li>
                    </ul>
                </div>
                <div className='flex items-center gap-2'>
                    <button
                        className="
    w-[150px]          /* width: 150px */
    h-[50px]           /* height: 50px */
    rounded-[50px]     /* border-radius: 50px */
            bg-[linear-gradient(105.18deg,_#1E3C72_-2.04%,_#2A5298_107.42%)]
    top-[21px]         /* top: 21px */
    left-[1437px]      /* left: 1437px */
    opacity-100        /* fully opaque */
    border border-white /* white border */
    bg-blue-500        /* background color */
    text-white         /* text color */
    hover:opacity-80   /* hover effect */
    flex items-center justify-center  /* center text */
  "
                    >
                        Get Started
                    </button>
                    <SignedOut>
                        <SignInButton />
                        <SignUpButton>
                            <button className="bg-[#6c47ff] text-ceramic-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                                Sign Up
                            </button>
                        </SignUpButton>
                    </SignedOut>
                    <SignedIn>
                        <UserButton />
                    </SignedIn>


                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="icon">
                                <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                                <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                                <span className="sr-only">Toggle theme</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setTheme("light")}>
                                Light
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setTheme("dark")}>
                                Dark
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setTheme("system")}>
                                System
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

            </div>
        </nav>
    );
};
