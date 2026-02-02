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
import Image from "next/image";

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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-primary/95 backdrop-blur-md border-b border-brand-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <Image src="/images/logo.png" alt="Logo" width={48} height={48} />
            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-lg leading-tight">
                Rehoboth KFK
              </h1>
              <p className="text-primary text-xs tracking-wider">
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
                        className="text-gray-300 hover:text-white hover:bg-brand-secondary/50 px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-1"
                      >
                        {item.name}
                        <ChevronDown className="w-4 h-4 transition-transform duration-200" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      className="w-64 bg-brand-primary border-brand-secondary p-2"
                    >
                      {item.items.map((subItem) => (
                        <DropdownMenuItem key={subItem.name} asChild>
                          <Link
                            href={subItem.href}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-brand-secondary/50 cursor-pointer transition-colors duration-200"
                          >
                            <div className="w-10 h-10 bg-linear-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center shrink-0">
                              <subItem.icon className="w-5 h-5 text-primary" />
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
                      className="text-gray-300 hover:text-white hover:bg-brand-secondary px-4 py-2 rounded-lg transition-all duration-300"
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
              <Button className="bg-primary hover:bg-primary-light text-brand-primary font-semibold px-6 py-2 rounded-lg shadow-lg hover:shadow-primary/30 transition-all duration-300">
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
                className="text-white hover:bg-brand-secondary"
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-80 bg-brand-primary border-brand-secondary p-0"
            >
              <SheetHeader className="p-6 border-b border-brand-secondary">
                <SheetTitle className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-linear-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center">
                    <span className="text-brand-primary font-bold">R</span>
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-lg">
                      Rehoboth KFK
                    </h2>
                    <p className="text-primary text-xs">Motors & Trading</p>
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
                            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-brand-secondary transition-colors duration-200"
                          >
                            <subItem.icon className="w-5 h-5 text-primary" />
                            <span className="text-white">{subItem.name}</span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center px-4 py-3 rounded-lg hover:bg-brand-secondary text-white transition-colors duration-200"
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="pt-4 px-4">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-primary hover:bg-primary-light text-brand-primary font-semibold">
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
