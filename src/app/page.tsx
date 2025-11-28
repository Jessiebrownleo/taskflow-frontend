import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-animated relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-dots opacity-30"></div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>

      {/* Navigation */}
      <nav className="glass relative z-20 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <span className="text-3xl font-bold gradient-text" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                TaskFlow Pro
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <Link
                href="/login"
                className="text-gray-700 hover:text-indigo-600 font-semibold transition-colors duration-300"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="bg-gradient-primary text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Sign up free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-28">
            <div className="text-center animate-fade-in-up">
              <h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <span className="block text-white drop-shadow-lg">Manage your tasks</span>
                <span className="block gradient-text mt-2">like a Pro</span>
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-xl sm:text-2xl text-white font-semibold leading-relaxed" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5), 0 0 40px rgba(0,0,0,0.3)' }}>
                TaskFlow Pro helps you organize your projects, track deadlines, and collaborate with your team.
                Start for free and upgrade when you need more power.
              </p>
              <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/register"
                  className="btn-primary text-lg px-10 py-4 rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
                >
                  Get started free →
                </Link>
                <Link
                  href="/login"
                  className="glass px-10 py-4 rounded-2xl text-lg font-semibold text-gray-800 hover:scale-105 transition-all duration-300 hover:shadow-xl"
                >
                  View Demo
                </Link>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="mt-20 relative animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <div className="card-glass max-w-4xl mx-auto p-8">
                <div className="grid grid-cols-3 gap-6">
                  <div className="col-span-3 sm:col-span-1 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 transform hover:scale-105 transition-transform duration-300 hover:shadow-2xl">
                    <div className="text-white">
                      <div className="text-4xl font-bold mb-2">∞</div>
                      <div className="text-sm opacity-90">Unlimited Projects</div>
                    </div>
                  </div>
                  <div className="col-span-3 sm:col-span-1 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl p-6 transform hover:scale-105 transition-transform duration-300 hover:shadow-2xl">
                    <div className="text-white">
                      <div className="text-4xl font-bold mb-2">⚡</div>
                      <div className="text-sm opacity-90">Lightning Fast</div>
                    </div>
                  </div>
                  <div className="col-span-3 sm:col-span-1 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 transform hover:scale-105 transition-transform duration-300 hover:shadow-2xl">
                    <div className="text-white">
                      <div className="text-4xl font-bold mb-2">🎯</div>
                      <div className="text-sm opacity-90">Stay Organized</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2
              className="text-base text-white font-bold tracking-wide uppercase mb-4"
              style={{ letterSpacing: '0.1em', textShadow: '0 2px 10px rgba(0,0,0,0.4)' }}
            >
              Features
            </h2>
            <p className="text-4xl sm:text-5xl font-extrabold text-white drop-shadow-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Everything you need to stay organized
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Feature 1 */}
            <div className="card-glass group animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Task Management</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Create, organize, and track tasks effortlessly. Keep your projects moving forward with intuitive task management.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="card-glass group animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Due Dates & Labels <span className="text-sm bg-gradient-primary text-white px-2 py-1 rounded-lg">Pro</span></h3>
                  <p className="text-gray-600 leading-relaxed">
                    Never miss a deadline. Organize tasks with custom labels and set due dates to stay on track.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="card-glass group animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Unlimited Projects <span className="text-sm bg-gradient-primary text-white px-2 py-1 rounded-lg">Pro</span></h3>
                  <p className="text-gray-600 leading-relaxed">
                    Manage as many projects as you need. No limits on your creativity or productivity.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="card-glass group animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Team Collaboration</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Work together with your team. Share projects and assign tasks to get things done faster.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="card-glass p-12 animate-scale-in">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Ready to boost your productivity?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of users who are already managing their tasks like pros.
            </p>
            <Link
              href="/register"
              className="btn-primary text-lg px-12 py-4 rounded-2xl inline-block"
            >
              Start for free today
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
