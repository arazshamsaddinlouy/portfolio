"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand, GraduationCap } from "lucide-react";

import CertificateModal from "../ui/CertificateModal";
import { courses } from "@/app/data/course";
import { SelectedCertificate } from "@/app/types/certificate";

export default function Courses() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<SelectedCertificate | null>(null);

  const openCertificate = (certificate: SelectedCertificate) => {
    setSelectedCertificate(certificate);
  };

  const closeCertificate = () => {
    setSelectedCertificate(null);
  };

  return (
    <>
      <section
        id="courses"
        aria-labelledby="courses-heading"
        className="scroll-mt-24 py-16"
      >
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                border
                border-teal-400/20
                bg-teal-400/10
              "
            >
              <GraduationCap
                aria-hidden="true"
                className="h-5 w-5 text-teal-300"
              />
            </div>

            <h2
              id="courses-heading"
              className="text-2xl font-bold tracking-tight text-slate-200"
            >
              Courses &amp; Certifications
            </h2>
          </div>

          <p className="max-w-2xl text-sm leading-6 text-slate-400">
            Selected courses that helped build the foundation of my frontend,
            design, SEO, and web development experience.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {courses.map((course) => {
            const certificate = {
              image: course.image,
              title: course.title,
            };

            return (
              <article
                key={`${course.provider ?? "course"}-${course.title}`}
                className="
                  group
                  overflow-hidden
                  rounded-2xl
                  border
                  border-slate-800
                  bg-slate-900/40
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-teal-400/30
                  hover:bg-slate-900/70
                  hover:shadow-xl
                  hover:shadow-slate-950/30
                "
              >
                <button
                  type="button"
                  onClick={() => openCertificate(certificate)}
                  aria-label={`View ${course.title} certificate`}
                  className="
                    group/image
                    relative
                    block
                    aspect-[16/10]
                    w-full
                    cursor-zoom-in
                    overflow-hidden
                    bg-slate-950
                    text-left
                    focus:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-inset
                    focus-visible:ring-teal-400
                  "
                >
                  <Image
                    src={course.image}
                    alt={`${course.title} course certificate`}
                    fill
                    sizes="
                      (max-width: 639px) calc(100vw - 2rem),
                      (max-width: 1023px) calc(50vw - 2rem),
                      560px
                    "
                    className="
                      object-contain
                      p-2
                      transition
                      duration-500
                      ease-out
                      group-hover/image:scale-[1.03]
                    "
                  />

                  <span
                    aria-hidden="true"
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-slate-950/80
                      via-slate-950/5
                      to-transparent
                    "
                  />

                  <span
                    className="
                      absolute
                      bottom-3
                      right-3
                      flex
                      items-center
                      gap-2
                      rounded-xl
                      border
                      border-white/15
                      bg-slate-950/80
                      px-3
                      py-2
                      text-xs
                      font-medium
                      text-slate-200
                      shadow-lg
                      backdrop-blur-md
                      transition-all
                      duration-200
                      group-hover/image:border-teal-400/50
                      group-hover/image:text-teal-300
                      sm:translate-y-2
                      sm:opacity-0
                      sm:group-hover/image:translate-y-0
                      sm:group-hover/image:opacity-100
                      sm:group-focus-visible/image:translate-y-0
                      sm:group-focus-visible/image:opacity-100
                    "
                  >
                    <Expand aria-hidden="true" className="h-4 w-4 shrink-0" />
                    View Certificate
                  </span>
                </button>

                <div className="p-5">
                  <h3
                    className="
                      font-semibold
                      text-slate-200
                      transition-colors
                      duration-200
                      group-hover:text-teal-300
                    "
                  >
                    {course.title}
                  </h3>

                  {course.provider && (
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {course.provider}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {course.description}
                  </p>

                  {course.skills.length > 0 && (
                    <ul
                      aria-label={`${course.title} skills`}
                      className="mt-4 flex flex-wrap gap-2"
                    >
                      {course.skills.map((skill) => (
                        <li
                          key={`${course.title}-${skill}`}
                          className="
                            rounded-full
                            border
                            border-teal-400/10
                            bg-teal-400/5
                            px-3
                            py-1
                            text-xs
                            font-medium
                            text-teal-300
                          "
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {selectedCertificate && (
        <CertificateModal
          isOpen
          image={selectedCertificate.image}
          title={selectedCertificate.title}
          onClose={closeCertificate}
        />
      )}
    </>
  );
}
