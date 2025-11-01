'use client'

import { useState } from 'react'
import { FiMail, FiUser, FiMessageSquare, FiSend } from 'react-icons/fi'
import { FaTwitter, FaInstagram, FaTiktok, FaDiscord } from 'react-icons/fa'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would integrate with your email service or backend
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark via-dark-lighter to-dark py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            <span className="gradient-text">Let's Connect</span>
          </h1>
          <p className="text-xl text-gray-400">
            Got questions? Feedback? Or just want to chat about AI? We're all ears.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
            {submitted ? (
              <div className="bg-green-500/20 border border-green-500 rounded-lg p-6 text-green-400">
                <p className="font-semibold mb-2">Thanks for reaching out!</p>
                <p className="text-sm">We'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-400 mb-2">
                    Your Name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-dark-lighter border border-gray-800 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="Alex Chen"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-400 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-dark-lighter border border-gray-800 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="alex@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-400 mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <FiMessageSquare className="absolute left-4 top-4 text-gray-400" />
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full pl-12 pr-4 py-3 bg-dark-lighter border border-gray-800 rounded-lg text-white focus:outline-none focus:border-primary transition-colors resize-none"
                      placeholder="What's on your mind?"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary text-white px-6 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <FiSend />
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Other Ways to Connect</h2>

            <div className="space-y-6">
              <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
                <h3 className="text-white font-semibold mb-4">Follow Us on Social Media</h3>
                <div className="flex space-x-4">
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-dark border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors"
                  >
                    <FaTwitter className="w-5 h-5" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-dark border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-secondary hover:border-secondary transition-colors"
                  >
                    <FaInstagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-dark border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors"
                  >
                    <FaTiktok className="w-5 h-5" />
                  </a>
                  <a
                    href="https://discord.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-dark border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors"
                  >
                    <FaDiscord className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
                <h3 className="text-white font-semibold mb-2">For Collaborations</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Want to collaborate on content, guest post, or partner with us?
                </p>
                <a href="mailto:collabs@aiinsider.com" className="text-primary hover:text-secondary transition-colors">
                  collabs@aiinsider.com
                </a>
              </div>

              <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
                <h3 className="text-white font-semibold mb-2">For Press & Media</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Media inquiries and press requests
                </p>
                <a href="mailto:press@aiinsider.com" className="text-primary hover:text-secondary transition-colors">
                  press@aiinsider.com
                </a>
              </div>

              <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 text-white">
                <h3 className="font-semibold mb-2">Join Our Newsletter</h3>
                <p className="text-sm mb-4 opacity-90">
                  Get the latest AI insights delivered to your inbox weekly.
                </p>
                <a href="/" className="text-sm underline hover:no-underline">
                  Subscribe Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Can I write for AI Insider?</h3>
            <p className="text-gray-400 text-sm">
              Absolutely! We're always looking for fresh voices. Send us a pitch or writing sample through
              the contact form above.
            </p>
          </div>
          <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Do you accept sponsored content?</h3>
            <p className="text-gray-400 text-sm">
              We're very selective about sponsorships and always disclose them. If you have a product or
              service relevant to our audience, reach out to our collaborations email.
            </p>
          </div>
          <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How often do you publish?</h3>
            <p className="text-gray-400 text-sm">
              We publish new content 2-3 times per week. Subscribe to our newsletter to never miss an article!
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
