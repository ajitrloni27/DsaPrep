import React from 'react';
import Link from 'next/link';
import { Github, Mail, Code2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1A1D2E] text-slate-300 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Column 1: DSAPrep Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                DSA<span className="text-blue-500">Prep</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              A free, open-source platform to practice DSA through interactive problems. Built for students and professionals.
            </p>
          </div>

          {/* Column 2: QUICK LINKS */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-200 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/topics"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Topics
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: CONNECT */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-200 mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/ajitrloni27"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-slate-400" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:ajitrloni27@gmail.com"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>Email</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Thin divider & copyright line */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 DSAPrep. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
