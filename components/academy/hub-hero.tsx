'use client';

import { motion } from 'framer-motion';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';

export function HubHero() {
  return (
    <section className="pb-16 pt-40">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Breadcrumbs items={[{ name: 'Academy', href: '/academy' }]} className="mb-8 flex justify-center" />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-noir/10 bg-noir/[0.03] px-4 py-1.5 text-sm text-muted"
        >
          ErnestPath Academy
        </motion.p>
        <motion.h1
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.16em] text-muted">
            Free MERN stack &amp; freelance digital marketing courses{" "}
          </span>
          <span className="block font-serif text-4xl leading-tight text-noir sm:text-5xl">
            Learn free. Go live when you&apos;re ready.
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-5 max-w-xl text-muted"
        >
          Every course&apos;s full roadmap and exercises are free, always.
          When you want live doubt-clearing, mentorship, and real project
          matching, enroll in live classes for that course.
        </motion.p>
      </div>
    </section>
  );
}