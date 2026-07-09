function Hero() {
  return (
    <section
      id="home"
      className="pt-32 min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-yellow-400 font-bold tracking-widest mb-4">
            NEW BATCH STARTS FROM JULY 01
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Vision Coaching Classes
          </h1>

          <p className="mt-5 text-xl text-gray-300">
            The 1st institute in Katni to offer all streams with Spoken English Course.
          </p>

          <p className="mt-4 text-gray-400">
            Commerce, Arts, Science, Maths and Spoken English — all streams,
            one destination, complete success.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="tel:9669940664" className="bg-yellow-400 text-black px-7 py-3 rounded-full font-bold">
              Call: 9669940664
            </a>

            <a href="https://wa.me/919669940664" target="_blank" className="border border-yellow-400 text-yellow-400 px-7 py-3 rounded-full font-bold">
              WhatsApp
            </a>
          </div>
        </div>

        <div className="bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-3xl font-bold text-yellow-400 mb-6">
            Your Vision, Our Mission
          </h2>

          <div className="space-y-4">
            <div className="bg-white text-slate-950 p-5 rounded-2xl">
              <h3 className="font-bold text-xl">Admissions Open</h3>
              <p className="text-gray-600">Join today and start your success journey.</p>
            </div>

            <div className="bg-yellow-400 text-slate-950 p-5 rounded-2xl">
              <h3 className="font-bold text-xl">Spoken English Course</h3>
              <p>Speak confidently. Succeed globally.</p>
            </div>

            <div className="bg-white text-slate-950 p-5 rounded-2xl">
              <h3 className="font-bold text-xl">Complete Syllabus Coverage</h3>
              <p className="text-gray-600">Regular tests, doubt clearing and result-focused teaching.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;