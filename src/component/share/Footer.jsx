import React from 'react'

function Footer() {
  return (
    <footer className="text-gray-600 body-font bg-gray-50">
      <div className="container px-5 py-24 mx-auto flex md:items-center lg:items-start md:flex-row flex-col flex-wrap">
        
        {/* --- LEFT SIDE: LOGO & SHORT BIO --- */}
        <div className="w-64 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left">
          <a className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            <span className="ml-3 text-xl">PORTFOLIO</span>
          </a>
          <p className="mt-2 text-sm text-gray-500">
            Creating beautiful and functional digital experiences. Let's build something amazing together.
          </p>
        </div>

        {/* --- RIGHT SIDE: LINKS COLUMNS --- */}
        <div className="flex-grow flex flex-wrap md:pl-20 -mb-10 md:mt-0 mt-10 md:text-left text-center">
          
          {/* Column 1: MENU */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">MENU</h2>
            <nav className="list-none mb-10">
              <li><a href="#home" className="text-gray-600 hover:text-gray-800 cursor-pointer">Home</a></li>
              <li><a href="#about" className="text-gray-600 hover:text-gray-800 cursor-pointer">About Me</a></li>
              <li><a href="#blog" className="text-gray-600 hover:text-gray-800 cursor-pointer">My Blog</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-gray-800 cursor-pointer">Contact</a></li>
            </nav>
          </div>

          {/* Column 2: SERVICES */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">SERVICES</h2>
            <nav className="list-none mb-10">
              <li><a className="text-gray-600 hover:text-gray-800">Web Development</a></li>
              <li><a className="text-gray-600 hover:text-gray-800">UI/UX Design</a></li>
              <li><a className="text-gray-600 hover:text-gray-800">App Development</a></li>
              <li><a className="text-gray-600 hover:text-gray-800">SEO Optimization</a></li>
            </nav>
          </div>

          {/* Column 3: PROJECTS */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">PROJECTS</h2>
            <nav className="list-none mb-10">
              <li><a className="text-gray-600 hover:text-gray-800">E-commerce App</a></li>
              <li><a className="text-gray-600 hover:text-gray-800">Portfolio Website</a></li>
              <li><a className="text-gray-600 hover:text-gray-800">Social Media Tool</a></li>
              <li><a className="text-gray-600 hover:text-gray-800">Landing Pages</a></li>
            </nav>
          </div>

          {/* Column 4: SOCIALS */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">CONNECT</h2>
            <nav className="list-none mb-10">
              <li><a className="text-gray-600 hover:text-gray-800">LinkedIn</a></li>
              <li><a className="text-gray-600 hover:text-gray-800">GitHub</a></li>
              <li><a className="text-gray-600 hover:text-gray-800">Twitter (X)</a></li>
              <li><a className="text-gray-600 hover:text-gray-800">Instagram</a></li>
            </nav>
          </div>

        </div>
      </div>

      {/* --- BOTTOM BAR: COPYRIGHT & ICONS --- */}
      <div className="bg-gray-100">
        <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row">
          <p className="text-gray-500 text-sm text-center sm:text-left">© 2024 Portfolio —
            <a href="https://twitter.com/knyttneve" rel="noopener noreferrer" className="text-gray-600 ml-1" target="_blank">@YourName</a>
          </p>
          <span className="inline-flex sm:ml-auto sm:mt-0 mt-2 justify-center sm:justify-start">
            <a className="text-gray-500 hover:text-indigo-500">
              <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
              </svg>
            </a>
            <a className="ml-3 text-gray-500 hover:text-indigo-500">
              <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
              </svg>
            </a>
            <a className="ml-3 text-gray-500 hover:text-indigo-500">
              <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
              </svg>
            </a>
            <a className="ml-3 text-gray-500 hover:text-indigo-500">
              <svg fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0" className="w-5 h-5" viewBox="0 0 24 24">
                <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                <circle cx="4" cy="4" r="2" stroke="none"></circle>
              </svg>
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer