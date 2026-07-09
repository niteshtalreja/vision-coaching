function Admission() {
  const steps = [
    "Contact us for course details",
    "Choose your stream or subject",
    "Attend counselling session",
    "Join the new batch",
  ];

  return (
    <section className="py-20 bg-white text-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-yellow-500 font-bold tracking-widest">ADMISSION PROCESS</p>
          <h2 className="text-4xl font-extrabold mt-3">Start Your Learning Journey</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="bg-slate-100 rounded-3xl p-8 text-center shadow hover:-translate-y-2 transition">
              <div className="w-16 h-16 mx-auto bg-yellow-400 rounded-full flex items-center justify-center text-2xl font-bold">
                {index + 1}
              </div>
              <h3 className="mt-6 font-bold text-xl">{step}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Admission;