import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import BookingButtons from "@/components/BookingButtons";
import { rooms, getRoomBySlug, getOtherRooms, formatPrice, packDiscountPercent, options } from "@/data/rooms";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return {};
  return {
    title: `${room.nameJa} - ${room.area} | Pokabeya`,
    description: room.tagline,
  };
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  const others = getOtherRooms(slug);
  // 1卓のみの部屋ではテーブル追加を提供できない。加えて部屋ごとの除外指定も反映する
  const roomOptions = options.filter(
    (opt) =>
      (!opt.multiTableOnly || (room.tables ?? 1) >= 2) &&
      !room.excludedOptions?.includes(opt.name)
  );

  return (
    <>
      <Nav showBack />

      {/* Hero */}
      <div className="pt-[108px] pb-[60px] px-4 sm:px-10 max-w-[1200px] mx-auto">
        <div className="text-xs text-mid mb-6 flex items-center gap-2">
          <Link href="/" className="text-mid hover:text-black transition-colors">Pokabeya</Link>
          <span>/</span>
          <span>{room.nameJa}</span>
        </div>
        <div className="flex items-end gap-4 mb-2">
          <h1 className="font-[family-name:var(--font-playfair)] italic text-[clamp(2rem,5vw,3.2rem)] font-bold text-black leading-tight">
            {room.name}
          </h1>
          <span className="text-sm text-mid mb-1.5">{room.area}</span>
        </div>
        <p className="text-sm text-gray mt-3">{room.tagline}</p>
        <div className="flex flex-col gap-1.5 mt-4">
          {room.accessLines.map((line) => (
            <div key={line} className="flex items-center gap-2 text-sm text-dark">
              <svg className="w-[18px] h-[18px] text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {line}
            </div>
          ))}
        </div>
        <div className="flex gap-6 flex-wrap mt-7 pt-7 border-t border-light">
          {[
            { icon: clockIcon, text: room.hoursLabel ?? "24時間営業" },
            { icon: rfidIcon, text: "RFID完備" },
            {
              icon: usersIcon,
              text: room.maxGuestsUpper
                ? `最大${room.maxGuests}名〜${room.maxGuestsUpper}名`
                : `最大${room.maxGuests}名`,
            },
            ...(room.tables
              ? [{ icon: tableIcon, text: room.tablesLabel ?? `${room.tables}テーブル常備` }]
              : []),
            { icon: videoIcon, text: "配信OK" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-sm text-gray">
              <span className="w-[18px] h-[18px] text-black">{item.icon}</span>
              {item.text}
            </div>
          ))}
        </div>
      </div>

      {/* Gallery */}
      <ScrollReveal>
      <div className="px-4 sm:px-10 pb-[60px] max-w-[1200px] mx-auto">
        {/* PC: 3列×2行 */}
        <div className="hidden sm:grid grid-cols-3 grid-rows-2 gap-2 rounded-2xl overflow-hidden h-[480px]">
          <div className="row-span-2 relative">
            {room.images[0] ? (
              <Image src={room.images[0]} alt={`${room.nameJa} メイン`} fill sizes="40vw" className="object-cover" />
            ) : (
              <div className="w-full h-full bg-off" />
            )}
          </div>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="relative">
              {room.images[i] ? (
                <Image src={room.images[i]} alt={`${room.nameJa} 写真${i + 1}`} fill sizes="30vw" className="object-cover" />
              ) : (
                <div className="w-full h-full bg-off" />
              )}
            </div>
          ))}
        </div>
        {/* モバイル: メイン1枚 + サムネイル3枚×2段の計7枠。写真が足りない枠は準備中表示 */}
        <div className="sm:hidden grid grid-cols-3 grid-rows-[180px_84px_84px] gap-1.5 rounded-2xl overflow-hidden">
          <div className="col-span-3 relative">
            {room.images[0] ? (
              <Image src={room.images[0]} alt={room.nameJa} fill sizes="100vw" className="object-cover" />
            ) : (
              <div className="w-full h-full bg-off flex items-center justify-center text-xs text-mid">
                写真準備中
              </div>
            )}
          </div>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="relative">
              {room.images[i] ? (
                <Image src={room.images[i]} alt={`${room.nameJa} 写真${i + 1}`} fill sizes="33vw" className="object-cover" />
              ) : (
                <div className="w-full h-full bg-off flex items-center justify-center text-[0.6rem] text-mid">
                  準備中
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>

      {/* Content */}
      <ScrollReveal>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          {/* Main */}
          <div>
            {/* About */}
            <div className="mb-14">
              <h2 className="text-lg font-semibold text-black mb-5 flex items-center gap-2.5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                スペースについて
              </h2>
              <p className="text-sm text-gray leading-[1.9] whitespace-pre-line">{room.description}</p>
            </div>

            {/* Equipment */}
            <div className="mb-14">
              <h2 className="text-lg font-semibold text-black mb-5 flex items-center gap-2.5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                設備・アメニティ
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {room.equipment.map((eq) => (
                  <div key={eq} className="bg-off rounded-xl p-4 flex items-center gap-2.5">
                    <svg className="w-5 h-5 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span className="text-sm text-dark">{eq}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="mb-14">
              <h2 className="text-lg font-semibold text-black mb-5 flex items-center gap-2.5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 1v22" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                料金プラン
              </h2>
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-light">
                    <th className="text-left text-xs text-mid tracking-wider font-semibold py-2.5 px-4">区分</th>
                    <th className="text-left text-xs text-mid tracking-wider font-semibold py-2.5 px-4">料金</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-light">
                    <td className="py-3.5 px-4 text-sm text-dark">平日</td>
                    <td className="py-3.5 px-4">
                      <span className="text-xl font-bold text-black">{formatPrice(room.pricing.weekday)}</span>
                      <span className="text-xs text-mid ml-1">/ 1h</span>
                    </td>
                  </tr>
                  <tr className="bg-black rounded-lg">
                    <td className="py-3.5 px-4 text-sm text-white rounded-l-lg">金土日祝日</td>
                    <td className="py-3.5 px-4 rounded-r-lg">
                      <span className="text-xl font-bold text-white">{formatPrice(room.pricing.weekend)}</span>
                      <span className="text-xs text-[#999] ml-1">/ 1h</span>
                    </td>
                  </tr>
                </tbody>
              </table>

              <h3 className="text-sm font-semibold mt-7 mb-1">パック料金</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
                {room.packs.map((pack) => (
                  <div key={pack.hours} className="border border-light rounded-xl p-3.5">
                    <p className="text-xs text-mid text-center">{pack.hours}時間パック</p>
                    {/* お得感を出すため、通常料金からの割引率を料金表の上に赤字で添える */}
                    <p className="text-[0.68rem] font-semibold text-red-600 mb-2 text-center">
                      通常料金より{packDiscountPercent(room.pricing.weekday, pack.hours, pack.weekday)}%OFF!
                    </p>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[0.62rem] text-mid">平日</span>
                      <span className="text-sm font-bold text-black">{formatPrice(pack.weekday)}</span>
                    </div>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-[0.62rem] text-mid">金土日祝</span>
                      <span className="text-sm font-bold text-black">{formatPrice(pack.weekend)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="text-sm font-semibold mt-7 mb-1">オプション料金</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
                {roomOptions.map((opt) => (
                  <div key={opt.name} className="border border-light rounded-xl p-3.5">
                    <p className="text-sm font-semibold text-black">{opt.name}</p>
                    {opt.desc && (
                      <p className="text-[0.68rem] text-mid leading-relaxed mt-1">{opt.desc}</p>
                    )}
                    {opt.price !== undefined && (
                      <p className="text-base font-bold text-black mt-2">
                        {formatPrice(opt.price)}
                        {opt.priceNote && (
                          <span className="text-[0.62rem] text-mid font-normal ml-1">{opt.priceNote}</span>
                        )}
                      </p>
                    )}
                    {opt.tiers && (
                      <div className="mt-2 space-y-1">
                        {opt.tiers.map((tier) => (
                          <div key={tier.label} className="flex items-baseline justify-between">
                            <span className="text-[0.68rem] text-mid">{tier.label}</span>
                            <span className="text-sm font-bold text-black">{formatPrice(tier.price)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 bg-off rounded-xl text-xs text-gray leading-relaxed">
                ※ 料金は1部屋あたりの料金です（人数割りではありません）<br />
                ※ 会議室利用（ポーカーテーブル未使用時）は別料金となります<br />
                ※ 延長は予約システムまたはLINEから対応可能です
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* CTA Card */}
            <div className="border border-light rounded-2xl p-7 mb-5">
              <BookingButtons variant="stacked" />
            </div>

            {/* Access Info */}
            <div className="border border-light rounded-2xl p-7 mb-5">
              <h3 className="text-sm font-semibold text-black mb-4">アクセス情報</h3>
              <div className="flex gap-2.5 py-2.5 border-b border-light items-start">
                <svg className="w-[18px] h-[18px] text-mid mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <p className="text-xs text-mid">住所</p>
                  <p className="text-sm text-dark">
                    {room.address.zip && <>{room.address.zip}<br /></>}
                    {room.address.lines.map((line, i) => (
                      <span key={i}>{line}{i < room.address.lines.length - 1 && <br />}</span>
                    ))}
                  </p>
                </div>
              </div>
              <div className="flex gap-2.5 py-2.5 border-b border-light items-start">
                <svg className="w-[18px] h-[18px] text-mid mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <div>
                  <p className="text-xs text-mid">最寄り駅</p>
                  <p className="text-sm text-dark">{room.access}</p>
                </div>
              </div>
              <div className="flex gap-2.5 py-2.5 items-start">
                <svg className="w-[18px] h-[18px] text-mid mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <div>
                  <p className="text-xs text-mid">営業時間</p>
                  <p className="text-sm text-dark">24時間営業</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-light h-[240px] bg-off">
              <iframe
                src={room.mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>

      {/* Other Rooms */}
      <ScrollReveal>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-10 py-16 border-t border-light">
        <h3 className="text-lg font-semibold text-black mb-6">他のスペース</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {others.map((other) => {
            const cardImage = other.cardImage ?? other.images[0];
            const content = (
              <>
                <div className="relative h-28 overflow-hidden">
                  {cardImage ? (
                    <Image
                      src={cardImage}
                      alt={other.nameJa}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-light/60 flex items-center justify-center text-[0.6rem] text-mid">
                      写真準備中
                    </div>
                  )}
                </div>
                <div className="p-4 text-center">
                  <h4 className="text-sm font-semibold mb-0.5">{other.nameJa}</h4>
                  <p className="text-xs text-mid">{other.area}</p>
                </div>
              </>
            );

            // 遷移を無効にした部屋はリンクにせず、ホバー演出も出さない
            if (other.cardLinkDisabled) {
              return (
                <div key={other.slug} className="bg-off rounded-2xl overflow-hidden">
                  {content}
                </div>
              );
            }

            return (
              <Link
                key={other.slug}
                href={`/rooms/${other.slug}`}
                className="group bg-off rounded-2xl overflow-hidden hover:-translate-y-0.5 hover:shadow-lg transition-all"
              >
                {content}
              </Link>
            );
          })}
        </div>
      </div>
      </ScrollReveal>

      <Footer />
    </>
  );
}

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
const tableIcon = (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="9" rx="9" ry="4" />
    <path d="M3 9v3c0 2.2 4 4 9 4s9-1.8 9-4V9" />
  </svg>
);
