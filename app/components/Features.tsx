import { PlayIcon, DevicePhoneMobileIcon, UserGroupIcon } from "@heroicons/react/24/outline";

export default function Features() {
  return (
    <section id="features" className="bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Our Features</h2>
        <p className="text-gray-400 mb-12">Simple & Transparent.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 p-6 rounded-lg text-center">
            <PlayIcon className="w-12 h-12 text-red-600 mx-auto mb-4" />
           <h3 className="text-xl font-semibold mb-2">Unlimited Streaming</h3>
            <p className="text-gray-400 text-sm">
              Watch unlimited movies and TV shows anytime, anywhere.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg text-center">
            <DevicePhoneMobileIcon className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Watch on Any Device</h3>
            <p className="text-gray-400 text-sm">
              Stream on your phone, tablet, laptop, and TV without limits.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg text-center">
            <UserGroupIcon className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">For the Whole Family</h3>
            <p className="text-gray-400 text-sm">
              Create profiles for kids and family-friendly entertainment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
