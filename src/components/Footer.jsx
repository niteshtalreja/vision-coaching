function Footer() {
  return (
    <>
      <footer className="bg-slate-950 text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-3xl font-bold">
              <span className="text-yellow-400">Vision</span> Coaching
            </h2>
            <p className="text-gray-400 mt-4">
              Your Vision, Our Mission. Complete coaching for all streams with Spoken English.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-4 text-yellow-400">Quick Links</h3>
            <div className="space-y-2 text-gray-300">
              <p><a href="#home">Home</a></p>
              <p><a href="#courses">Courses</a></p>
              <p><a href="#features">Why Us</a></p>
              <p><a href="#contact">Contact</a></p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-4 text-yellow-400">Contact</h3>
            <p className="text-gray-300">📞 9669940664</p>
            <p className="text-gray-300 mt-2">📍 Shastri Colony, Katni</p>
          </div>
        </div>

        <div className="text-center text-gray-500 py-5 border-t border-white/10">
          © 2026 Vision Coaching Classes. Designed by Nitesh Talreja.
        </div>
      </footer>

      <a
        href="https://wa.me/919669940664"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-4 rounded-full shadow-xl font-bold z-50"
      >
        WhatsApp
      </a>

      <a
        href="tel:9669940664"
        className="fixed bottom-24 right-6 bg-yellow-400 text-black px-5 py-4 rounded-full shadow-xl font-bold z-50"
      >
        Call
      </a>
    </>
  );
}

export default Footer;