import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITUATION_CHECKED_LABEL, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "査定で減額されやすい箇所と事前にできる準備｜洗車・記録簿・申告のポイント",
  description:
    "車の査定で減額されやすい箇所（外装の傷・内装の臭い・改造・修復歴・整備記録の有無）を、日本自動車査定協会の査定基準と買取6社の公式の助言から整理。知っている修復歴を申告する理由と、洗車や記録簿など売る前にできる準備、板金が必要なキズを直さずに査定を受ける理由をご説明します。",
  alternates: { canonical: "/guide/genka-point/" },
};

const PATH = "/guide/genka-point/";

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "査定で減額されやすい箇所と事前にできる準備",
  description:
    "車の査定で減点される箇所と、売る前に無料でできる準備、正確な申告が重要な理由を、査定基準と買取店の公式の説明をもとに整理した記事です。",
  datePublished: "2026-08-10",
  dateModified: "2026-12-31",
  author: { "@type": "Organization", name: SITE_NAME },
  publisher: { "@type": "Organization", name: "株式会社MediaX" },
  mainEntityOfPage: `${SITE_URL}${PATH}`,
};

const faqs = [
  {
    q: "査定の前に洗車をすると査定額は上がりますか？",
    a: "カーチスは、汚れだけでは査定額に影響しないと説明しています。一方で、同社を含む買取6社（ガリバー・アップル・カーセブン・カーチス・ラビット・ユーポス）は、いずれも洗車や掃除、日ごろの手入れをすすめています（2026年12月13日確認）。",
  },
  {
    q: "傷やへこみを修理してから売ったほうがよいですか？",
    a: "板金が必要なキズやへこみは、直さずに査定を受けるよう複数の買取店がすすめています。アップルは、板金修理の費用を回収できない場合がほとんどと説明しています。メーカー保証の範囲で直せる場合は、直してから出すようカーチスは案内しています（いずれも2026年12月13日確認）。",
  },
  {
    q: "事故歴や故障箇所を黙っていたらどうなりますか？",
    a: "契約後に減額や契約解除の話になるおそれがあります。日本自動車購入協会（JPUC）のモデル約款では、売る側に、修復歴の有無などを「知りうる限りの範囲」で申告する義務があります。国民生活センターは、修復歴などを適切に告げていれば、それを理由とした契約後の減額に応じる必要はないとしています（2026年12月13日確認）。",
  },
  {
    q: "整備記録簿が見つからない場合、売れなくなりますか？",
    a: "普通車の名義変更で国土交通省が示す提出書類に、整備記録簿は含まれていません。ただし、日本自動車査定協会の査定基準では、保証書・整備手帳・取扱説明書が評価の項目に入っています（2026年12月5日確認）。見つかる範囲でそろえ、見当たらない場合は査定の前に買取店へお伝えください。",
  },
];

