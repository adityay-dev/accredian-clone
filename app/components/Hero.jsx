import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_35%),linear-gradient(135deg,_#f8fbff_0%,_#eef6ff_100%)] px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="inline-flex rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-medium text-sky-700 shadow-sm">
            Enterprise learning, reimagined
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Build the skills your team needs to grow faster.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Accredian helps ambitious learners and modern teams accelerate
            careers through expert-led programs, measurable outcomes, and
            real-world practice.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#programs"
              className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 font-medium text-white transition hover:bg-sky-700"
            >
              Explore programs
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 transition hover:border-sky-600 hover:text-sky-700"
            >
              Schedule a consultation
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute inset-0 -translate-y-4 rounded-[2rem] bg-sky-200/60 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl">
            <Image
              src="/images/hero-illustration.svg"
              alt="Professionals collaborating with learning tools"
              width={700}
              height={560}
              className="w-full rounded-[1.5rem]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
