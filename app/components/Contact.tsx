export default function Contact() {
    return (
      <section id="contact" className="py-20 px-6 bg-black text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to watch? Contact us</h2>
        <form className="max-w-lg mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-700 bg-gray-900 rounded px-4 py-2"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-700 bg-gray-900 rounded px-4 py-2"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border border-gray-700 bg-gray-900 rounded px-4 py-2 h-32"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-red-600 py-2 rounded font-semibold hover:bg-red-700"
          >
            Send
          </button>
        </form>
      </section>
    );
  }
  