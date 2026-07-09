function Features() {
  const features = [
    {
      icon: "👨‍🏫",
      title: "Experienced Faculties",
      desc: "Learn from qualified and experienced teachers.",
    },
    {
      icon: "📚",
      title: "Complete Syllabus",
      desc: "100% syllabus completion on time.",
    },
    {
      icon: "📝",
      title: "Regular Test Series",
      desc: "Weekly tests for better preparation.",
    },
    {
      icon: "💬",
      title: "Doubt Sessions",
      desc: "Dedicated doubt clearing classes.",
    },
    {
      icon: "🏆",
      title: "Best Results",
      desc: "Focused teaching for excellent results.",
    },
    {
      icon: "🗣️",
      title: "Spoken English",
      desc: "Build confidence in English communication.",
    },
  ];

  return (
    <section id="features" className="pt-32 pb-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Why Choose Us?
          </h2>

          <p className="text-gray-600 mt-3">
            Focused learning with expert guidance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >

              <div className="text-5xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;