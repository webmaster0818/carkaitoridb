import Link from "next/link";
import { companies, categories } from "@/lib/companies";
import { SITE_NAME, SITE_TAGLINE, OPERATOR } from "@/lib/site";

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="mb-3 font-display text-sm tracking-widest text-chalk">{title}</p>
      <ul className="space-y-2 text-[13px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-steel-300 transition-colors hover:text-chalk"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="mt-20 bg-steel-900 text-steel-200">
      <div className="mx-auto max-w-site px-4 py-14">
        <div className="mb-10 flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-4 w-4 bg-vermilion" />
          <p className="font-display text-lg tracking-widest text-chalk">{SITE_NAME}</p>
          <p className="ml-3 hidden text-xs text-steel-400 sm:block">{SITE_TAGLINE}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          <FooterCol
            title="カテゴリ別の買取情報"
            links={[
              ...categories.map((c) => ({ href: c.path, label: c.name })),
              { href: "/compare/", label: "掲載27社の比較表" },
              { href: "/shindan/", label: "売り方診断（4問）" },
            ]}
          />
          <FooterCol
            title="業者別の公式確認情報"
            links={companies.map((c) => ({
              href: `/gyosha/${c.slug}/`,
              label: c.name,
            }))}
          />
          <FooterCol
            title="状況別の売却ガイド"
            links={[
              { href: "/situation/souzoku/", label: "相続した車の売却" },
              { href: "/situation/loan/", label: "ローンが残っている車の売却" },
              { href: "/situation/shakenkire/", label: "車検切れの車の売却" },
              { href: "/guide/shorui/", label: "売却の必要書類ガイド" },
              { href: "/situation/fudousha/", label: "動かない車の売却" },
              { href: "/guide/nagare/", label: "車を売る流れ" },
              { href: "/guide/uru-timing/", label: "車を売るタイミング" },
              { href: "/guide/kojin-baibai/", label: "個人売買の名義変更" },
              { href: "/guide/haisha-tetsuzuki/", label: "廃車の手続きと費用" },
              { href: "/guide/nyukin/", label: "入金時期と即日・現金" },
              { href: "/guide/haisha-shitadori/", label: "廃車にする車の下取り" },
              { href: "/guide/katte-sugu/", label: "車を買ってすぐ売る" },
              { href: "/guide/butsuketa/", label: "引き渡し前にぶつけたとき" },
              { href: "/guide/menkyo-henno/", label: "免許返納後の車の処分" },
              { href: "/guide/satei-simulation/", label: "車査定シミュレーションの比較" },
              { href: "/guide/parts-kaitori/", label: "車のパーツ買取" },
              { href: "/guide/nannen-noru/", label: "車は何年乗る？" },
              { href: "/guide/jikosha-shitadori/", label: "事故車の下取り" },
              { href: "/guide/lease/", label: "リース車の買取・売却" },
              { href: "/guide/ikkatsu-satei/", label: "車の一括査定" },
              { href: "/guide/zankure/", label: "残クレの車を売る" },
              { href: "/guide/20nen-ochi/", label: "20年落ちの車の買取" },
              { href: "/guide/kaizousha/", label: "改造車の買取" },
              { href: "/guide/kakutei-shinkoku/", label: "車の売却と確定申告" },
              { href: "/guide/satei-jikan/", label: "車査定の所要時間" },
              { href: "/guide/rieki-ritsu/", label: "中古車販売の利益率" },
              { href: "/guide/kasoukou/", label: "過走行車の買取" },
              { href: "/guide/shitadori-shiwake/", label: "車の下取りの仕訳" },
              { href: "/guide/hoken/", label: "車の売却と自動車保険" },
              { href: "/guide/satei-sho/", label: "車の査定書（査定証）" },
              { href: "/guide/yushutsu/", label: "車の輸出と買取" },
              { href: "/guide/shutchou-satei/", label: "車の出張査定" },
              { href: "/guide/suibotsusha/", label: "水没車・冠水車の買取" },
              { href: "/guide/keiyakusho/", label: "車買取の契約書" },
              { href: "/guide/satei-kijun/", label: "車の査定基準" },
              { href: "/guide/aimitsumori/", label: "車買取の相見積もり" },
              { href: "/guide/zouyozei/", label: "車の贈与と贈与税" },
              { href: "/guide/online-satei/", label: "車のオンライン査定" },
              { href: "/guide/ininjo/", label: "車買取の委任状" },
              { href: "/guide/ryoshusho/", label: "車買取の領収書" },
              { href: "/guide/zensonsha/", label: "全損車の買取" },
              { href: "/guide/takaku-uru/", label: "車を高く売る方法" },
              { href: "/guide/recycle-yotakukin/", label: "リサイクル預託金" },
              { href: "/guide/campaign/", label: "車買取のキャンペーン" },
              { href: "/guide/juminhyo/", label: "車の売却と住民票" },
            ]}
          />
          <FooterCol
            title="当サイトについて"
            links={[
              { href: "/about/", label: "運営者情報" },
              { href: "/content-policy/", label: "コンテンツ制作ポリシー" },
              { href: "/terms/", label: "利用規約" },
              { href: "/privacy/", label: "プライバシーポリシー" },
            ]}
          />
          <div>
            <p className="mb-3 font-display text-sm tracking-widest text-chalk">運営</p>
            <p className="text-[13px] leading-relaxed text-steel-300">
              {OPERATOR.name}
              <br />
              {OPERATOR.address}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-steel-400">
              掲載する業者情報は、各社の公式サイトで一次確認した内容に限定し、確認日を記載しています。口コミ・体験談の創作は行いません。
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-steel-700 pt-6 text-xs text-steel-400">
          <p>
            本サイトはプロモーション（PR）を含みます。掲載内容は、確認日時点の各社公式サイトの記載にもとづいています。ご利用前に、各社公式サイトにて最新情報をご確認ください。
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} {OPERATOR.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
