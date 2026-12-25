import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import {
  categoriesOf,
  companies,
  companyFaq,
  ctaFor,
  fmt,
  getCompany,
  serviceTypeOf,
} from "@/lib/companies";
import { jaDate } from "@/lib/site";
import { getProcedure } from "@/lib/procedures";
import AffPixel from "@/components/AffPixel";

export function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCompany(slug);
  return {
    title: c.seo_title ?? `${c.name}の買取条件｜手数料・入金・キャンセル規定【公式確認】`,
    description: c.seo_description ?? (() => {
      const base = `${c.name}（運営: ${c.operator.name}）の査定料・引取・必要書類・入金タイミング・キャンセル規定を公式サイトで一次確認しています（${jaDate(c.confirmed_date)}確認）。`;
      const full = `${base}確認できなかった項目は「公式では確認できず」と記載しています。`;
      if (full.length <= 160) return full;
      const mid = `${base}未確認の項目は「公式では確認できず」と記載しています。`;
      return mid.length <= 160 ? mid : base;
    })(),
    alternates: { canonical: `/gyosha/${c.slug}/` },
  };
}

export default async function GyoshaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCompany(slug);
  const cta = ctaFor(c);
  const faqs = companyFaq(c);
  const cats = categoriesOf(c);
  const proc = getProcedure(slug);

  const quickRows: { label: string; value: string }[] = [
    { label: "受付", value: fmt(c.uketsuke) },
    { label: "査定料", value: fmt(c.hiyou.satei) },
    ...(c.hiyou.tesuryo !== undefined
      ? [{ label: "手数料", value: fmt(c.hiyou.tesuryo) }]
      : []),
    { label: "引取", value: fmt(c.hiyou.hikitori) },
    { label: "書類", value: fmt(c.hiyou.shorui) },
    { label: "入金", value: fmt(c.nyukin) },
    { label: "キャンセル", value: fmt(c.cancel) },
  ];

  return (
    <>
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "27社比較表", path: "/compare/" },
          { name: c.name, path: `/gyosha/${c.slug}/` },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">COMPANY FACT SHEET</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          {c.h1 ?? `${c.name}の買取条件｜手数料・入金・キャンセル規定【公式確認】`}
        </h1>
        {c.updated_date && (
          <p className="mt-3 text-xs text-steel-500">
            最終更新: <time dateTime={c.updated_date}>{jaDate(c.updated_date)}</time>
          </p>
        )}
        {c.status_notice && (
          <p className="mt-5 max-w-3xl border border-vermilion bg-vermilion-faint px-5 py-3 text-sm font-bold leading-loose text-vermilion-dark">
            {c.status_notice}
          </p>
        )}
        {c.lead_answer && (
          <div className="mt-5 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
            {c.lead_answer.split("\n").map((t, i) => (
              <p key={i} className={i === 0 ? "text-[15px] font-bold leading-loose text-steel-900" : "mt-3 text-sm leading-loose text-steel-800"}>{t}</p>
            ))}
          </div>
        )}
        {c.reviews && (
          <section className="mt-8 max-w-4xl">
            <h2 className="section-title mb-4">{c.reviews.h2}</h2>
            <p className="mb-4 max-w-3xl text-sm leading-loose text-steel-700">{c.reviews.intro}</p>
            <div className="overflow-x-auto border border-chalk-line">
              <table className="spec-table">
                <thead>
                  <tr>
                    {c.reviews.table.head.map((h) => (
                      <th key={h} scope="col">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.reviews.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, j) =>
                        j === 0 ? <th key={j} scope="row" className="w-32 md:w-44">{cell}</th> : <td key={j}>{cell}</td>,
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {[
                { t: "良い評価の傾向", items: c.reviews.good },
                { t: "気になる評価の傾向", items: c.reviews.concern },
              ].map((g) => (
                <div key={g.t} className="border border-chalk-line bg-chalk-card p-5">
                  <h3 className="font-display text-base text-steel-900">{g.t}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[13px] leading-loose text-steel-700">
                    {g.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {c.reviews.check && (
              <div className="mt-6">
                <h3 className="mb-3 font-display text-base text-steel-900">{c.reviews.check.h3}</h3>
                <div className="overflow-x-auto border border-chalk-line">
                  <table className="spec-table">
                    <thead>
                      <tr>
                        {c.reviews.check.head.map((h) => (
                          <th key={h} scope="col">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {c.reviews.check.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, j) =>
                            j === 0 ? <th key={j} scope="row" className="w-28 md:w-40">{cell}</th> : <td key={j}>{cell}</td>,
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-xs text-steel-500">{c.reviews.check.note}</p>
              </div>
            )}
            <p className="mt-3 text-xs leading-relaxed text-steel-500">{c.reviews.note}</p>
            <ul className="mt-2 space-y-1 text-xs text-steel-500">
              {c.reviews.sources.map((s) => (
                <li key={s.url}>
                  出典:{" "}
                  <a href={s.url} rel="nofollow noopener" target="_blank" className="text-vermilion underline underline-offset-4">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {c.fee_table && (
          <section className="mt-8 max-w-4xl">
            <h2 className="section-title mb-4">{c.name}の買取でかかる手数料・費用の一覧</h2>
            <div className="overflow-x-auto border border-chalk-line">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th className="w-32 md:w-40">項目</th>
                    <th className="w-28 md:w-36">費用</th>
                    <th>公式の記載（出典）</th>
                  </tr>
                </thead>
                <tbody>
                  {c.fee_table.rows.map((r) => (
                    <tr key={r.item}>
                      <th>{r.item}</th>
                      <td className="font-bold">{r.cost}</td>
                      <td>
                        {r.detail}
                        <span className="mt-1 block text-xs text-steel-500">出典: {r.source}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-steel-500">
              {c.name}公式サイトにて{jaDate(c.fee_table.checked)}に確認。「記載なし」は公式サイトで金額・有無を確認できなかった項目で、無料という意味ではありません。契約前に見積書・契約書面で内訳をご確認ください。
            </p>
          </section>
        )}
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {c.name}のサービス条件を、公式サイトの記載にもとづき一次確認しています（確認日: {jaDate(c.confirmed_date)}）。
          サービス形態: {serviceTypeOf(c)}。対象: {fmt(c.target)}。対応エリア: {fmt(c.area)}。
        </p>

        {/* 実務即答テーブル */}
        <section className="mt-10">
          <h2 className="section-title mb-5">主要な取引条件</h2>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {quickRows.map((r) => (
                  <tr key={r.label}>
                    <th className="w-32 md:w-40">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {c.note && (
            <p className="mt-3 text-xs leading-relaxed text-steel-500">
              補足: {c.note}
            </p>
          )}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={cta.href} rel={cta.rel} referrerPolicy={cta.referrerPolicy} target="_blank" className="btn-primary">
              {c.name}の公式サイトを見る
            </a><AffPixel src={cta.pixel} />
            <Link href="/compare/" className="btn-ghost">
              27社比較表で他社と比較する
            </Link>
          </div>
          {cta.sponsored && (
            <p className="mt-2 text-xs text-steel-500">※公式サイトへのボタンは広告（PR）リンクです</p>
          )}
          {proc && (
            <div className="mt-6 border border-chalk-line bg-chalk-card px-5 py-4">
              <p className="text-sm font-bold text-steel-900">{c.name}の手続きの詳細</p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <Link href={`/gyosha/${c.slug}/nagare/`} className="btn-ghost">
                  買取の流れ（{proc.flow.length}ステップ）
                </Link>
                <Link href={`/gyosha/${c.slug}/shorui/`} className="btn-ghost">
                  必要書類（普通車{proc.docsNormal.length}点・軽自動車{proc.docsKei.length}点）
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* 業者別の追加の表 */}
        {(c.extra_sections ?? []).map((sec) => (
          <section key={sec.h2} className="mt-14 max-w-4xl">
            <h2 className="section-title mb-4">{sec.h2}</h2>
            <p className="mb-4 max-w-3xl text-sm leading-loose text-steel-700">{sec.intro}</p>
            <div className="overflow-x-auto border border-chalk-line">
              <table className="spec-table">
                <thead>
                  <tr>
                    {sec.head.map((h) => (
                      <th key={h} scope="col">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sec.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, j) =>
                        j === 0 ? <th key={j} scope="row" className="w-28 md:w-40">{cell}</th> : <td key={j}>{cell}</td>,
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {sec.note && <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-700">{sec.note}</p>}
            <ul className="mt-2 space-y-1 text-xs text-steel-500">
              {sec.sources.map((s) => (
                <li key={s.url}>
                  出典:{" "}
                  <a href={s.url} rel="nofollow noopener" target="_blank" className="text-vermilion underline underline-offset-4">
                    {s.name}
                  </a>
                  （{jaDate(sec.checked)}確認）
                </li>
              ))}
            </ul>
          </section>
        ))}

        {/* 査定方法別の流れ */}
        {c.flow_sections && c.flow_sections.length > 0 && (
          <section className="mt-14">
            <h2 className="section-title mb-5">{c.name}の査定方法と流れ（{c.flow_sections.length}通り）</h2>
            <div className="space-y-6">
              {c.flow_sections.map((sec) => (
                <div key={sec.title} className="border border-chalk-line bg-chalk-card p-5">
                  <h3 className="font-display text-base text-steel-900">{sec.title}</h3>
                  <ol className="mt-4 space-y-3">
                    {sec.steps.map((st, i) => (
                      <li key={st.step} className="text-sm leading-loose text-steel-700">
                        <span className="font-bold text-steel-900">STEP{i + 1}　{st.step}：</span>
                        {st.body}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-3 text-xs text-steel-500">
                    出典:{" "}
                    <a href={sec.source} rel="nofollow noopener" target="_blank" className="text-vermilion underline underline-offset-4">
                      {sec.source}
                    </a>
                    {c.flow_checked && <>（{jaDate(c.flow_checked)}確認）</>}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 特徴 */}
        <section className="mt-14">
          <h2 className="section-title mb-5">公式サイトが掲げる特徴</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {c.features.map((f) => (
              <li
                key={f}
                className="border-l-2 border-vermilion bg-chalk-card px-4 py-3 text-sm leading-relaxed text-steel-800"
              >
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-steel-500">
            ※ いずれも{c.name}公式サイトの記載にもとづきます（{jaDate(c.confirmed_date)}確認）。当サイト独自の評価ではありません。
          </p>
        </section>

        {/* 運営会社 */}
        <section className="mt-14">
          <h2 className="section-title mb-5">運営会社情報</h2>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                <tr>
                  <th className="w-32 md:w-40">運営会社</th>
                  <td>{c.operator.name}</td>
                </tr>
                <tr>
                  <th>所在地</th>
                  <td>{c.operator.address}</td>
                </tr>
                {c.operator.tel && (
                  <tr>
                    <th>電話番号・受付時間</th>
                    <td>{c.operator.tel}</td>
                  </tr>
                )}
                <tr>
                  <th>古物商許可</th>
                  <td>{fmt(c.operator.kobutsu)}</td>
                </tr>
                <tr>
                  <th>確認元</th>
                  <td>
                    <a
                      href={c.operator.source}
                      rel="nofollow noopener"
                      target="_blank"
                      className="text-vermilion underline underline-offset-4 hover:text-vermilion-deep"
                    >
                      {c.operator.source}
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-14">
          <h2 className="section-title mb-5">{c.name}に関するよくある質問</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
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

        {/* 情報の検証欄 */}
        <section className="mt-14 border border-steel-200 bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">掲載情報の確認方法について</h2>
          <ul className="mt-4 space-y-2 text-[13px] leading-loose text-steel-700">
            <li>・本ページの条件は、{c.name}公式サイト（{c.official_url}）および運営会社ページを{jaDate(c.confirmed_date)}に確認して作成しています。</li>
            <li>・公式サイトで確認できなかった項目は「公式では確認できず」と表示し、推測で補完していません。</li>
            <li>・口コミ・体験談の創作、架空の買取金額・実績の掲載は行いません。</li>
            <li>・条件は変更される場合があります。ご契約前に、公式サイトおよび契約書面にて最新の内容をご確認ください。</li>
          </ul>
          <p className="mt-4 text-xs text-steel-500">
            詳細は<Link href="/content-policy/" className="text-vermilion underline underline-offset-4">コンテンツ制作ポリシー</Link>をご覧ください。
          </p>
        </section>

        {/* 導線 */}
        <section className="mt-14">
          <h2 className="section-title mb-5">関連ページ</h2>
          <ul className="grid gap-3 text-sm md:grid-cols-2">
            {(c.related_links ?? []).map((r) => (
              <li key={r.path}>
                <Link href={r.path} className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                  <span className="font-display text-steel-900">{r.label}</span>
                  <span className="mt-1 block text-xs text-steel-500">{r.desc}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/compare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">車買取27社の統一比較表</span>
                <span className="mt-1 block text-xs text-steel-500">27社の条件を統一基準で比較</span>
              </Link>
            </li>
            {cats.map((cat) => (
              <li key={cat.slug}>
                <Link href={cat.path} className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                  <span className="font-display text-steel-900">{cat.name}</span>
                  <span className="mt-1 block text-xs text-steel-500">カテゴリ別の判断ポイントと業者比較</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/shindan/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">売り方診断（4問）</span>
                <span className="mt-1 block text-xs text-steel-500">状況に適した売り方を判定ルールにもとづき提示</span>
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </>
  );
}
