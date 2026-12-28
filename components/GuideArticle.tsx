import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

/** 2026-12 追加のガイド記事（/guide/haisha-tetsuzuki/ 等）で共通に使う本文の型。見た目は /situation/shakenkire/ と同じクラス構成 */
export type GuideLink = { href: string; label: string };
export type GuideItem = { t: string; d: string; link?: GuideLink };
export type GuideTable = { caption?: string; head: string[]; rows: string[][]; note?: string };
export type GuideSection = {
  h2: string;
  intro?: string;
  items?: GuideItem[];
  numbered?: boolean;
  style?: "card" | "line";
  table?: GuideTable;
  paragraphs?: string[];
  note?: string;
  link?: GuideLink;
};
export type GuideSource = { name: string; url: string; note?: string };
export type GuideRelated = { href: string; title: string; desc: string };
export type GuideFaq = { q: string; a: string };

export type GuideArticleProps = {
  path: string;
  title: string;
  description: string;
  crumb: string;
  kicker: string;
  h1: string;
  lead: string;
  datePublished: string;
  dateModified: string;
  summaryTitle: string;
  summary: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  sources: GuideSource[];
  checkedLabel: string;
  related: GuideRelated[];
};

function InlineLink({ link }: { link?: GuideLink }) {
  if (!link) return null;
  return (
    <p className="mt-3 text-[13px] leading-loose">
      <Link href={link.href} className="text-vermilion underline underline-offset-4">
        {link.label}
      </Link>
    </p>
  );
}

function Table({ table }: { table: GuideTable }) {
  return (
    <div className="mt-2">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-[13px] leading-relaxed">
          {table.caption ? <caption className="mb-2 text-left text-xs text-steel-500">{table.caption}</caption> : null}
          <thead>
            <tr>
              {table.head.map((h) => (
                <th key={h} scope="col" className="border border-chalk-line bg-chalk-warm px-3 py-2 font-display text-steel-900">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="border border-chalk-line bg-chalk-card px-3 py-2 font-normal text-steel-900">
                      {c}
                    </th>
                  ) : (
                    <td key={j} className="border border-chalk-line bg-chalk-card px-3 py-2 text-steel-700">
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note ? <p className="mt-3 text-xs leading-relaxed text-steel-500">{table.note}</p> : null}
    </div>
  );
}

export default function GuideArticle(p: GuideArticleProps) {
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    mainEntityOfPage: `${SITE_URL}${p.path}`,
    author: { "@type": "Organization", name: OPERATOR.name },
    publisher: { "@type": "Organization", name: SITE_NAME },
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(p.faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: p.crumb, path: p.path },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">{p.kicker}</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">{p.h1}</h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">{p.lead}</p>
        <p className="mt-3 text-xs text-steel-500">公的機関・各社公式サイトの記載を{p.checkedLabel}に確認しています。出典はページ末尾に記載しています。</p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">{p.summaryTitle}</h2>
          <ul className="mt-4 space-y-3">
            {p.summary.map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        {p.sections.map((s) => (
          <section key={s.h2} className="mt-14">
            <h2 className={`section-title ${s.intro ? "mb-2" : "mb-6"}`}>{s.h2}</h2>
            {s.intro ? <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">{s.intro}</p> : null}
            {s.paragraphs ? (
              <div className="max-w-3xl space-y-4 text-sm leading-loose text-steel-700">
                {s.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            ) : null}
            {s.table ? <Table table={s.table} /> : null}
            {s.items ? (
              <div className={s.table || s.paragraphs ? "mt-6 space-y-4" : "space-y-4"}>
                {s.items.map((it, i) =>
                  s.style === "line" ? (
                    <div key={it.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                      <h3 className="font-display text-base text-steel-900">{it.t}</h3>
                      <p className="mt-2 text-[13px] leading-loose text-steel-700">{it.d}</p>
                      <InlineLink link={it.link} />
                    </div>
                  ) : (
                    <div key={it.t} className="border border-chalk-line bg-chalk-card p-5">
                      <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                        {s.numbered ? (
                          <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>
                        ) : null}
                        {it.t}
                      </h3>
                      <p className="mt-3 text-[13px] leading-loose text-steel-700">{it.d}</p>
                      <InlineLink link={it.link} />
                    </div>
                  ),
                )}
              </div>
            ) : null}
            {s.note ? <p className="mt-3 text-xs leading-relaxed text-steel-500">{s.note}</p> : null}
            <InlineLink link={s.link} />
          </section>
        ))}

        <section className="mt-14 border border-steel-200 bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">売却先の条件は同じ基準で比較できます</h2>
          <p className="mt-3 text-sm leading-loose text-steel-700">
            当サイトでは掲載27社の査定料・引取費用・入金タイミング・キャンセル規定を各社の公式サイトで確認し、確認日とあわせて掲載しています。公式サイトで確認できなかった項目は「公式では確認できず」と記載しています。
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href="/compare/" className="btn-primary">
              27社比較表を見る
            </Link>
            <Link href="/shindan/" className="btn-ghost">
              売り方診断（4問）を試す
            </Link>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">よくある質問</h2>
          <div className="space-y-4">
            {p.faqs.map((f) => (
              <div key={f.q} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex gap-2 font-display text-base text-steel-900">
                  <span aria-hidden="true" className="text-vermilion">Q.</span>
                  {f.q}
                </h3>
                <p className="mt-3 text-sm leading-loose text-steel-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">出典（{p.checkedLabel}確認）</h2>
          <ul className="space-y-2 text-[13px] leading-relaxed text-steel-700">
            {p.sources.map((s) => (
              <li key={s.url + s.name}>
                <a href={s.url} rel="nofollow noopener" target="_blank" className="underline underline-offset-4">
                  {s.name}
                </a>
                {s.note ? <span className="text-steel-500">（{s.note}）</span> : null}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-steel-500">
            制度・手数料・各社の条件は改定されることがあります。手続きの前に、各窓口・各社の公式サイトで最新の情報をご確認ください。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">あわせて読む</h2>
          <ul className="grid gap-3 text-sm md:grid-cols-2">
            {p.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                  <span className="font-display text-steel-900">{r.title}</span>
                  <span className="mt-1 block text-xs text-steel-500">{r.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