export default function GuideGenkaPointPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "減額されやすい箇所と準備", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">ASSESSMENT PREP</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          査定で減額されやすい箇所と事前にできる準備
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          日本自動車査定協会（JAAI）の査定基準は、標準の車両状態と査定する車を比べ、加点・減点して価格にする方法です。本ページでは、同協会が公開している資料と買取店の公式の説明をもとに、減額の対象になる箇所と、無料でできる準備、「隠さず申告する」ことが重要な理由を整理します。買取店が独自の方法で査定する場合もあるため、実際の金額は各社の査定でご確認ください。
        </p>

        {/* 冒頭の要点 */}
        <section className="mt-10 border-l-4 border-vermilion bg-chalk-card p-6">
          <h2 className="font-display text-lg text-steel-900">査定で確認される箇所と事前準備の要点</h2>
          <ul className="mt-4 space-y-2 text-sm leading-loose text-steel-700">
            <li>・確認されやすいのは、外装の傷・内装の臭いと汚れ・改造の有無・修復歴・整備記録の有無です。</li>
            <li>・不利な点を隠すことは避けてください。引き渡し後の減額トラブル（二重査定）の原因になります。</li>
            <li>・無料でできる準備は、洗車・車内清掃・消臭、記録簿や純正パーツを揃えることです。</li>
            <li>・板金が必要な傷やへこみは、直さずに査定を受けるよう複数の買取店がすすめています。修理代を上回るほど査定額が上がることはほぼないと説明されています。</li>
          </ul>
        </section>

        {/* 解説 */}
        <section className="mt-14">
          <h2 className="section-title mb-5">査定で減額の対象になりやすい箇所</h2>
          <div className="space-y-4">
            <div className="border border-chalk-line bg-chalk-card p-5">
              <h3 className="font-display text-base text-steel-900">外装の傷・へこみ・塗装の状態</h3>
              <p className="mt-3 text-sm leading-loose text-steel-700">
                日本自動車査定協会の基準では、外装は無傷が標準で、凹みは大きさに応じて減点されます。ドアやボンネットなど外板の傷・凹みは、修復歴ではなく外装の減点として扱われます。外装の傷や凹みの点数は、公開されている資料では確認できません（2026年12月5日確認）。
              </p>
            </div>
            <div className="border border-chalk-line bg-chalk-card p-5">
              <h3 className="font-display text-base text-steel-900">内装の臭い・汚れ・シートの傷み</h3>
              <p className="mt-3 text-sm leading-loose text-steel-700">
                内装も、日本自動車査定協会の査定基準にある評価の項目です。臭いについては、ガリバーが洗車・掃除機・脱臭剤で清潔にすること、アップルが芳香剤を外して換気することをすすめています。有料のクリーニングは、ガリバーが不要としています（2026年12月13日確認）。
              </p>
            </div>
            <div className="border border-chalk-line bg-chalk-card p-5">
              <h3 className="font-display text-base text-steel-900">改造・社外パーツ</h3>
              <p className="mt-3 text-sm leading-loose text-steel-700">
                改造の評価は、内容によって分かれます。アップルとネクステージは、違法改造や保安基準に適合しない改造は査定額が大きく下がると説明しています。アップルは、軽度なカスタムはプラス評価になることもあり、純正に戻せる状態なら評価が大きく改善するとしています（2026年12月4日確認）。純正パーツを保管している場合は、査定時にお見せください。
              </p>
            </div>
            <div className="border border-chalk-line bg-chalk-card p-5">
              <h3 className="font-display text-base text-steel-900">修復歴（骨格部位の修理・交換）</h3>
              <p className="mt-3 text-sm leading-loose text-steel-700">
                日本自動車査定協会の基準では、骨格部位に損傷がある、または修復されているものを修復歴とします。カードサイズ（8.5cm×5.4cm）未満の小さな損傷は修復歴としません（2026年12月5日確認）。修復歴による減点は、外装の減点とは別の項目です。知っている修理の履歴は、後述するとおり最初に申告します。
              </p>
            </div>
            <div className="border border-chalk-line bg-chalk-card p-5">
              <h3 className="font-display text-base text-steel-900">整備記録の有無・機関の状態</h3>
              <p className="mt-3 text-sm leading-loose text-steel-700">
                日本自動車査定協会の査定基準では、保証書・整備手帳・取扱説明書と、エンジン・足回り、電装が評価の項目に入っています（2026年12月5日確認）。整備記録簿は、アップル・カーチス・ユーポスも用意するよう案内しています（2026年12月13日確認）。警告灯の点灯や異音など、把握している症状は査定の前に書き出しておきます。
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">申告すべき事項をあらかじめ伝える理由</h2>
          <p className="text-sm leading-loose text-steel-700">
            事故歴・修復歴・故障箇所・冠水歴など、知っている事項は査定の時に伝えます。日本自動車購入協会（JPUC）の自動車買取モデル約款では、修復歴の有無、走行メーター交換の有無、走行上の不具合などについて、「知りうる限りの範囲」での申告義務が定められています。契約時の申告と実際の状態が食い違うと、引き渡し後に減額を求められる、いわゆる二重査定のトラブルにつながるおそれがあります。
          </p>
          <p className="mt-4 text-sm leading-loose text-steel-700">
            国民生活センターは、修復歴などを適切に告げていれば、それを理由とした契約後の減額に応じる必要はないとしています（2026年12月13日確認）。伝えた内容は、契約書の記載とあわせて控えておきます。契約後の減額をしない方針を掲げる業者もあり、掲載社では旧車王が「二重査定いたしません」「契約後の減額は一切ありません」（JPUC適正買取店）と、ハイシャルが「契約完了後や実車確認後の減額は一切ございません」と公式サイトに記載しています（{SITUATION_CHECKED_LABEL}確認）。こうした規定の有無は業者選びの比較材料になります。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">売る前に無料でできる準備</h2>
          <ul className="space-y-3">
            <li className="border-l-2 border-vermilion bg-chalk-card px-4 py-3 text-sm leading-loose text-steel-800">
              洗車と車内清掃を行います。有料のクリーニングや高額な加工までは不要と、ガリバーとアップルは説明しています。
            </li>
            <li className="border-l-2 border-vermilion bg-chalk-card px-4 py-3 text-sm leading-loose text-steel-800">
              書類と付属品を揃えます。定期点検整備記録簿・取扱説明書・スペアキー・保証書などは、見つかる範囲でひとまとめにしておきます。アップルは、スペアキーがない場合、メーカーにもよるとしたうえで1万円〜3万円程度の減額になると説明しています（2026年12月13日確認）。
            </li>
            <li className="border-l-2 border-vermilion bg-chalk-card px-4 py-3 text-sm leading-loose text-steel-800">
              純正パーツを用意します。社外パーツに交換している場合、保管してある純正部品があることを査定時に伝えられるようにします。
            </li>
            <li className="border-l-2 border-vermilion bg-chalk-card px-4 py-3 text-sm leading-loose text-steel-800">
              申告事項を書き出します。事故・修理の履歴、気になる症状、装備の不具合などを書き出しておくと、査定時の伝え漏れを防げます。
            </li>
            <li className="border-l-2 border-vermilion bg-chalk-card px-4 py-3 text-sm leading-loose text-steel-800">
              車内の私物を片付けます。査定の妨げになるほか、売却決定後の引き渡しでの回収漏れ防止にもなります。駐車券やETCカード、車検証入れの中身もあわせてご確認ください。
            </li>
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">板金が必要なキズは、直さずに査定を受けます</h2>
          <p className="text-sm leading-loose text-steel-700">
            板金が必要なキズやへこみについて、ガリバー・アップル・ラビットは直さずに査定を受けるよう案内しています。ユーポスも、大きなキズやへこみは直すと修理代のほうが高くなる場合があるとしています。例外として、カーチスはメーカー保証の範囲で直せるなら直すようすすめています（いずれも2026年12月13日確認）。
          </p>
          <p className="mt-4 text-sm leading-loose text-steel-700">
            小さな擦りキズは、会社によって説明が異なります。ガリバーは市販の研磨剤などで消すことをすすめる一方、跡が残ると査定額が下がるとも説明しています。アップルは、自分での補修を逆効果としています。売る店が決まっていない段階では、触らずに査定を受けて比べる方法があります。
          </p>
          <p className="mt-4 text-sm leading-loose text-steel-700">
            車検を通してから売ることについて、ガリバーは、査定額が車検費用以上に上がる可能性は低いとしています（2026年12月13日確認）。日本自動車査定協会の基準では、乗用車系の車検の残りは4か月目から加点され、3か月以下は0点です（2026年12月5日確認）。費用のかかる準備は、査定を受けてから検討してください。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">出典と確認日</h2>
          <p className="text-sm leading-loose text-steel-700">
            日本自動車査定協会の査定基準の資料名と確認日は<Link href="/guide/satei-kijun/" className="text-vermilion underline underline-offset-4">車の査定基準</Link>、買取6社の助言と国民生活センターの公表資料は<Link href="/guide/takaku-uru/" className="text-vermilion underline underline-offset-4">車を高く売る方法</Link>、改造車に関する各社の説明は<Link href="/guide/kaizousha/" className="text-vermilion underline underline-offset-4">改造車の買取</Link>、JPUCのモデル約款は<Link href="/guide/jikosha-shitadori/" className="text-vermilion underline underline-offset-4">事故車の下取り</Link>のページに、出典のURLとあわせて掲載しています。
          </p>
        </section>

        {/* 業者選び */}
        <section className="mt-14 border border-steel-200 bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">準備の後は、各社の条件を同じ基準で比較します</h2>
          <p className="mt-3 text-sm leading-loose text-steel-700">
            減額に関わるのは車の状態だけではありません。契約後の減額（二重査定）やキャンセルに関する規定は業者ごとに異なります。当サイトでは掲載27社の査定料・引取費用・入金タイミング・キャンセル規定を公式サイトで一次確認し、確認日を明記して比較しています。
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href="/compare/" className="btn-primary">
              27社比較表を見る
            </Link>
            <Link href="/shindan/" className="btn-ghost">
              売り方診断（4問）を利用する
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-14">
          <h2 className="section-title mb-5">査定前の準備に関するよくある質問</h2>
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

        {/* 関連リンク */}
        <section className="mt-14">
          <h2 className="section-title mb-5">あわせて読む</h2>
          <ul className="grid gap-3 text-sm md:grid-cols-2">
            <li>
              <Link href="/guide/takaku-uru/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">車を高く売る方法</span>
                <span className="mt-1 block text-xs text-steel-500">買取6社の公式の助言の比較</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/trouble/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">車買取のトラブル対処法</span>
                <span className="mt-1 block text-xs text-steel-500">二重査定・契約後キャンセルへの備え</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/kaitori-vs-shitadori/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">買取と下取りはどちらが得か</span>
                <span className="mt-1 block text-xs text-steel-500">仕組みの違いと使い分けの判断軸</span>
              </Link>
            </li>
            <li>
              <Link href="/kyusha/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">旧車・クラシックカーの買取</span>
                <span className="mt-1 block text-xs text-steel-500">年式の古い車は評価軸の異なる専門業態へ</span>
              </Link>
            </li>
            <li>
              <Link href="/compare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">車買取27社の統一比較表</span>
                <span className="mt-1 block text-xs text-steel-500">27社の条件を同じ基準で比較</span>
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </>
  );
}
