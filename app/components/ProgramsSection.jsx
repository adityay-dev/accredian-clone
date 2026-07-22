"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function ProgramsSection() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPrograms() {
      try {
        const response = await fetch("/api/programs");
        if (!response.ok) {
          throw new Error("Unable to load programs right now.");
        }
        const data = await response.json();
        setPrograms(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchPrograms();
  }, []);

  return (
    <section id="programs" className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">
              Programs
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Learn the skills powering modern enterprises
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Explore immersive learning journeys designed for ambitious teams
              and professionals.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-600 hover:text-sky-600"
          >
            Talk to an advisor
          </a>
        </div>

        {loading ? (
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white px-8 py-12 text-center text-slate-600 shadow-sm">
            Loading programs...
          </div>
        ) : error ? (
          <div className="mt-10 rounded-3xl border border-rose-200 bg-rose-50 px-8 py-12 text-center text-rose-700 shadow-sm">
            {error}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((program) => (
              <article
                key={program.id}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <span className="rounded-full bg-sky-50 px-3 py-1 font-medium text-sky-700">
                      {program.level}
                    </span>
                    <span>{program.duration}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-slate-900">
                    {program.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {program.description}
                  </p>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center font-medium text-sky-700 transition hover:text-sky-800"
                  >
                    Learn more
                    <span className="ml-2 transition group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
