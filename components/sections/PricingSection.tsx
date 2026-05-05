'use client';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';

const pricingStats = [
  { value: '2,847', label: 'businesses' },
  { value: '1,284', label: 'verified suppliers' },
  { value: '£18.4M', label: 'transacted this year' },
  { value: '4.8 / 5', label: 'average rating' },
];

export function PricingSection() {
  const router = useRouter();

  const handleSignIn = () => {
    router.replace('/signin');
  };

  return (
    <section id="pricing" className="py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-700">
            PRICING
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Start free. Scale when it&apos;s working.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-4xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
                Starter
              </p>
              <div className="mt-6">
                <p className="text-6xl font-semibold tracking-tight text-slate-950">Free</p>
                <p className="mt-3 text-sm text-slate-500">For testing the waters.</p>
              </div>
              <ul className="mt-10 space-y-4 text-sm leading-7 text-slate-500">
                <li>✓ Up to 3 active requests</li>
                <li>✓ Full marketplace browse & buy</li>
                <li>✓ Standard email support</li>
                <li>✓ 2% fee on completed transactions</li>
              </ul>
            </div>
            <Button
              onClick={handleSignIn}
              className="mt-10 w-full rounded-full bg-(--bg) text-(--text) hover:bg-slate-500"
            >
              Start free
            </Button>
          </div>

          <div className="relative rounded-4xl bg-white text-(--text) p-8 shadow-sm shadow-slate-950/10">
            <div className="absolute left-6 top-6 rounded-full bg-emerald-600 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-white">
              Most popular
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">Pro</p>
            <div className="mt-6">
              <p className="text-6xl font-semibold tracking-tight">£50</p>
              <p className="mt-3 text-sm text-slate-500">/month</p>
              <p className="mt-3 text-sm text-slate-500">For teams buying every week.</p>
            </div>
            <ul className="mt-10 space-y-4 text-sm leading-7 text-slate-500">
              <li>✓ Unlimited active requests</li>
              <li>✓ Accounting dashboard + Excel export</li>
              <li>✓ Cron jobs (recurring auto-buy)</li>
              <li>✓ Advanced analytics</li>
              <li>✓ Priority support, 4hr SLA</li>
              <li>✓ Same 2% transaction fee</li>
            </ul>
            <Button
              onClick={handleSignIn}
              className="mt-10 w-full rounded-full bg-(--bg) text-(--text) hover:bg-slate-500"
            >
              Start Pro trial
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricingStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-4xl border border-slate-200 bg-white p-8 text-center shadow-sm shadow-slate-900/5"
            >
              <p className="text-3xl font-semibold tracking-tight text-slate-950">{stat.value}</p>
              <p className="mt-3 text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
