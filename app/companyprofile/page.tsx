'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArrowLeft, ExternalLink, MapPin, Users, Share2, Globe, Briefcase } from 'lucide-react';

export default function CompanyProfile() {
  const teamMembers = [
    { name: 'Celestin Gardinier', role: 'CEO & Founder', initials: 'CG' },
    { name: 'Reynaud Colbert', role: 'CTO', initials: 'RC' },
    { name: 'Arienne Lyon', role: 'Managing Director', initials: 'AL' },
    { name: 'Bernard Alexander', role: 'Managing Director', initials: 'BA' },
    { name: 'Christine Jinson', role: 'Managing Director', initials: 'CJ' },
  ];

  const benefits = [
    { title: 'Full Healthcare', desc: 'We believe in thriving companies and that starts with a healthy team being both healthy and happy.' },
    { title: 'Unlimited Vacation', desc: 'We believe you should have a flexible schedule that makes space for family, wellness, and fun.' },
    { title: 'Skill Development', desc: 'We believe in always learning and developing up your skills. Whether it is a conference or education course.' },
    { title: 'Team Summits', desc: 'Every 6 months we have a full team summit where we all come together for a few days.' },
    { title: 'Remote Working', desc: 'You know how you perform your best. Work from home, coffee shop or anywhere which you feel the best.' },
    { title: 'Commuter Benefits', desc: 'We are grateful for all the time and energy each team member puts into getting to work every day.' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <div className="flex-1">
        {/* Top Navigation */}
        <section className="bg-white border-b border-gray-200 py-4 sm:py-6 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <Link href="/searchjob" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 text-sm">
              <ArrowLeft size={18} />
              Back to Search
            </Link>
            <p className="text-xs sm:text-sm text-gray-500">
              Home / Companies / Name / Social Media Assistant / Job details
            </p>
          </div>
        </section>

        {/* Company Header */}
        <section className="bg-white border-b border-gray-200 py-6 sm:py-8 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="bg-red-500 w-20 h-20 sm:w-24 sm:h-24 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold text-3xl">
                T
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                      Name of company
                    </h1>
                    <p className="text-blue-600 text-sm sm:text-base mb-4 hover:underline cursor-pointer">
                      www.nameofthecompany.com
                    </p>
                  </div>
                  <Button variant="outline" className="text-blue-600 border-blue-600 whitespace-nowrap">
                    30 Jobs
                  </Button>
                </div>

                {/* Company Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-sm">
                  <div>
                    <p className="text-gray-600">Founded</p>
                    <p className="font-semibold text-gray-900">July 31, 2011</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Employees</p>
                    <p className="font-semibold text-gray-900">4000+</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Location</p>
                    <p className="font-semibold text-gray-900">20 countries</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Industry</p>
                    <p className="font-semibold text-gray-900">Payment Gateway</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8 sm:py-12 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Company Profile */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Company Profile</h2>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base mb-4">
                  Stripe is a software platform for starting and running internet businesses. Millions of businesses rely on our software tools to accept payments, expand globally, and manage their businesses online. Stripe has been at the forefront of expanding internet commerce, creating the latest platforms from marketplaces to mobile commerce sites.
                </p>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  We believe that growing the GDP of the internet is a problem rooted in economics and design not finance. Stripe is built for developers, makers, and creators. We work from designing highly scalable systems to developing advanced machine learning algorithms.
                </p>
              </div>

              {/* Tech Stack */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Tech stack</h2>
                <p className="text-gray-600 text-sm mb-6">Learn about the technology and tools that Stripe uses.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { name: 'HTML 5', badge: 'HTML5' },
                    { name: 'CSS 3', badge: 'CSS 3' },
                    { name: 'JavaScript', badge: 'JavaScript' },
                    { name: 'Ruby', badge: 'Ruby' },
                    { name: 'Motionpack', badge: 'Motionpack' },
                    { name: 'Frontend', badge: 'Frontend' },
                  ].map((tech) => (
                    <div key={tech.name} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-center">
                      <span className="text-yellow-500 font-bold">{tech.badge[0]}</span>
                      <span className="text-sm font-semibold text-gray-900 ml-2">{tech.badge}</span>
                    </div>
                  ))}
                </div>
                <Link href="#" className="text-blue-600 hover:underline text-sm mt-4 inline-block">
                  View tech stack →
                </Link>
              </div>

              {/* Contact & Locations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Contact */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Contact</h3>
                  <div className="space-y-3">
                    <Link href="#" className="flex items-center gap-2 text-blue-600 hover:underline text-sm">
                      <Globe size={18} />
                      twitter.com/stripe
                    </Link>
                    <Link href="#" className="flex items-center gap-2 text-blue-600 hover:underline text-sm">
                      <Globe size={18} />
                      facebook.com/stripeIO
                    </Link>
                    <Link href="#" className="flex items-center gap-2 text-blue-600 hover:underline text-sm">
                      <Globe size={18} />
                      linkedin.com/company/stripe
                    </Link>
                  </div>
                </div>

                {/* Office Location */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Office Location</h3>
                  <p className="text-gray-600 text-sm mb-4">Stripe offices spread across 20 countries</p>
                  <div className="space-y-2">
                    {[
                      { country: 'United States', flag: '🇺🇸' },
                      { country: 'England', flag: '🇬🇧' },
                      { country: 'Japan', flag: '🇯🇵' },
                      { country: 'Australia', flag: '🇦🇺' },
                      { country: 'China', flag: '🇨🇳' },
                    ].map((loc) => (
                      <div key={loc.country} className="flex items-center gap-2 text-sm">
                        <span className="text-lg">{loc.flag}</span>
                        <span className="text-gray-900">{loc.country}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="#" className="text-blue-600 hover:underline text-sm mt-4 inline-block">
                    View countries →
                  </Link>
                </div>
              </div>

              {/* Gallery */}
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Gallery</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <img 
                    src="/company-office-1.jpg" 
                    alt="Company office space" 
                    className="h-40 sm:h-48 w-full object-cover rounded-lg"
                  />
                  <img 
                    src="/company-office-2.jpg" 
                    alt="Team meeting in conference room" 
                    className="h-40 sm:h-48 w-full object-cover rounded-lg"
                  />
                  <img 
                    src="/company-office-3.jpg" 
                    alt="Office lounge area" 
                    className="h-40 sm:h-48 w-full object-cover rounded-lg"
                  />
                  <img 
                    src="/company-office-4.jpg" 
                    alt="Team celebration event" 
                    className="h-40 sm:h-48 w-full object-cover rounded-lg"
                  />
                </div>
              </div>

              {/* Team */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">Team</h3>
                  <Link href="#" className="text-blue-600 hover:underline text-sm">
                    See all (47)
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {teamMembers.map((member) => (
                    <div key={member.name} className="text-center">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-2 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        {member.initials}
                      </div>
                      <p className="font-semibold text-gray-900 text-xs sm:text-sm">{member.name}</p>
                      <p className="text-gray-600 text-xs">{member.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Perks & Benefits */}
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">Perks & Benefits</h3>
                <p className="text-gray-700 text-sm mb-6">This job comes with several perks and benefits:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {benefits.map((benefit, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
                      <div className="text-2xl mb-3">
                        {idx === 0 && '💪'}
                        {idx === 1 && '✈️'}
                        {idx === 2 && '💻'}
                        {idx === 3 && '🏔️'}
                        {idx === 4 && '🏠'}
                        {idx === 5 && '🚇'}
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">{benefit.title}</h4>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{benefit.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 sticky top-20">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Company Info</h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Website</p>
                    <Link href="#" className="text-blue-600 hover:underline text-sm break-all">
                      www.stripe.com
                    </Link>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Founded</p>
                    <p className="text-gray-900 text-sm">July 31, 2011</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Company Size</p>
                    <p className="text-gray-900 text-sm">4000+ employees</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Headquarters</p>
                    <p className="text-gray-900 text-sm">San Francisco, USA</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Industry</p>
                    <p className="text-gray-900 text-sm">Payment Gateway</p>
                  </div>

                  <Link href="/searchjob">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4">
                      View Open Jobs
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
