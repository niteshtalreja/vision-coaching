function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      course: "Science Student",
      review:
        "The teachers are very supportive. Regular tests helped me score excellent marks.",
    },
    {
      name: "Priya Verma",
      course: "Commerce Student",
      review:
        "Best coaching institute in Katni. The Spoken English classes improved my confidence.",
    },
    {
      name: "Aman Patel",
      course: "Maths Student",
      review:
        "Amazing learning environment and doubt sessions are really helpful.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">What Our Students Say</h2>
          <p className="text-gray-600 mt-3">
            Trusted by hundreds of successful students.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-slate-100 rounded-3xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition"
            >

              <div className="text-yellow-500 text-2xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-700 italic">
                "{review.review}"
              </p>

              <div className="mt-6">
                <h3 className="font-bold text-xl">
                  {review.name}
                </h3>

                <p className="text-gray-500">
                  {review.course}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;