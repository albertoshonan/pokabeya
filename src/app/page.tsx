import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import BookingButtons from "@/components/BookingButtons";
import RfidSection from "@/components/RfidSection";
import { rooms, formatPrice } from "@/data/rooms";
import { LINE_URL } from "@/data/links";

// 料金は部屋ごとに異なるため、トップでは最安値から「〜」で示す
const pricingPlans = [
  { label: "平日", price: Math.min(...rooms.map((r) => r.pricing.weekday)), featured: false },
  { label: "金土日祝日", price: Math.min(...rooms.map((r) => r.pricing.weekend)), featured: true },
];

const steps = [
  {
    step: "STEP 1",
    title: "予約",
    desc: "WEBまたはLINEから予約",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    step: "STEP 2",
    title: "入室",
    desc: <>誰にも会わず<br />暗証番号で解錠・入室</>,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <polyline points="10 17 15 12 10 7" />
        <line x1="15" y1="12" x2="3" y2="12" />
      </svg>
    ),
  },
  {
    step: "STEP 3",
    title: "プレイ",
    desc: <>充実した環境で<br />仲間とポーカーを楽しむ</>,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M12 12h.01" />
      </svg>
    ),
  },
  {
    step: "STEP 4",
    title: "退室",
    desc: <>時間までに退出<br />他のグループと被ることはありません</>,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
    ),
  },
];

const faqs = [
  {
    q: "ポーカーが初めてでも大丈夫ですか？",
    a: "はい、もちろんです。RFIDテーブルが自動でカードを読み取るので、ルールさえ覚えればすぐにお楽しみいただけます。LINEでのサポートも対応しています。",
  },
  {
    q: "持ち物は必要ですか？",
    a: "手ぶらでOKです。チップ・カード・テーブルなど全て完備しています。飲食の持ち込みも自由です。",
  },
  {
    q: "何人から利用できますか？",
    a: "1名様からご利用可能です。最大20名まで対応しています（部屋により異なります）。料金は1部屋あたりの料金なので、人数が多いほどお得です。",
  },
  {
    q: "配信はできますか？",
    a: "はい、配信カメラを完備しています。YouTube等での配信に対応しています。",
  },
  {
    q: "予約のキャンセルはできますか？",
    a: "予約システムまたはLINEからキャンセルが可能です。詳しくはLINEでお問い合わせください。",
  },
];

