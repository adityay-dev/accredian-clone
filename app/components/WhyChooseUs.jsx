const features = [
  {
    icon: "⚡",
    title: "Outcome-driven learning",
    description:
      "Every module is aligned to real workplace goals and practical skill building.",
  },
  {
    icon: "🤝",
    title: "Mentor support",
    description:
      "Get guidance from experienced leaders who have delivered across global teams.",
  },
  {
    icon: "📈",
    title: "Career acceleration",
    description:
      "Connect training directly to interviews, projects, and promotion-ready growth.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="bg-slate-950 px-6 py-20 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-400">
            Why choose us
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            A learning experience built for modern careers
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            From leadership to technical transformation, we help people thrive
            in fast-moving industries.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/20 text-2xl">
                {feature.icon}
              </div>
              <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
