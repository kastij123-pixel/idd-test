'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArrowLeft, Share2, ExternalLink, Heart, Users, MapPin, DollarSign, Calendar, Briefcase } from 'lucide-react';

export default function JobDescription() {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    jobTitle: '',
    linkedinUrl: '',
    portfolioUrl: '',
    additionalInfo: '',
  });

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <div className="flex-1">
        {/* Top Navigation */}
        <section className="bg-white border-b border-gray-200 py-4 sm:py-6 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <Link href="/searchjob" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 text-sm">
              <ArrowLeft size={18} />
              Back to Search
            </Link>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-xs sm:text-sm text-gray-500 mb-2">
                  Home / Companies / Name / Social Media Assistant / Job details
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Job Header */}
        <section className="bg-white border-b border-gray-200 py-6 sm:py-8 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              {/* Company Logo */}
              <div className="bg-red-500 w-16 h-16 sm:w-20 sm:h-20 rounded-lg flex items-center justify-center flex-shrink-0 text-white text-xl sm:text-2xl font-bold">
                T
              </div>

              {/* Job Info */}
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                  Direct Support Professional
                </h1>
                <p className="text-gray-600 text-sm sm:text-base mb-4">
                  Name of company • Canada, United States of America • Full-Time
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                  <Button variant="outline" className="border-gray-300 gap-2 flex-1 sm:flex-none">
                    <Share2 size={18} />
                    <span>Share</span>
                  </Button>
                  <Link href="/companyprofile" className="flex-1 sm:flex-none">
                    <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 gap-2 w-full">
                      <ExternalLink size={18} />
                      <span>View profile</span>
                    </Button>
                  </Link>
                  <Button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={`flex-1 sm:flex-none gap-2 ${
                      isFavorite
                        ? 'bg-red-500 hover:bg-red-600'
                        : 'bg-blue-600 hover:bg-blue-700'
                    } text-white`}
                  >
                    <Heart size={18} fill="currentColor" />
                    <span>{isFavorite ? 'Saved' : 'Save'}</span>
                  </Button>
                  <Button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white flex-1 sm:flex-none">
                    Apply
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8 sm:py-12 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Description</h2>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictumst sit amet. In arcu purus, vestibulum vitae aliquam non, blandit in orci. In vitro leo dignissim sed risus ut, consectetur ut lectus id facilisis lectus.
                </p>
              </div>

              {/* About this role */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">About this role</h2>
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 sm:p-6 rounded mb-4">
                  <p className="text-gray-700 text-sm sm:text-base">This role requires strong problem-solving skills and the ability to work in a fast-paced environment.</p>
                </div>
              </div>

              {/* Responsibilities */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Responsibilities</h2>
                <ul className="space-y-3">
                  {[
                    'Community engagement to ensure that is supported and actively represented online',
                    'Focus on social media content development and publication',
                    'Marketing and strategy support',
                    'Stay on top of trending social media platforms',
                  ].map((resp, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-700 text-sm sm:text-base">
                      <span className="text-green-600 font-bold mt-1">✓</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Who You Are */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Who You Are</h2>
                <ul className="space-y-3">
                  {[
                    'You get energy from people and building the ideal work environment',
                    'You have a series for beautiful spaces and office experiences',
                    'You are a confident office manager ready for added responsibilities',
                    'You are detail-oriented and creative',
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-700 text-sm sm:text-base">
                      <span className="text-green-600 font-bold mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nice-To-Haves */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Nice-To-Haves</h2>
                <ul className="space-y-3">
                  {[
                    'Fluent in English',
                    'Project management skills',
                    'Copy editing skills',
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-700 text-sm sm:text-base">
                      <span className="text-green-600 font-bold mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Perks & Benefits */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Perks & Benefits</h2>
                <p className="text-gray-700 text-sm sm:text-base mb-6">This job comes with several perks and benefits:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { icon: 'heart', title: 'Full Healthcare', desc: 'We believe in thriving companies' },
                    { icon: 'plane', title: 'Unlimited Vacation', desc: 'Flexible schedule for family time' },
                    { icon: 'code', title: 'Skill Development', desc: 'Always learning opportunities' },
                    { icon: 'summit', title: 'Team Summits', desc: 'Regular team gatherings' },
                  ].map((benefit, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 p-4 rounded-lg">
                      <div className="text-2xl mb-2">
                        {benefit.icon === 'heart' && '❤️'}
                        {benefit.icon === 'plane' && '✈️'}
                        {benefit.icon === 'code' && '💻'}
                        {benefit.icon === 'summit' && '🏔️'}
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">{benefit.title}</h3>
                      <p className="text-gray-600 text-xs sm:text-sm">{benefit.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 sticky top-20">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Job Details</h3>

                <div className="space-y-6">
                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Posted On</p>
                    <p className="text-gray-900 text-sm sm:text-base">July 31, 2021</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Job Posted On</p>
                    <p className="text-gray-900 text-sm sm:text-base">July 1, 2021</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Salary</p>
                    <p className="text-gray-900 text-sm sm:text-base">75 - 85k USD</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Hourly Rate</p>
                    <p className="text-gray-900 text-sm sm:text-base">36 - 42</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Experience</p>
                    <p className="text-gray-900 text-sm sm:text-base">3-5 Years</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Level</p>
                    <p className="text-gray-900 text-sm sm:text-base">Mid-level</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1">Deployment</p>
                    <p className="text-gray-900 text-sm sm:text-base">Full-Time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Section */}
        <section className="py-8 sm:py-12 px-4 sm:px-6 bg-white border-t border-gray-200">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
              <div className="bg-red-500 w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                T
              </div>
              <div className="flex-1">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Name of company</h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-4">
                  Stripe is a technology company that builds economic infrastructure for the internet. Businesses of every size use our software to accept payments.
                </p>
                <Link href="/companyprofile">
                  <Button variant="outline" className="border-gray-300 gap-2 text-sm">
                    <span>Read more about Stripe</span>
                    <ExternalLink size={16} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* More Jobs */}
        <section className="py-8 sm:py-12 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">More Jobs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {['Nurse', 'Doctor', 'Therapist', 'Surgeon', 'Nurse', 'Doctor', 'Therapist', 'Surgeon'].map((title, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition-shadow">
                  <div className="bg-gray-200 w-12 h-12 rounded-lg mb-4 flex items-center justify-center">
                    <Users size={24} className="text-gray-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">{title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">100 available jobs →</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />

      {/* Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Social Media Assistant</h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  Normal • Paris, France • Full-Time
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 flex-shrink-0 ml-4"
              >
                <span className="text-2xl">×</span>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Submit your application</h3>
                <p className="text-sm text-gray-600 mb-6">
                  The following is required and will only be shared with Normal
                </p>
              </div>

              {/* Form */}
              <form className="space-y-5">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your fullname"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                  />
                </div>

                {/* Job Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current or previous job title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="What is your current or previous job title?"
                    value={formData.jobTitle}
                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                  />
                </div>

                {/* Links Section */}
                <div className="border-t pt-6">
                  <h4 className="font-bold text-gray-900 text-sm mb-4">LINKS</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn URL</label>
                      <input
                        type="url"
                        placeholder="Link to your LinkedIn URL"
                        value={formData.linkedinUrl}
                        onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Portfolio URL</label>
                      <input
                        type="url"
                        placeholder="Link to your portfolio URL"
                        value={formData.portfolioUrl}
                        onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="border-t pt-6">
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Additional Information</h4>
                  <textarea
                    placeholder="Add a cover letter or anything else you want to share"
                    value={formData.additionalInfo}
                    onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm resize-none"
                  />
                  <p className="text-xs text-gray-500 mt-2">Maximum 500 characters</p>
                </div>

                {/* Submit Button */}
                <div className="border-t pt-6 space-y-3">
                  <Button 
                    onClick={() => {
                      alert('Application submitted! Thank you for applying.');
                      setIsModalOpen(false);
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 font-semibold text-sm"
                  >
                    Submit Application
                  </Button>
                  <p className="text-xs text-gray-600 text-center">
                    By sending this request you can confirm that you accept our{' '}
                    <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and{' '}
                    <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
