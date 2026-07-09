function FAQ() {
  const faqs = [
    ["Which courses are available?", "Commerce, Arts, Science, Maths and Spoken English are available."],
    ["When does the new batch start?", "The new batch starts from July 01."],
    ["Do you provide test series?", "Yes, regular tests and doubt clearing sessions are provided."],
    ["How can I contact for admission?", "You can call or WhatsApp on 9669940664."],
  ];

  return (
    <section className="py-20 bg-slate-100 text-slate-950">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-yellow-500 font-bold tracking-widest">FAQ</p>
          <h2 className="text-4xl font-extrabold mt-3">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-5">
          {faqs.map(([q, a], index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow">
              <h3 className="font-bold text-xl">{q}</h3>
              <p className="text-gray-600 mt-2">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;