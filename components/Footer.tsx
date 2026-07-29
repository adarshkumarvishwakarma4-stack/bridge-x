'use client';

import Link from 'next/link';
import { GitBranch, FileText, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-purple-500/20 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-semibold mb-4">BridgeX</h3>
            <p className="text-gray-400 text-sm">
              The secure and fast cross-chain bridge for your assets.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-white transition text-sm"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition text-sm"
                >
                  API Docs
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                className="text-gray-400 hover:text-purple-400 transition"
                aria-label="GitHub"
              >
                <GitBranch className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-cyan-400 transition"
                aria-label="Documentation"
              >
                <FileText className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@bridgex.io"
                className="text-gray-400 hover:text-blue-400 transition"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-purple-500/10 pt-8">
          <p className="text-center text-gray-500 text-sm">
            © 2024 BridgeX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
