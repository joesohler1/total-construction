export default function Services() {
  const services = [
    {
      title: "CUSTOM HOME CONSTRUCTION",
      icon: (
        <svg className="w-10 h-10 text-black" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/>
        </svg>
      ),
      description: "Build your dream home from the ground up",
      features: ["New Home Construction", "Custom Floor Plans", "Energy Efficient Design", "Smart Home Integration"]
    },
    {
      title: "KITCHEN REMODELING",
      icon: (
        <svg className="w-10 h-10 text-black" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M18,20H6V4H18V20Z"/>
        </svg>
      ),
      description: "Transform the heart of your home",
      features: ["Custom Cabinetry", "Countertop Installation", "Appliance Integration", "Open Concept Design"]
    },
    {
      title: "BATHROOM RENOVATION",
      icon: (
        <svg className="w-10 h-10 text-black" fill="currentColor" viewBox="0 0 24 24">
          <path d="M2,5V3H4V5H5V7H3V5H2M6,3H18V5H20V17H18V19H16V17H8V19H6V17H4V7H6V3M8,7V15H16V7H8Z"/>
        </svg>
      ),
      description: "Create your personal spa retreat",
      features: ["Master Bath Suites", "Walk-in Showers", "Custom Vanities", "Heated Flooring"]
    },
    {
      title: "HOME ADDITIONS",
      icon: (
        <svg className="w-10 h-10 text-black" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12,3L2,12H5V20H9V12H15V20H19V12H22L12,3M12,5.7L17,10V18H17V10H15V18H9V10H7V18H7V10L12,5.7Z"/>
        </svg>
      ),
      description: "Expand your living space seamlessly",
      features: ["Second Story Additions", "In-Law Suites", "Sunrooms & Porches", "Garage Conversions"]
    },
    {
      title: "BASEMENT FINISHING",
      icon: (
        <svg className="w-10 h-10 text-black" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21,8V7L12,2L3,7V8H4V18H2V20H22V18H20V8H21M18,18H15V10H18V18M13,18H11V10H13V18M9,18H6V10H9V18Z"/>
        </svg>
      ),
      description: "Unlock your home's hidden potential",
      features: ["Recreation Rooms", "Home Theaters", "Guest Bedrooms", "Home Offices"]
    },
    {
      title: "OUTDOOR LIVING",
      icon: (
        <svg className="w-10 h-10 text-black" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,19H5V5H19V19M17,12H15V17H17V12M13,7H11V17H13V7M9,10H7V17H9V10Z"/>
        </svg>
      ),
      description: "Extend your living space outdoors",
      features: ["Deck Construction", "Patio Installation", "Outdoor Kitchens", "Fire Pit Areas"]
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black p-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black tracking-wider text-white mb-6">
            OUR SERVICES
          </h1>
          <p className="text-xl text-gray-400 font-medium max-w-3xl mx-auto">
            Specializing in residential construction and home renovation projects that enhance your family's living experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg p-8 shadow-2xl hover:scale-105 transition-all duration-300">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-gray-400 to-white rounded-lg mx-auto mb-4 flex items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-black text-white tracking-wide mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-400 font-medium">
                  {service.description}
                </p>
              </div>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-gradient-to-r from-gray-400 to-white rounded-full mr-3 flex-shrink-0"></span>
                    <span className="font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg p-12 shadow-2xl mb-16">
          <h2 className="text-4xl font-black text-center text-white mb-12 tracking-wider">
            OUR PROCESS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-white rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-black text-black">1</span>
              </div>
              <h4 className="text-lg font-black text-white mb-2">CONSULTATION</h4>
              <p className="text-gray-400 font-medium">Initial meeting to discuss your vision and requirements</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-white rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-black text-black">2</span>
              </div>
              <h4 className="text-lg font-black text-white mb-2">DESIGN & PLANNING</h4>
              <p className="text-gray-400 font-medium">Detailed plans, permits, and project timeline</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-white rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-black text-black">3</span>
              </div>
              <h4 className="text-lg font-black text-white mb-2">CONSTRUCTION</h4>
              <p className="text-gray-400 font-medium">Expert execution with regular progress updates</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-white rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-black text-black">4</span>
              </div>
              <h4 className="text-lg font-black text-white mb-2">COMPLETION</h4>
              <p className="text-gray-400 font-medium">Final walkthrough and project handover</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-3xl font-black text-white mb-6 tracking-wider">
            READY TO GET STARTED?
          </h3>
          <p className="text-lg text-gray-400 mb-8 font-medium">
            Contact us today for a free consultation and detailed quote.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-black py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-lg tracking-wide shadow-2xl"
          >
            REQUEST CONSULTATION
          </a>
        </div>
      </div>
    </main>
  );
}