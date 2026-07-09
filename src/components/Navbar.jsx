function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/90 backdrop-blur border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-3xl font-bold">
          <span className="text-yellow-400">Vision</span>{" "}
          <span className="text-white">Coaching</span>
        </h1>

        <ul className="hidden md:flex gap-8 text-white font-medium">
          <li><a href="#home" className="hover:text-yellow-400">Home</a></li>
          <li><a href="#courses" className="hover:text-yellow-400">Courses</a></li>
          <li><a href="#features" className="hover:text-yellow-400">Why Us</a></li>
          <li><a href="#contact" className="hover:text-yellow-400">Contact</a></li>
        </ul>

        <a
          href="tel:9669940664"
          className="bg-yellow-400 px-5 py-2 rounded-full font-bold text-black hover:bg-yellow-300 transition"
        >
          Call Now
        </a>

      </div>
    </nav>
  );
}

export default Navbar;