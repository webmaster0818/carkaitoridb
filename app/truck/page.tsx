import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import { getCategory } from "@/lib/companies";

export const metadata: Metadata = {
  title: "トラック・重機の買取｜商用車専門2社の条件比較と売却前の判断ポイント",
  description:
    "トラック・ダンプ・建設機械の売却前に確認したい判断ポイントと、商用車専門の買取サービス2社（トラック王国・Bee Truck）の査定料・受付時間・入金を、公式サイトでの一次確認にもとづき比較しています。確認日（2026年11月3日）を明記しています。",
  alternates: { canonical: "/truck/" },
};

const truckGuides = [
  { href: "/guide/truck-haisha/", title: "トラックの廃車", desc: "架装の処分、減車の届出、重量税の還付" },
  { href: "/guide/truck-jidoushazei/", title: "トラックの自動車税", desc: "最大積載量別の自家用・営業用の年額" },
  { href: "/guide/truck-taiyou-nensuu/", title: "トラックの耐用年数", desc: "車種別の年数と中古で買った場合の計算" },
  { href: "/guide/truck-kojin-baibai/", title: "トラックの個人売買", desc: "対策地域で登録できない型式と契約の項目" },
  { href: "/guide/trailer-meigi-henkou/", title: "トレーラーの名義変更", desc: "けん引する車の記録と必要書類" },
  { href: "/guide/eigyou-number/", title: "営業ナンバーとは", desc: "緑・黒ナンバーの車を売買するときの手順" },
];

const craneRows = [
  ["車の名義変更（移転登録）", "普通車・小型車の区分のトラック", "所有者が変わった日から15日以内", "運輸支局。新しい所有者が申請（手数料700円）"],
  ["移動式クレーン検査証の書替え", "つり上げ荷重3トン以上", "設置している者が変わった後、10日以内", "所轄の労働基準監督署"],
  ["移動式クレーン検査証の返還", "3トン以上のクレーンの使用を廃止したとき、または3トン未満に変更したとき", "遅滞なく", "所轄の労働基準監督署"],
];

