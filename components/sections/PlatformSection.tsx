import { Icon } from '../ui/icon';

const features = [
  {
    title: 'Request marketplace',
    description:
      'Post once, receive competing offers from verified suppliers. Counter-offer in-thread.',
    icon: 'inventory_2',
  },
  {
    title: 'Mini e-commerce',
    description:
      'Buy-it-now catalog of recurring goods and services. Skip the tender when you know what you want.',
    icon: 'storefront',
  },
  {
    title: 'Accounting & analytics',
    description:
      'Spending by category, supplier, and period. Export any range to Excel in one click.',
    icon: 'insights',
  },
  {
    title: 'Automation',
    description:
      'Set recurring auto-purchases for the things you buy every month. Budget caps and approvals included.',
    icon: 'schedule',
  },
  {
    title: 'Ratings & reviews',
    description: 'Both sides rate each transaction. Quality rises, bad actors leave.',
    icon: 'star',
  },
  {
    title: 'Secure escrow',
    description: 'Funds held until delivery confirmed. 2% platform fee, no hidden charges.',
    icon: 'shield',
  },
];

export function PlatformSection() {
  return (
    <section id="platform" className="py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-700">
            PLATFORM
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Every tool procurement actually uses.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-950">
                <Icon name={feature.icon} size={20} />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-950">{feature.title}</h3>
              <p className="mt-4 text-sm leading-7 text-(--muted)">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
