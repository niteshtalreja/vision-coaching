function Courses() {
  const courses = [
    {
      title: "Commerce",
      color: "bg-green-600",
      subjects: ["Accountancy", "Business Studies", "Economics", "ENG / Computer / PE"],
    },
    {
      title: "Arts",
      color: "bg-blue-600",
      subjects: ["History", "Political Science", "Geography", "Sociology", "Hindi, English"],
    },
    {
      title: "Science",
      color: "bg-red-600",
      subjects: ["Physics", "Chemistry", "Biology", "Mathematics", "English"],
    },
    {
      title: "Maths",
      color: "bg-yellow-500",
      subjects: ["Mathematics", "Applied Maths", "Physics Basics", "Logical Thinking"],
    },
  ];

  return (
    <section id="courses" className="py-20 bg-white text-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold">Our Courses</h2>
          <p className="text-gray-600 mt-3">All streams available under one roof.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div key={course.title} className="rounded-3xl border border-gray-200 shadow-lg overflow-hidden hover:-translate-y-2 transition">
              <div className={`${course.color} text-white p-5`}>
                <h3 className="text-2xl font-bold">{course.title}</h3>
              </div>

              <div className="p-6">
                <ul className="space-y-3 text-gray-700">
                  {course.subjects.map((subject) => (
                    <li key={subject}>✅ {subject}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Courses;