export default function Plans() {
    return (
      <section id="plans" className="bg-black text-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Choose Your Plan</h2>
          <p className="text-gray-400 mb-12">Simple. Transparent.</p>
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  
           
            <div className="bg-gray-900 p-6 rounded text-center">
              <h3 className="text-xl font-semibold mb-2">Basic</h3>
              <p className="text-gray-400 mb-2">Access to core features</p>
              <p className="text-2xl font-bold mb-4">Rs 500 / month</p>
              <button className="w-full bg-red-600  hover:bg-red-700  py-2 rounded font-semibold">
                Choose Basic
              </button>
            </div>
  
            <div className="bg-gray-900 p-6 rounded text-center">
              <h3 className="text-xl font-semibold mb-2">Standard</h3>
              <p className="text-gray-400 mb-2">More features, HD content</p>
              <p className="text-2xl font-bold mb-4">Rs 1000 / month</p>
              <button className="w-full bg-red-600  hover:bg-red-700  py-2 rounded font-semibold">
                Choose Standard
              </button>
            </div>
  
         
            <div className="bg-gray-900 p-6 rounded text-center">
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <p className="text-gray-400 mb-2">Full features + Premium support</p>
              <p className="text-2xl font-bold mb-4">Rs 1500 / month</p>
              <button className="w-full bg-red-600 hover:bg-red-700  py-2 rounded font-semibold">
                Choose Pro
              </button>
            </div>
  
          </div>
        </div>
      </section>
    );
  }
  