function Stats() {
  const stats = [
    { number: "1000+", title: "Students" },
    { number: "20+", title: "Expert Faculty" },
    { number: "95%", title: "Success Rate" },
    { number: "8+", title: "Years Experience" },
  ];

  return (
    <section className="bg-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="text-center bg-slate-800 rounded-3xl p-10 hover:bg-yellow-400 hover:text-black transition duration-300 shadow-xl"
            >
              <h2 className="text-5xl font-extrabold text-yellow-400 hover:text-black">
                {item.number}
              </h2>

              <p className="mt-4 text-xl font-semibold">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;