'use client';
import * as React from 'react';
import { Icon } from '../ui/icon';

const faqs = [
  {
    question: 'Who can join Supplify?',
    answer:
      'Businesses and suppliers are onboarded through a verified process. The marketplace is designed for serious B2B transactions rather than open public signups.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'We charge a flat 2% platform fee on successful transactions. The Starter plan is free for testing, while Pro offers unlimited requests, analytics, and priority support.',
  },
  {
    question: 'Why use both requests and listings?',
    answer:
      'Requests let buyers collect tailored offers from suppliers, while listings let teams purchase recurring goods quickly. Together, they cover both bespoke sourcing and repeat buying.',
  },
  {
    question: 'What makes it safer than email-based sourcing?',
    answer:
      'Supplify centralizes communication, holds funds in escrow, and records every offer and approval. That means less dispute risk and a clear audit trail for every transaction.',
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-700">FAQ</p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Questions teams ask before they switch.
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm shadow-slate-900/5"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="cursor-pointer flex w-full items-center justify-between gap-4 px-6 py-6 text-left"
                >
                  <span className="text-lg font-semibold text-slate-950">{item.question}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-950">
                    <Icon name={isOpen ? 'remove' : 'add'} size={20} />
                  </span>
                </button>

                {isOpen ? (
                  <div className="border-t border-slate-200 py-7 px-5 text-sm leading-7 text-slate-500">
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
