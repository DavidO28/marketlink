import { Icon } from '../ui/icon';

const steps = [
  {
    step: 'STEP 01',
    title: 'Post a request',
    description: 'Describe what you need, set a budget and deadline. Takes 90 seconds.',
    footer: 'Buyer workflow: request, compare, approve, pay.',
    icon: 'edit_note',
  },
  {
    step: 'STEP 02',
    title: 'Receive offers',
    description: 'Verified suppliers respond with prices, timelines, and portfolios.',
    footer: 'Supplier workflow: respond, negotiate, fulfill, get reviewed.',
    icon: 'chat_bubble_outline',
  },
  {
    step: 'STEP 03',
    title: 'Pay & done',
    description: 'Accept the best offer, pay securely in GEL, track delivery.',
    footer: 'Operations view: spend, timelines, and communication stay centralized.',
    icon: 'check_circle',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-700">
            HOW IT WORKS
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Three steps. No forms, faxes, or phone tag.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {steps.map((item) => (
            <article
              key={item.step}
              className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-950">
                  <Icon name={item.icon} size={20} />
                </div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{item.step}</p>
              </div>

              <h3 className="mt-8 text-xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-(--muted-2)">{item.description}</p>

              <div className="mt-8 rounded-3xl bg-slate-50 px-5 py-4 text-sm text-slate-700">
                {item.footer}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
