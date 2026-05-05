'use client';

import { useState } from 'react';
import { Button } from '../ui/button';
import { Icon } from '../ui/icon';

export function SignInSection() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="min-h-screen bg-(--bg) flex items-center justify-center py-10">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          {/* Left Side - Sign In Form */}
          <div className="w-full flex items-stretch">
            <div className="mx-auto flex w-full max-w-xl flex-col justify-between rounded-4xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5 sm:p-10">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Sign in to continue.
              </h1>

              {/* Form Fields */}
              <form className="mt-10 space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nino@kartulibank.ge"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 placeholder-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                      Password
                    </label>
                    <button
                      type="button"
                      className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                    >
                      Forgot?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      id="password"
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 placeholder-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                    >
                      <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={20} />
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full bg-(--button-bg) px-8 py-3 text-base font-semibold text-(--button-text) shadow-sm transition hover:bg-slate-700"
                >
                  Sign in
                </Button>
              </form>
            </div>
          </div>

          {/* Right Side - Testimonial & Stats */}
          <div className="hidden lg:flex h-full flex-col justify-center rounded-4xl bg-linear-to-br from-slate-200 to-slate-500 p-10">
            <div className="max-w-md text-slate-950">
              <div className="mb-10">
                <p className="text-2xl font-serif leading-relaxed">
                  &quot;We used to run procurement on spreadsheets and phone calls. MarketLink
                  replaced two full-time buyers in our first quarter.&quot;
                </p>
              </div>

              <div className="mb-12 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 text-xl font-semibold text-white">
                  NK
                </div>
                <div>
                  <p className="font-semibold">Nikoloz Kobaidze</p>
                  <p className="text-sm text-slate-700">Head of Operations, Mziuri Holdings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
