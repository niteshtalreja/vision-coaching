function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-yellow-400 font-bold tracking-widest">
            CONTACT US
          </p>

          <h2 className="text-5xl font-extrabold mt-3">
            Get Admission Today
          </h2>

          <p className="text-gray-400 mt-4">
            Contact us for admissions, counselling and course details.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Side */}

          <div className="space-y-6">

            <div className="bg-slate-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-yellow-400">
                📞 Phone
              </h3>

              <p className="mt-2">
                +91 9669940664
              </p>
            </div>

            <div className="bg-slate-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-yellow-400">
                📍 Address
              </h3>

              <p className="mt-2">
                Near Satyanarayan Mandir,
                <br />
                Shastri Colony,
                <br />
                Dayaram Shastri Gali,
                Katni
              </p>
            </div>

            <div className="bg-slate-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-yellow-400">
                🕒 Timing
              </h3>

              <p className="mt-2">
                Monday - Saturday
                <br />
                8:00 AM – 8:00 PM
              </p>
            </div>

          </div>

          {/* Right Side */}

          <form className="bg-white rounded-3xl p-8 text-black space-y-5 shadow-xl">

            <h3 className="text-3xl font-bold">
              Send Enquiry
            </h3>

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-xl p-4"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border rounded-xl p-4"
            />

            <select
              className="w-full border rounded-xl p-4"
            >
              <option>Select Course</option>
              <option>Commerce</option>
              <option>Arts</option>
              <option>Science</option>
              <option>Maths</option>
              <option>Spoken English</option>
            </select>

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full border rounded-xl p-4"
            />

            <button
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-4 rounded-xl transition"
            >
              Submit Enquiry
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;