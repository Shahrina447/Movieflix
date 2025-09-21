
export default function Hero() {
  return (
    <section
      className="relative h-screen bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/hero.png')" }}
    >
      
      <div className="absolute inset-0 bg-black/70" />

      <header className="relative z-10 flex justify-between items-center px-6 py-4">
 
  <h1 className="text-red-600 text-3xl font-extrabold tracking-wide">
    MOVIEFLIX
  </h1>
        <button className="bg-red-600 px-4 py-2 rounded font-medium hover:bg-red-700">
          Sign In
        </button>
      </header>

    
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Unlimited Thrilled movies, 
       <p  className="text-4xl  mb-4">
           Comedy shows,action and more
        </p> 
        </h1>
        <p className="text-lg md:text-xl mb-6">
  Affordable plans starting from just Rs 500.
</p>
<p className="text-xl md:text-xl mb-8">
  Join now and enjoy endless entertainment tailored for you.
</p>

      
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl">
         
        <input
  type="email"
  placeholder="Email address"
  className="flex-1 px-4 py-3 rounded bg-transparent border border-white text-white placeholder-gray-300 "
/>

          <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded font-semibold ">
            Get Started 
          </button>
        </div>
      </div>
    </section>
  );
}
