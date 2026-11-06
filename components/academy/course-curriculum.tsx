'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, LockKeyhole, PlayCircle } from 'lucide-react';
import type { Course } from '@/lib/courses';
import { getAcademyCurriculum } from '@/data/academy/curricula';

export function CourseCurriculum({ course }: { course: Course }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const curriculum = getAcademyCurriculum(course.slug);

  if (!curriculum) {
    return (
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-serif text-2xl text-noir sm:text-3xl">The full free roadmap</h2>
          <div className="mt-10 space-y-3">
            {course.phases.map((phase, index) => (
              <div key={phase.title} className="rounded-2xl border border-noir/8 p-5">
                <p className="text-xs font-medium text-lime">{phase.tag}</p>
                <p className="mt-1 font-serif text-lg text-noir">{phase.title}</p>
                <ul className="mt-4 space-y-2">{phase.topics.map((topic) => <li key={topic} className="flex gap-2 text-sm text-muted"><Check size={14} className="mt-0.5 shrink-0 text-lime" />{topic}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const totalTopics = curriculum.modules.reduce((total, module) => total + module.lessons.length, 0);
  const availableLessons = curriculum.modules.reduce((total, module) => total + module.lessons.filter((lesson) => lesson.status === 'available').length, 0);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <h2 className="font-serif text-2xl text-noir sm:text-3xl">Course curriculum</h2>
          <p className="mt-3 text-sm leading-6 text-muted">{curriculum.description}</p>
          <p className="mt-2 text-xs font-medium text-muted">{curriculum.modules.length} modules · {totalTopics} lessons in sequence · {availableLessons} available lessons</p>
        </div>

        <div className="mt-10 space-y-3">
          {curriculum.modules.map((module, index) => {
            const isOpen = openIndex === index;
            const moduleAvailable = module.lessons.filter((lesson) => lesson.status === 'available').length;
            return (
              <div key={module.slug} className="overflow-hidden rounded-2xl border border-noir/8 bg-white/50">
                <button onClick={() => setOpenIndex(isOpen ? null : index)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                  <div>
                    <p className="text-xs font-medium text-lime">MODULE {String(index + 1).padStart(2, '0')} · {module.lessons.length} lessons</p>
                    <p className="mt-0.5 font-serif text-lg text-noir">{module.title}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">{module.description}</p>
                    <p className="mt-2 text-[11px] text-muted">{moduleAvailable} available · {module.lessons.length - moduleAvailable} coming soon</p>
                  </div>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }}><ChevronDown size={18} className="shrink-0 text-muted" /></motion.span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <ol className="space-y-1 border-t border-noir/8 px-4 py-4 sm:px-5">
                        {module.lessons.map((lesson, lessonIndex) => (
                          <li key={lesson.slug}>
                            {lesson.status === 'available' ? (
                              <Link href={`/academy/learn/${course.slug}/${lesson.slug}`} className="flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-lime/10">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime/20 text-[10px] font-bold text-noir">{String(lessonIndex + 1).padStart(2, '0')}</span>
                                <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-noir">{lesson.title}</span><span className="mt-0.5 block text-xs text-muted">{lesson.duration} · {lesson.level}</span></span>
                                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#687d00]">Start <PlayCircle size={14}/></span>
                              </Link>
                            ) : (
                              <div className="flex items-center gap-3 rounded-xl px-3 py-3 opacity-60">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-noir/5 text-[10px] font-bold text-muted">{String(lessonIndex + 1).padStart(2, '0')}</span>
                                <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-noir">{lesson.title}</span><span className="mt-0.5 block text-xs text-muted">{lesson.duration} · {lesson.level}</span></span>
                                <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-muted"><LockKeyhole size={12}/> Coming soon</span>
                              </div>
                            )}
                          </li>
                        ))}
                      </ol>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
