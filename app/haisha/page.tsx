import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import { getCategory } from "@/lib/companies";

export const metadata: Metadata = {
  title: "廃車・事故車の買取｜事故車は廃車にする前に売れるか、損傷の状態別の依頼先と4社の条件",
  description:
    "事故車を廃車にする前に買取に出せるかを、損傷の状態別にご説明します。廃車・事故車の買取4社（ハイシャル・カーネクスト・廃車本舗・タウ）の引取・書類代行・入金・キャンセル規定を公式サイトで確認し、動かない車・車検切れの車の判断ポイントも掲載しています。",
  alternates: { canonical: "/haisha/" },
};

const JIKO_ROWS: { state: string; body: ReactNode }[] = [
  {
    state: "修理済み、または走行に支障がない傷・凹み",
    body: (
      <>
        一般の買取店でも査定を受けられます。<Link href="/gyosha/gulliver/" className="text-vermilion underline underline-offset-4">ガリバー</Link>は、修理済みの車や、バンパーの傷・ドアの凹みなど走行に支障がない事故車を査定・買取の対象としています。走行できないほどの損傷で、手続きに多大な日数がかかる車は、すぐには対応できないとも記載しています。
      </>
    ),
  },
  {
    state: "自走できない・大破している",
    body: (
      <>
        <Link href="/gyosha/tau/" className="text-vermilion underline underline-offset-4">事故車買取のタウ</Link>は、ひどく損傷した事故車も買い取ると記載しています。<Link href="/gyosha/haisyahonpo/" className="text-vermilion underline underline-offset-4">廃車本舗</Link>は、事故車・不動車・古い車を基本的に買い取り、他店で値段がつかない場合も相談できるとしています。<Link href="/gyosha/carnext/" className="text-vermilion underline underline-offset-4">カーネクスト</Link>は「事故車でも状態に応じて買取可能」としています。
      </>
    ),
  },
  {
    state: "水没・火災で損傷した",
    body: "タウは、水没・火災車両も買取可能と記載しています。廃車本舗も、事故車・水没車・不動車の買取の案内を掲載しています。",
  },
  {
    state: "査定後に断る可能性がある",
    body: "費用の条件を先に確認してください。タウはご利用規約で、提示された買取価格を承諾したあと売買契約に至らなかった場合の査定手数料を、1台あたり20,000円と定めています。契約後のキャンセル料は、下の「状況別の注意点」に掲載しています。",
  },
];

const JIKO_SOURCES = [
  { label: "ガリバー公式「事故車は買取できるの？」", url: "https://221616.com/satei/faq/accident-car/" },
  { label: "事故車買取のタウ公式「よくあるご質問」", url: "https://www.tau-reuse.com/support/faq/" },
  { label: "廃車本舗公式「よくある質問」", url: "https://haisyahonpo.jp/faq/impossible" },
  { label: "カーネクスト公式", url: "https://www.carnext.jp/" },
];