export default function Home() {
  return (
    <>
      <Nav />

      {/* Hero */}
      <section className="pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[480px]">
          {/* Left: Text */}
          <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-16">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h1 className="text-[clamp(2rem,4vw,2.8rem)] text-black leading-[1.3]">
                <span className="block font-[family-name:var(--font-playfair)] italic">Your Private</span>
                <span className="block font-[family-name:var(--font-playfair)] italic">Poker Room</span>
              </h1>
              {/* 見出しだけだと余白が寂しいので、ロゴを並べて締める */}
              <Image
                src="/images/logo-dark.png"
                alt="Pokabeya"
                width={256}
                height={256}
                className="w-24 sm:w-28 lg:w-32 h-auto shrink-0"
                priority
              />
            </div>
            <p className="text-sm font-medium text-dark mb-3">
              完全無人・RFID完備のプライベート空間
            </p>
            <p className="text-sm text-mid leading-relaxed mb-8">
              集めてくるのは仲間だけ。<br />
              カード、チップ、オートシャフラー全て完備。<br />
              手ぶらで来て、すぐにポーカーを始められます。
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-light text-dark text-sm px-6 py-3.5 rounded-full hover:border-black transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span>LINE予約</span>
                <span className="text-xs text-mid">(PayPay Only)</span>
              </Link>
              <Link
                href="https://reserva.be/pokerbear"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white text-sm px-6 py-3.5 rounded-full hover:opacity-80 transition-opacity flex items-center gap-2"
              >
                <span>ネット予約</span>
                <span className="text-xs text-white/60">(クレカonly)</span>
              </Link>
              {/* 電話番号は廃止済みのため、電話希望の方も公式LINEで受ける */}
              <Link
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-light text-dark text-sm px-6 py-3.5 rounded-full hover:border-black transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
                </svg>
                <span>電話予約</span>
                <span className="text-xs text-mid">(PayPay Only)</span>
              </Link>
            </div>
          </div>
          {/* Right: Image */}
          <div className="relative min-h-[340px] md:min-h-0">
            <Image
              src="/images/hero-top.jpg"
              alt="Pokabeya ポーカールーム"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
              priority
            />
          </div>
        </div>
        {/* Features Bar */}
        <div className="grid grid-cols-2 md:grid-cols-3 border-t border-b border-light">
          {[
            { icon: homeIcon, text: "駅チカ", sub: "都内5店舗展開" },
            { icon: clockIcon, text: "24時間営業", sub: "※一部特例あり" },
            { icon: rfidIcon, text: "RFID搭載テーブル", sub: null },
            { icon: videoIcon, text: "YouTube配信/撮影OK", sub: null },
            { icon: gemIcon, text: <>ラグジュアリーな<br className="md:hidden" />ポーカーテーブル</>, sub: null },
            { icon: shieldIcon, text: "完全無人プライベート空間", sub: null },
          ].map((item, i) => (
            <div
              key={i}
              className={`flex flex-col items-center gap-2 py-6 border-light ${
                i % 2 === 0 ? "max-md:border-r" : ""
              } ${i < 4 ? "max-md:border-b" : ""} ${
                i % 3 !== 2 ? "md:border-r" : ""
              } ${i < 3 ? "md:border-b" : ""}`}
            >
              <span className="w-6 h-6 text-black">{item.icon}</span>
              <span className="text-sm text-dark font-medium text-center">{item.text}</span>
              {item.sub && <span className="text-[0.65rem] text-dark font-medium -mt-1">{item.sub}</span>}
            </div>
          ))}
        </div>
      </section>

      {/* Spaces */}
      <ScrollReveal>
        <section id="spaces" className="max-w-[1200px] mx-auto px-5 sm:px-10 py-20">
          <div className="mb-14">
            <p className="text-xs tracking-[0.15em] text-mid mb-1">SPACES</p>
            <h2 className="font-[family-name:var(--font-playfair)] italic text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold text-black leading-tight">
              Our Rooms
            </h2>
            <p className="text-sm text-mid mt-1">スペース紹介</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {rooms.map((room) => {
              const cardImage = room.cardImage ?? room.images[0];
              const content = (
                <>
                  <div className="relative h-32 overflow-hidden">
                    {cardImage ? (
                      <Image
                        src={cardImage}
                        alt={room.nameJa}
                        fill
                        sizes="(max-width: 640px) 50vw, 20vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-light/60 flex items-center justify-center text-[0.65rem] text-mid">
                        写真準備中
                      </div>
                    )}
                    {room.statusBadge && (
                      <>
                        <div className="absolute inset-0 bg-white/60" aria-hidden="true" />
                        <span className="absolute inset-x-2 top-1/2 -translate-y-1/2 bg-black/85 text-white text-[0.62rem] leading-snug font-medium text-center px-2 py-1.5 rounded-md">
                          {room.statusBadge}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="p-4">
                    <h4 className="text-sm font-semibold text-dark mb-0.5">{room.nameJa}</h4>
                    <p className="text-xs text-mid">{room.area}</p>
                  </div>
                </>
              );

              // 遷移を無効にした部屋はリンクにせず、ホバー演出も出さない
              if (room.cardLinkDisabled) {
                return (
                  <div key={room.slug} className="bg-off rounded-2xl overflow-hidden text-center">
                    {content}
                  </div>
                );
              }

              return (
                <Link
                  key={room.slug}
                  href={`/rooms/${room.slug}`}
                  className="group bg-off rounded-2xl overflow-hidden text-center hover:-translate-y-0.5 hover:shadow-lg transition-all"
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* Pricing */}
      <ScrollReveal>
        <section id="pricing" className="max-w-[1200px] mx-auto px-5 sm:px-10 py-20">
          <div className="mb-14">
            <p className="text-xs tracking-[0.15em] text-mid mb-1">PRICING</p>
            <h2 className="font-[family-name:var(--font-playfair)] italic text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold text-black leading-tight">
              Plans
            </h2>
            <p className="text-sm text-mid mt-1">料金プラン ※ミタベヤ、アキバベヤの場合</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {pricingPlans.map((plan) => (
              <div
                key={plan.label}
                className={`rounded-2xl p-7 text-center transition-all ${
                  plan.featured
                    ? "bg-black text-white sm:scale-[1.03]"
                    : "border border-light"
                }`}
              >
                <p className={`text-xs tracking-widest mb-1.5 ${plan.featured ? "text-[#666]" : "text-mid"}`}>
                  {plan.label}
                </p>
                <p className={`text-3xl font-bold leading-tight ${plan.featured ? "text-white" : "text-black"}`}>
                  {formatPrice(plan.price)}
                  <span className="text-xl">〜</span>
                </p>
                <p className={`text-xs mb-1.5 ${plan.featured ? "text-[#ccc]" : "text-mid"}`}>/ 1h</p>
                <p className={`text-xs ${plan.featured ? "text-[#888]" : "text-gray"}`}>部屋により異なります</p>
              </div>
            ))}
          </div>
          <div className="bg-off rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <div className="text-xs text-gray leading-relaxed">
              ※ 料金は1部屋あたりの料金です（人数割りではありません）<br />
              ※ パック料金・オプション料金は各部屋のページをご覧ください<br />
              ※ 延長は公式LINEにて承ります
            </div>
            {/* 左の注記より目立たせたいので一段大きい文字にする */}
            <div className="text-sm text-dark leading-relaxed">
              <p className="mb-1">
                <span className="font-semibold">キャンセルポリシー</span>
                <span className="text-gray">　※下記のキャンセル料が合計金額にかかって参ります</span>
              </p>
              <p>3日前　10%</p>
              <p>2日前　25%</p>
              <p>1日前　50%</p>
              <p>当日　100%</p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* RFID */}
      <ScrollReveal>
        <RfidSection />
      </ScrollReveal>

      {/* Flow */}
      <ScrollReveal>
        <section id="flow" className="max-w-[1200px] mx-auto px-5 sm:px-10 py-20">
          <div className="mb-14">
            <p className="text-xs tracking-[0.15em] text-mid mb-1">FLOW</p>
            <h2 className="font-[family-name:var(--font-playfair)] italic text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold text-black leading-tight">
              How It Works
            </h2>
            <p className="text-sm text-mid mt-1">ご利用の流れ</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-off rounded-2xl p-7 text-center">
                <p className="text-[0.62rem] tracking-widest text-mid mb-2.5">{s.step}</p>
                <div className="w-[52px] h-[52px] bg-white rounded-full mx-auto mb-3 flex items-center justify-center text-black">
                  {s.icon}
                </div>
                <h4 className="text-base font-semibold">{s.title}</h4>
                <p className="text-xs text-gray mt-1.5">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* FAQ */}
      <ScrollReveal>
        <section id="faq" className="max-w-[1200px] mx-auto px-5 sm:px-10 py-20">
          <div className="mb-14">
            <p className="text-xs tracking-[0.15em] text-mid mb-1">FAQ</p>
            <h2 className="font-[family-name:var(--font-playfair)] italic text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold text-black leading-tight">
              Questions
            </h2>
            <p className="text-sm text-mid mt-1">よくある質問</p>
          </div>
          <div className="max-w-2xl">
            {/* details/summary なので開閉にJSが要らず、Server Componentのまま動く */}
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-light">
                <summary className="flex items-start gap-2.5 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="font-[family-name:var(--font-playfair)] italic font-bold text-base text-black shrink-0">
                    Q
                  </span>
                  <p className="text-[0.95rem] font-medium text-dark flex-1">{faq.q}</p>
                  <svg
                    className="w-4 h-4 mt-1 shrink-0 text-mid transition-transform duration-200 group-open:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <p className="text-sm text-gray pb-5 pl-7 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
      <section className="bg-off text-center py-24 px-5">
        <p className="text-xs tracking-[0.5em] text-mid mb-9">P O K A B E Y A</p>
        <h2 className="font-[family-name:var(--font-playfair)] italic text-[clamp(2.5rem,6vw,4.5rem)] font-normal text-black mb-5">
          Book Now
        </h2>
        <p className="text-sm text-gray mb-10">完全無人 RFID ポーカールーム</p>
        <div className="flex gap-3 flex-wrap justify-center">
          {/* 3つ目のLINE予約ボタンは、下の電話案内と役割が重なるため省く */}
          <BookingButtons variant="wide" omitPhoneButton />
        </div>
        {/* 電話番号を廃止したため、電話希望の導線として公式LINEへ誘導する */}
        <div className="mt-12 flex flex-col items-center gap-4">
          <p className="text-xs text-gray">お電話ご希望の方は公式LINEへ📞ください！</p>
          <Link
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#06C755] text-white text-sm font-medium px-8 py-3.5 rounded-full hover:brightness-95 transition-[filter] flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            LINE ともだち追加
          </Link>
        </div>
      </section>
      </ScrollReveal>

      <Footer />
    </>
  );
}

const homeIcon = (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);
const clockIcon = (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const rfidIcon = (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
const usersIcon = (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const videoIcon = (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17" />
    <rect x="1" y="5" width="15" height="14" rx="2" />
  </svg>
);
const gemIcon = (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3h12l4 6-10 12L2 9z" />
    <path d="M2 9h20" />
    <path d="M12 3 8 9l4 12 4-12z" />
  </svg>
);
const shieldIcon = (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
