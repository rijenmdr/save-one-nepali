import Link from "next/link";
import { getDictionary, type Locale } from "@/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ne" }];
}

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;

  if (localeParam !== "en" && localeParam !== "ne") {
    return null;
  }

  const locale = localeParam as Locale;
  const dictionary = getDictionary(locale);
  const alternateLocale = locale === "en" ? "ne" : "en";

  return (
    <main className="grid min-h-dvh place-items-center px-6 py-12">
      <section className="w-full max-w-3xl rounded-sm border border-amber-soft/20 bg-black/10 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,.35)] sm:p-14">
        <p className="mb-5 text-xs tracking-[0.32em] text-amber-soft/70">1980 — 2025</p>
        <h1 className="text-4xl font-black tracking-tight text-amber sm:text-6xl">
          {dictionary.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-amber-soft/85 sm:text-lg">
          {dictionary.premise}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            disabled
            className="min-w-40 rounded-sm border border-amber bg-amber px-5 py-3 font-bold text-background opacity-60"
          >
            {dictionary.playNow}
          </button>
          <Link
            href={`/${alternateLocale}`}
            className="min-w-40 rounded-sm border border-amber-soft/50 px-5 py-3 font-bold text-amber-soft hover:border-amber hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber"
          >
            {dictionary.languageSwitch}
          </Link>
        </div>
      </section>
    </main>
  );
}
