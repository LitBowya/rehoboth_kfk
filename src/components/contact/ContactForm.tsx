"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+251 911 123 456", "+251 922 654 321"],
    action: "tel:+251911123456",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@rehobothkfk.com", "sales@rehobothkfk.com"],
    action: "mailto:info@rehobothkfk.com",
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["Bole Sub City, Addis Ababa", "Ethiopia"],
    action: null,
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon - Fri: 8:00 AM - 6:00 PM", "Sat: 8:00 AM - 2:00 PM"],
    action: null,
  },
];

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset after showing success message
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <SectionWrapper background="light">
      <div className="grid lg:grid-cols-5 gap-12">
        {/* Contact Info Cards */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <span className="inline-block px-4 py-2 bg-[#0a1628]/10 text-[#0a1628] rounded-full text-sm font-medium mb-4">
              Contact Information
            </span>
            <h2 className="text-3xl font-bold text-[#0a1628] mb-4">
              Let&apos;s Start a{" "}
              <span className="text-gradient">Conversation</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Whether you have a question about our products, services, or
              anything else, our team is ready to answer all your questions.
            </p>
          </div>

          <div className="space-y-4">
            {contactDetails.map((item) => (
              <Card
                key={item.title}
                className="border-0 shadow-md hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0a1628] to-[#1a2744] rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0a1628] mb-1">
                        {item.title}
                      </h4>
                      {item.details.map((detail, i) => (
                        <p key={i} className="text-gray-600 text-sm">
                          {item.action ? (
                            <a
                              href={item.action}
                              className="hover:text-[#d4af37] transition-colors"
                            >
                              {detail}
                            </a>
                          ) : (
                            detail
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-3">
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-[#0a1628] mb-6">
                Send us a Message
              </h3>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h4 className="text-2xl font-bold text-[#0a1628] mb-2">
                    Message Sent!
                  </h4>
                  <p className="text-gray-600">
                    Thank you for reaching out. We&apos;ll get back to you
                    within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-[#0a1628]">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        required
                        className="border-gray-200 focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-[#0a1628]">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        required
                        className="border-gray-200 focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[#0a1628]">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        required
                        className="border-gray-200 focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-[#0a1628]">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+251 911 123 456"
                        className="border-gray-200 focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-[#0a1628]">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      placeholder="How can we help you?"
                      required
                      className="border-gray-200 focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-[#0a1628]">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your inquiry..."
                      rows={5}
                      required
                      className="border-gray-200 focus:border-[#d4af37] focus:ring-[#d4af37]/20 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#d4af37] to-[#b8960c] hover:from-[#f4d03f] hover:to-[#d4af37] text-[#0a1628] font-semibold py-6 rounded-xl shadow-lg transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
}
