import React from 'react';
import Link from 'next/link';
import { Github, Mail, Heart, CheckCircle2, Code2, Sparkles, BookOpen } from 'lucide-react';

export const metadata = {
  title: 'About - DSAPrep',
  description:
    'Learn about DSAPrep, our mission to provide high quality, free, open-source DSA practice for everyone, and author details.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="space-y-4 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-900 text-blue-700 dark:text-blue-300">
          <Heart className="w-3.5 h-3.5 text-blue-500 fill-current" />
          <span>About DSAPrep</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Empowering Developers to Master Algorithms
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          DSAPrep is a free, open-source platform created to help students and software engineers prepare for technical interviews with structured, interactive problem solving.
        </p>
      </div>

      {/* Mission & Philosophy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Our Mission</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Technical interview preparation shouldn&apos;t be locked behind expensive paywalls or cluttered platforms. Our mission is to provide clean, high-signal problems with verified test cases and production-ready solutions in Java and Python.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Structured Learning</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Topics are sequenced logically from Basics and Arrays up to Advanced Trees, Graphs, and Dynamic Programming. Every problem includes exact test cases with explanations and time/space complexity analysis.
          </p>
        </div>
      </div>

      {/* Author & Maintainer Section */}
      <div className="p-8 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Author &amp; Maintainer
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            DSAPrep was built by <strong>Ajit Loni</strong> to give back to the software engineering community.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <a
            href="https://github.com/ajitrloni27"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-700 dark:hover:bg-slate-600 text-sm font-semibold transition-colors shadow-sm"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Profile (@ajitrloni27)</span>
          </a>

          <a
            href="mailto:ajitrloni27@gmail.com"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors shadow-sm"
          >
            <Mail className="w-4 h-4 text-blue-600" />
            <span>ajitrloni27@gmail.com</span>
          </a>
        </div>
      </div>

      {/* Core Highlights */}
      <div className="p-6 sm:p-8 bg-blue-50/60 dark:bg-blue-950/20 rounded-2xl border border-blue-100 dark:border-blue-900/50 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Code2 className="w-5 h-5 text-blue-600" />
          <span>Platform Highlights</span>
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 dark:text-slate-300">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>100% Free &amp; Open Source</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Dual Solutions in Java &amp; Python</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Local Progress Tracking via LocalStorage</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Light, Dark &amp; System Theme Modes</span>
          </li>
        </ul>

        <div className="pt-4">
          <Link
            href="/topics"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Start Practicing Problems Now →
          </Link>
        </div>
      </div>
    </div>
  );
}
