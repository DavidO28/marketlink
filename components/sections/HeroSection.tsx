'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';
import { Icon } from '../ui/icon';

const heroContent = {
  businesses: {
    label: 'For businesses',
    heading: 'Buy faster. Compare better.\nKeep procurement in one place.',
    body: 'Post a request once, collect verified supplier offers, approve spending, and track every order without chasing email threads.',
  },
  suppliers: {
    label: 'For suppliers',
    heading: 'Win more demand without cold outreach or messy tender inboxes.',
    body: 'Respond to active buyer requests, manage listings, fulfill orders, and build trust with reviews and verified delivery performance.',
  },
};

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<'businesses' | 'suppliers'>('businesses');
  const content = heroContent[activeTab];
  const router = useRouter();

  const handleSignIn = () => {
    router.replace('/signin');
  };

  return (
    <section className="py-10">
      <div className="mx-auto max-w-3xl text-center">
        <div className="flex flex-col">
          <div className="mb-5 inline-flex items-center justify-center gap-3 rounded-full bg-(--bg) py-3 text-center text-sm font-semibold uppercase tracking-[0.28em] shadow-lg shadow-slate-950/5 ring-1 ring-slate-200">
            <div className="ps-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-(--button-bg) font-semibold shadow-sm shadow-slate-900/5">
              <span className="text-(--button-text)">ML </span>
            </div>
            <span>MarketLink </span>
            <Icon className="me-2" name="airline_stops" size={24} />
            <span className="text-xs font-medium tracking-[0.25em] text-slate-500">
              POWERING THE MODERN SUPPLY CHAIN
            </span>
          </div>

          <div className="gap-3 mx-auto flex w-fit items-center rounded-full bg-slate-950/5 p-1 text-sm shadow-sm shadow-slate-900/5">
            <Button
              variant={activeTab === 'businesses' ? 'default' : 'outline'}
              className="rounded-full px-5 py-2 text-sm font-semibold text-amber-600"
              onClick={() => setActiveTab('businesses')}
            >
              <Icon className="me-2" name="person" /> Businesses
            </Button>
            <Button
              variant={activeTab === 'suppliers' ? 'default' : 'outline'}
              className="rounded-full px-5 py-2 text-sm font-semibold text-amber-600"
              onClick={() => setActiveTab('suppliers')}
            >
              <Icon className="me-2" name="stacks" /> Suppliers
            </Button>
          </div>
        </div>

        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.3em] text-(--muted)">
          {content.label}
        </p>

        <h1 className="mt-3 whitespace-pre-line text-5xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl">
          {content.heading}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-(--muted-2) sm:text-lg">
          {content.body}
        </p>

        <div className="mt-10">
          <Button onClick={handleSignIn} className="rounded-full px-8 py-3 text-sm font-semibold">
            Get started
            <Icon className="ps-2" name="arrow_forward" />
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 sm:gap-3">
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
            Average first offer in 18h
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
            2% flat platform fee
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
            Excel-ready spend exports
          </span>
        </div>
      </div>
    </section>
  );
}
