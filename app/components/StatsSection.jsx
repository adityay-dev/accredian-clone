const stats = [
  { value: "50k+", label: "Learners" },
  { value: "450+", label: "Hiring Partners" },
  { value: "92%", label: "Placement Rate" },
  { value: "120+", label: "Courses" },
];

export default function StatsSection() {
  return (
    <section className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-4xl bg-sky-600 px-8 py-12 text-white shadow-xl sm:px-10 lg:px-16">
        <div className="grid gap-6 text-center md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl font-semibold sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-sky-100">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
