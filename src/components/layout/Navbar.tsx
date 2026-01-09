"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Car,
  Wrench,
  HardHat,
  Building2,
  Package,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet";

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Products",
    items: [
      {
        name: "Cars",
        href: "/cars",
        icon: Car,
        description: "Explore our vehicle collection",
      },
      {
        name: "Spare Parts",
        href: "/spare-parts",
        icon: Wrench,
        description: "Quality auto parts",
      },
      {
        name: "Equipment Rentals",
        href: "/equipment-rentals",
        icon: HardHat,
        description: "Construction equipment",
      },
    ],
  },
  {
    name: "Services",
    items: [
      {
        name: "Building & Construction",
        href: "/building-construction",
        icon: Building2,
        description: "Construction services",
      },
      {
        name: "General Trading",
        href: "/general-trading",
        icon: Package,
        description: "Trading capabilities",
      },
    ],
  },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a1628]/95 backdrop-blur-md border-b border-[#1a2744]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#b8960c] rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-[#d4af37]/30 transition-all duration-300">
              <span className="text-[#0a1628] font-bold text-xl">R</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-lg leading-tight">
                Rehoboth KFK
              </h1>
              <p className="text-[#d4af37] text-xs tracking-wider">
                Motors & Trading
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div key={item.name}>
                {item.items ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="text-gray-300 hover:text-white hover:bg-[#1a2744] px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-1"
                      >
                        {item.name}
                        <ChevronDown className="w-4 h-4 transition-transform duration-200" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      className="w-64 bg-[#0a1628] border-[#1a2744] p-2"
                    >
                      {item.items.map((subItem) => (
                        <DropdownMenuItem key={subItem.name} asChild>
                          <Link
                            href={subItem.href}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#1a2744] cursor-pointer transition-colors duration-200"
                          >
                            <div className="w-10 h-10 bg-gradient-to-br from-[#d4af37]/20 to-[#d4af37]/5 rounded-lg flex items-center justify-center flex-shrink-0">
                              <subItem.icon className="w-5 h-5 text-[#d4af37]" />
                            </div>
                            <div>
                              <span className="text-white font-medium block">
                                {subItem.name}
                              </span>
                              <span className="text-gray-400 text-sm">
                                {subItem.description}
                              </span>
                            </div>
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link href={item.href}>
                    <Button
                      variant="ghost"
                      className="text-gray-300 hover:text-white hover:bg-[#1a2744] px-4 py-2 rounded-lg transition-all duration-300"
                    >
                      {item.name}
                    </Button>
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link href="/contact">
              <Button className="bg-gradient-to-r from-[#d4af37] to-[#b8960c] hover:from-[#f4d03f] hover:to-[#d4af37] text-[#0a1628] font-semibold px-6 py-2 rounded-lg shadow-lg hover:shadow-[#d4af37]/30 transition-all duration-300">
                <Phone className="w-4 h-4 mr-2" />
                Get in Touch
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-[#1a2744]"
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-80 bg-[#0a1628] border-[#1a2744] p-0"
            >
              <SheetHeader className="p-6 border-b border-[#1a2744]">
                <SheetTitle className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#d4af37] to-[#b8960c] rounded-lg flex items-center justify-center">
                    <span className="text-[#0a1628] font-bold">R</span>
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-lg">
                      Rehoboth KFK
                    </h2>
                    <p className="text-[#d4af37] text-xs">Motors & Trading</p>
                  </div>
                </SheetTitle>
              </SheetHeader>
              <div className="py-6 px-4 space-y-2">
                {navigationItems.map((item) => (
                  <div key={item.name}>
                    {item.items ? (
                      <div className="space-y-1">
                        <p className="text-gray-400 text-sm font-medium px-4 py-2">
                          {item.name}
                        </p>
                        {item.items.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#1a2744] transition-colors duration-200"
                          >
                            <subItem.icon className="w-5 h-5 text-[#d4af37]" />
                            <span className="text-white">{subItem.name}</span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center px-4 py-3 rounded-lg hover:bg-[#1a2744] text-white transition-colors duration-200"
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="pt-4 px-4">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-[#d4af37] to-[#b8960c] hover:from-[#f4d03f] hover:to-[#d4af37] text-[#0a1628] font-semibold">
                      <Phone className="w-4 h-4 mr-2" />
                      Get in Touch
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