export default function HaishaPage() {
  const cat = getCategory("haisha");
  return (
    <CategoryHub
      cat={cat}
      kicker="SCRAP AND DAMAGED CARS"
      h1="廃車・事故車・不動車の買取｜事故車を廃車にする前に確認したい依頼先と条件"
      intro="動かない車・事故車・車検切れの車は、費用を払って処分するものと考えられがちですが、パーツや資源としての価値を前提に買い取る廃車買取という仕組みがあります。本ページでは、廃車手続きに関する一般的な知識と、廃車買取サービスの公式サイトで確認した条件をご説明します。"
      leadSection={
        <section className="mt-10">
          <h2 className="section-title mb-4">事故車は廃車にする前に買取の査定を受けられます</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-700">
            事故車は、走れないほど壊れていても買取の対象になる場合があります。解体したあとは車として売ることができないため、廃車の手続きを始める前に査定を受けてください。依頼先は、損傷の状態によって次のように分かれます。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th className="w-36 md:w-52">事故車の状態</th>
                  <th>依頼先の例と公式サイトの記載</th>
                </tr>
              </thead>
              <tbody>
                {JIKO_ROWS.map((r) => (
                  <tr key={r.state}>
                    <th>{r.state}</th>
                    <td className="text-[13px] leading-relaxed">{r.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-steel-500">
            出典:{" "}
            {JIKO_SOURCES.map((s, i) => (
              <span key={s.url}>
                {i > 0 && "、"}
                <a href={s.url} rel="nofollow noopener noreferrer" target="_blank" className="underline">{s.label}</a>
              </span>
            ))}
            （2026年12月12日確認）。タウのご利用規約の確認日は2026年12月8日です。
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-loose text-steel-700">
            修復歴になる部位と申告の決まりは<Link href="/guide/jikosha-shitadori/" className="text-vermilion underline underline-offset-4">事故車の下取り</Link>、水に浸かった車は<Link href="/guide/suibotsusha/" className="text-vermilion underline underline-offset-4">水没車の買取</Link>、買取に出さず抹消登録をする場合の手数料と期限は<Link href="/guide/haisha-tetsuzuki/" className="text-vermilion underline underline-offset-4">廃車の手続きと費用</Link>でご説明しています。
          </p>
        </section>
      }
      points={[
        {
          t: "「解体処分」と「廃車買取」の違い",
          d: "廃車には、ご自身で解体業者・行政手続きを手配する方法と、廃車買取業者に引取から手続きまで依頼する方法があります。事故車や不動車であっても、部品・素材の価値を前提に買い取る業態があります。",
        },
        {
          t: "永久抹消と一時抹消の違い",
          d: "車の登録を完全に消す「永久抹消登録」と、一時的に使用を止める「一時抹消登録」は別の手続きです。今後乗る予定のない車を手放すのか、将来再び登録する可能性があるのかによって、選択が異なります。どちらの手続きとなるかは、ご契約前にご確認ください。",
        },
        {
          t: "自動車税などの還付制度",
          d: "普通車を抹消登録した場合、自動車税(種別割)などが月割で還付される制度があります（軽自動車は制度が異なります）。還付金を誰がどのように受け取るかは業者・契約により異なるため、ご契約前にご確認ください。",
        },
        {
          t: "レッカー・引取の条件の確認",
          d: "不動車は自走できないため、引取（レッカー）の費用負担と対応エリアが最も重要な確認事項です。掲載しているハイシャルは「全国どこでも引き取り費用無料」（一部の島しょ部を除く）と公式サイトに記載しています（2026年10月20日確認）。カーネクスト（全国・一部離島除く）、廃車本舗（全国・山間部などは引取できない場合あり）も、引取・レッカー無料と公式サイトに記載しています（2026年12月16日確認）。タウ（全国）も、引取・レッカー無料と公式サイトに記載しています（2026年12月8日確認）。",
        },
      ]}
      cautions={[
        {
          t: "車検切れの車の公道走行",
          d: "車検が切れた車を公道で自走させることは原則できません（仮ナンバー取得などの例外手続きを除く）。車検切れの車を売却する場合は、業者による引取を前提に手続きを進めるのが基本です。",
        },
        {
          t: "事故車の保険・修理見積との関係",
          d: "事故直後の車は、保険会社とのやり取り（全損認定・修理見積など）が進行していることがあります。売却のタイミングは、保険手続きと矛盾しないよう、保険会社への確認を済ませてから決めることをおすすめします。",
        },
        {
          t: "契約後のキャンセル規定の事前確認",
          d: "廃車買取は引取後に解体・流通が進むため、契約後のキャンセル条件は特に重要です。ハイシャルは成約後に取引自体をキャンセルする場合はキャンセル料金30,000円と公式サイトに記載しています（2026年10月20日確認）。カーネクストは成約後のキャンセルに契約解除手数料30,000円を請求する場合あり、廃車本舗は契約後のキャンセルは原則不可と記載しています（2026年12月16日確認）。タウはご利用規約で、売買契約成立後1週間以内の解約はキャンセル料として確定買取金額の10%、契約成立日から1週間を経過した後の解約は受け付けないと定めています（2026年12月8日確認）。金額を含め、ご契約前に必ず規定をご確認ください。",
        },
      ]}
      faqs={[
        {
          q: "事故車は、廃車にするのと買取に出すのとどちらがよいですか？",
          a: "先に買取の査定を受け、金額と費用を確かめてから廃車にするかを決める方法をおすすめします。事故車買取のタウはひどく損傷した車や水没・火災車両も買取の対象とし、廃車本舗も事故車・不動車・古い車を基本的に買い取ると公式サイトに記載しています（2026年12月12日確認）。値段がつかない場合も、ハイシャルは引き取りと廃車手続き代行の費用を0円としています（2026年12月10日確認）。",
        },
        {
          q: "動かない車・エンジンがかからない車でも売れますか？",
          a: "掲載しているハイシャルは、対応地域のページで「事故車・動かない車・年式が古い車・走行距離10万キロ超えの車」を対象に挙げ、よくある質問で不動車・事故車・故人名義の車・ローンが残っている車でも引取・手続きの費用はかからないと記載しています（2026年10月20日確認）。個別の車両の扱いは同社への確認が必要です。",
        },
        {
          q: "廃車の手続きや書類は自分でやる必要がありますか？",
          a: "ハイシャルは「査定料、レッカー代などの引き取り費用、廃車手続き代行費用もすべて0円」と公式サイトに記載しています（2026年10月20日確認）。一般に、抹消登録には車検証・印鑑登録証明書などの書類が必要となるため、案内された書類を早めに揃えておくと、手続きを円滑に進められます。",
        },
        {
          q: "引き取りに費用はかかりますか？",
          a: "ハイシャルは「全国どこでも引き取り費用無料」（一部の島しょ部を除く）、レッカー代などの引き取り費用も0円と公式サイトに記載しています（2026年10月20日確認）。他社をご利用の場合は、ご契約前に引取費用の有無を必ずご確認ください。",
        },
      ]}
    />
  );
}
