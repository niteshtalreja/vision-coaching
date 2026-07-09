function Highlights() {
  const highlights = [
    {
      icon: "🎯",
      title: "All Streams Available",
      desc: "Commerce, Arts, Science and Maths under one roof.",
    },
    {
      icon: "🗣️",
      title: "Spoken English Course",
      desc: "Improve communication and speak with confidence.",
    },
    {
      icon: "📝",
      title: "Weekly Test Series",
      desc: "Regular tests to track progress and improve results.",
    },
    {
      icon: "💡",
      title: "Doubt Solving Classes",
      desc: "Special sessions to clear concepts and doubts.",
    },
    {
      icon: "📚",
      title: "Quality Study Material",
      desc: "Easy notes and focused learning resources.",
    },
    {
      icon: "🏆",
      title: "Result Oriented Teaching",
      desc: "Focused preparation for better academic performance.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-950 via-slate-950 to-purple-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-yellow-400 font-bold tracking-widest">
            OUR HIGHLIGHTS
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
            Learn Better, Score Better
          </h2>

          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Vision Coaching Classes provides complete academic support with modern learning methods.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 border border-white/10 rounded-3xl p-8 hover:bg-yellow-400 hover:text-slate-950 transition duration-300 hover:-translate-y-2 shadow-xl"
            >
              <div className="text-5xl mb-5">{item.icon}</div>

              <h3 className="text-2xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-300 group-hover:text-slate-950">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Highlights;