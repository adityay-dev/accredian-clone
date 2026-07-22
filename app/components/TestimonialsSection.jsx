const testimonials = [
  {
    name: "Ananya Rao",
    role: "Product Manager, TechNova",
    quote:
      "The program structure was practical and paced perfectly. I landed a promotion within months.",
  },
  {
    name: "Daniel Kim",
    role: "Senior Analyst, Northstar Labs",
    quote:
      "The mentor sessions felt personal and the capstone made my portfolio stand out.",
  },
  {
    name: "Mina Patel",
    role: "UX Lead, Brightlane",
    quote:
      "I sharpened my leadership skills and gained the confidence to lead cross-functional teams.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-slate-50 px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Learners trust Accredian to shape their next chapter
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1"
            >
              <p className="text-lg leading-8 text-slate-700">“{item.quote}”</p>
              <div className="mt-6">
                <p className="font-semibold text-slate-900">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
