import { FiZap, FiTarget, FiHeart, FiUsers } from 'react-icons/fi'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark via-dark-lighter to-dark py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            <span className="gradient-text">About AI Insider</span>
          </h1>
          <p className="text-xl text-gray-400">
            We're on a mission to make AI accessible, understandable, and exciting for Gen Z.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-invert max-w-none">
          <h2 className="text-3xl font-bold text-white mb-6">Who We Are</h2>
          <p className="text-gray-300 text-lg mb-8">
            AI Insider is a Gen Z-focused blog dedicated to breaking down the latest in artificial intelligence.
            We skip the corporate jargon and technical mumbo-jumbo to give you real, actionable insights about
            AI tools, trends, and what it all means for our generation.
          </p>

          <h2 className="text-3xl font-bold text-white mb-6 mt-12">Why We Started This</h2>
          <p className="text-gray-300 text-lg mb-8">
            Let's be real: most AI content out there is either too technical (looking at you, research papers)
            or too dumbed down. We wanted to create a space where Gen Z could learn about AI in a way that
            actually makes sense and is, dare we say, entertaining.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
              <FiZap className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Our Mission</h3>
              <p className="text-gray-400">
                Make AI education accessible, engaging, and relevant for Gen Z. No gatekeeping, no pretension.
              </p>
            </div>

            <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
              <FiTarget className="w-8 h-8 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Our Vision</h3>
              <p className="text-gray-400">
                Empower our generation to understand and leverage AI to build the future we want to see.
              </p>
            </div>

            <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
              <FiHeart className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Our Values</h3>
              <p className="text-gray-400">
                Authenticity, accessibility, and critical thinking. We celebrate AI's potential while
                acknowledging its challenges.
              </p>
            </div>

            <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6">
              <FiUsers className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Our Community</h3>
              <p className="text-gray-400">
                A diverse group of AI enthusiasts, skeptics, creators, and learners all figuring out
                this AI revolution together.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-6 mt-12">What We Cover</h2>
          <ul className="text-gray-300 text-lg space-y-3 mb-8 ml-6">
            <li>Latest AI tools and how to actually use them</li>
            <li>ChatGPT tips, tricks, and updates</li>
            <li>AI art and creative applications</li>
            <li>The impact of AI on jobs, education, and society</li>
            <li>Honest reviews and real-world testing</li>
            <li>The ethics and dark side of AI (because someone needs to talk about it)</li>
          </ul>

          <h2 className="text-3xl font-bold text-white mb-6 mt-12">Our Approach</h2>
          <p className="text-gray-300 text-lg mb-4">
            We write like we talk. No unnecessary formality. No pretending to be experts at everything.
            Just real people exploring AI and sharing what we learn along the way.
          </p>
          <p className="text-gray-300 text-lg mb-8">
            When we test something, we actually test it. When we say something is overhyped, we back it up.
            And when we're wrong? We'll admit it.
          </p>

          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white text-center my-12">
            <h3 className="text-2xl font-bold mb-4">Join Our Community</h3>
            <p className="text-lg mb-6">
              Follow us on social media for daily AI updates, memes, and honest discussions about
              where this whole AI thing is heading.
            </p>
            <p className="text-sm opacity-90">
              Because the future of AI is too important to leave to the suits.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-white mb-6 mt-12">The Team</h2>
          <p className="text-gray-300 text-lg mb-8">
            We're a collective of Gen Z writers, developers, designers, and AI enthusiasts who are
            equally excited and terrified about the AI revolution. We come from different backgrounds,
            but we share a common goal: making sense of AI for our generation.
          </p>

          <p className="text-gray-300 text-lg">
            Want to contribute? Have feedback? Think we're completely wrong about something?
            We'd love to hear from you. Check out our <a href="/contact" className="text-primary hover:text-secondary transition-colors">contact page</a>.
          </p>
        </div>
      </section>
    </div>
  )
}
