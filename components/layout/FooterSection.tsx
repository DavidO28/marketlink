export function FooterSection() {
  return (
    <footer className="bg-(--surface) border-t py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-4">
          <div className="flex p-2 rounded-2xl bg-(--button-bg) font-semibold text-(--button-text)">
            ML
          </div>
          <div>
            <p className="text-lg font-semibold text-(--text)">MarketLink</p>
          </div>
          <div>
            <p className="mt-1 text-sm leading-6 text-(--muted-2)">
              Built in Tbilisi. Operating across the Caucasus.
            </p>
          </div>
        </div>

        <p className="mt-1 text-sm text-(--muted-2)">
          © {new Date().getFullYear()} MarketLink LLC, All rights reserved
        </p>
      </div>
    </footer>
  );
}