export default function TruckPage() {
  const cat = getCategory("truck");
  return (
    <CategoryHub
      cat={cat}
      kicker="TRUCKS AND MACHINERY"
      h1="トラック・重機の買取｜商用車専門業者への相談前に確認したい判断ポイント"
      intro="トラック・ダンプ・ユニック車（クレーン付きトラック）・建設機械は、乗用車とは買い手も評価の観点も大きく異なります。架装・上物・稼働時間まで評価の対象となるため、商用車を専門に扱う業者への相談が基本となります。本ページでは、一般的な判断ポイントと、専門2社の公式サイトで確認した条件をご説明します。"
      leadSection={
        <>
          <section className="mt-10">
            <h2 className="section-title mb-5">ユニック車（クレーン付きトラック）を売るときの名義変更</h2>
            <p className="max-w-3xl text-sm leading-loose text-steel-700">
              つり上げ荷重が3トン以上のクレーンを備えたユニック車は、車の名義変更のほかに、移動式クレーン検査証の書替えが必要です。3トン未満のクレーンは検査証の対象外のため、車の名義変更だけを行います。
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-[13px] leading-relaxed">
                <thead>
                  <tr>
                    {["手続き", "対象", "期限", "申請先"].map((h) => (
                      <th key={h} scope="col" className="border border-chalk-line bg-chalk-card px-3 py-2 text-steel-900">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {craneRows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c) => (
                        <td key={c} className="border border-chalk-line px-3 py-2 align-top text-steel-700">{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-loose text-steel-700">
              買い手の事業者は、クレーンの設置報告書に移動式クレーン明細書と検査証を添えます。売る前に、車検証とあわせてこの2点がそろっているかを確かめてください。買取店に売る場合は、検査証の書替えを誰が申請するかを契約の前に確認します。
            </p>
            <p className="mt-3 text-xs leading-loose text-steel-500">
              出典：厚生労働省「
              <a href="https://www.mhlw.go.jp/web/t_doc?dataId=74020000" target="_blank" rel="noopener noreferrer" className="text-vermilion underline underline-offset-4">クレーン等安全規則</a>
              」第53条・第59条・第61条・第93条、「
              <a href="https://www.mhlw.go.jp/web/t_doc?dataId=74002000&dataType=0&pageNo=1" target="_blank" rel="noopener noreferrer" className="text-vermilion underline underline-offset-4">労働安全衛生法施行令</a>
              」第12条（いずれも2026年12月29日確認）をもとに当サイトが整理しました。車の名義変更の期限と手数料は、
              <Link href="/guide/truck-kojin-baibai/" className="text-vermilion underline underline-offset-4">トラックの個人売買</Link>
              のページに出典を掲載しています（2026年12月23日確認）。
            </p>
          </section>
          <section className="mt-10">
            <h2 className="section-title mb-5">トラックの税金・廃車・ナンバーの手続き</h2>
            <ul className="grid gap-3 text-sm md:grid-cols-2">
              {truckGuides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                    <span className="font-display text-steel-900">{g.title}</span>
                    <span className="mt-1 block text-xs text-steel-500">{g.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </>
      }
      points={[
        {
          t: "架装・上物を含めた商用車の評価",
          d: "平ボディ・ダンプ・クレーン・冷凍冷蔵など、トラックは架装（上物）の種類と状態が車両評価の大きな要素となるのが一般的です。架装メーカーや仕様がわかる書類がある場合は、事前にご用意いただくことをおすすめします。",
        },
        {
          t: "車検証の用途・形状区分の確認",
          d: "商用車は車検証に記載された用途（貨物など）・形状（ダンプ、キャブオーバなど）によって扱いが異なります。クレーン車や高所作業車には、特種用途自動車（8ナンバー）の区分があります（国土交通省の通達・2026年12月23日確認）。お問い合わせの際は、車検証をお手元に用意し、記載どおりにお伝えいただくと正確です。",
        },
        {
          t: "事業で使用を続ける場合のリースバック",
          d: "資金化しつつ車両の使用を続けたい場合は、売却後に車両を借り受けるリースバックという方式があります。掲載社ではトラック王国が公式サイトでリースバックの取り扱いを記載しています（2026年11月3日確認）。",
        },
        {
          t: "重機・建機の稼働時間と保管状態",
          d: "油圧ショベルやフォークリフトなどの建設機械は、アワーメーター（稼働時間）と保管・整備の状態が確認されるのが一般的です。稼働時間を把握したうえでご相談いただくと、やり取りを円滑に進められます。",
        },
      ]}
      cautions={[
        {
          t: "事業用（緑ナンバー）車両の場合",
          d: "事業用登録の車両は、営業所・事業計画との関係で減車手続きなどが関わる場合があります。運送事業者の方は、社内の管理担当者や所轄の運輸支局への確認も含めて、手続きの段取りをご検討ください。",
        },
        {
          t: "ローン・リース契約が残っている場合",
          d: "所有権がリース会社・ローン会社にある車両は、契約の清算と所有権解除が前提となるのが一般的です。まず契約先に、売却の可否と残債をご確認ください。",
        },
        {
          t: "不動のトラック・重機の場合",
          d: "掲載2社とも、不動車・事故車の買取について公式FAQに記載があります（2026年11月3日確認・詳細は各社ページ参照）。搬出方法や引取条件は、各社への個別確認が必要です。",
        },
      ]}
      faqs={[
        {
          q: "ユニック車を売るとき、車の名義変更のほかに必要な手続きはありますか？",
          a: "つり上げ荷重が3トン以上の場合は、移動式クレーン検査証の書替えが必要です。設置している者が変わった後、10日以内に所轄の労働基準監督署へ申請します（クレーン等安全規則 第59条・2026年12月29日確認）。3トン未満のクレーンは、この検査証の対象外です。",
        },
        {
          q: "トラックと一緒に重機（建設機械）も売れますか？",
          a: "掲載2社（トラック王国・Bee Truck）は、いずれも公式サイトで建設機械・重機を取扱対象として記載しています（2026年11月3日確認）。機種ごとの可否は各社への確認が必要です。",
        },
        {
          q: "査定に費用はかかりますか？",
          a: "掲載2社とも、査定無料の記載を公式サイトで確認しています（2026年11月3日時点）。トラック王国は「査定料、出張料などはいただきません」、Bee Truckは「査定料・出張料・キャンセル料すべて0円」と記載しています。引取費用・書類代行は、トラック王国は無料と記載しています（2026年11月3日確認）。Bee Truckは、引取費用・書類代行の費用を明記した記載を公式サイトで確認できませんでした（公式コラムの「出張査定や引取りに費用はかかりますか？」への回答は「査定料・出張料・キャンセル料はかかりません」）。また、買取対応エリアのページでは一部地域を出張査定の対象外とし、LINE査定（写真で査定）で受け付けると記載しています（Bee Truckの記載は2026年12月11日確認）。詳しくは比較カードと各社詳細ページをご確認ください。",
        },
        {
          q: "受付は土日でも可能ですか？",
          a: "公式サイトの記載では、トラック王国の電話受付は月〜金9:00〜19:00（土祝は18:00まで）です。Bee Truckはサイト上部・買取ページとも「受付時間 9:00〜18:00（日・祝除く）」と記載しています（いずれも2026年11月3日確認）。日曜・祝日に相談したい場合は、ネット・LINEの受付フォームのご利用もご検討ください。",
        },
      ]}
    />
  );
}
