import type { Metadata } from "next";
import ScrollReveal from "./components/ScrollReveal";
import CountUp from "./components/CountUp";
import ParallaxImage from "./components/ParallaxImage";

export const metadata: Metadata = {
  title: "GLOBAL ACCENT ACADEMY | 言葉が変われば、世界が変わる。",
  description: "エリート講師陣による完全カスタマイズレッスンで、3ヶ月で実践英語力を。無料体験レッスン受付中。",
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1400&q=80",
  classroom: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80",
  meeting: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80",
  study: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
  teacher1: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
  teacher2: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
  teacher3: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  global: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1400&q=80",
  library: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1400&q=80",
  lounge: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80",
};

export default function LP2() {
  return (
    <div className="min-h-screen bg-[#0C1522] text-white">
      {/* ━━━ Header ━━━ */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-dark">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border border-[#C5A572] flex items-center justify-center">
              <span className="text-[#C5A572] text-xs font-bold">GA</span>
            </div>
            <span className="text-sm tracking-[0.2em] font-light">GLOBAL ACCENT</span>
          </div>
          <a href="#trial" className="btn-luxury text-xs px-5 py-2 rounded-full tracking-wider">
            無料体験予約
          </a>
        </div>
      </header>

      {/* ━━━ Hero ━━━ */}
      <section className="relative min-h-screen flex items-center">
        <img src={IMAGES.hero} alt="Global business" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1522]/90 via-[#0C1522]/70 to-[#0C1522]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C1522]/80 via-transparent to-[#0C1522]/30" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 pt-20">
          <div className="max-w-2xl">
            <ScrollReveal delay={200}>
              <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase mb-4">
                Premium English Academy
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight">
                言葉が変われば、
                <br />
                <span className="animate-shimmer font-normal">世界が変わる。</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <p className="mt-6 text-white/60 text-sm md:text-base leading-relaxed max-w-lg">
                エリート講師陣による完全カスタマイズレッスンで、
                <br />3ヶ月で実践的な英語力を身につける。
              </p>
            </ScrollReveal>

            <ScrollReveal delay={800}>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a href="#trial" className="btn-luxury px-8 py-4 rounded-full text-sm tracking-wider text-center">
                  無料体験レッスンを予約する
                </a>
                <a href="#courses" className="px-8 py-4 rounded-full text-sm tracking-wider border border-white/20 text-white/80 hover:bg-white/5 transition-all text-center">
                  コースを見る
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={1000}>
              <div className="mt-12 flex gap-8 md:gap-12">
                {[
                  { label: "受講生満足度", value: "98.5%" },
                  { label: "TOEIC平均UP", value: "+200" },
                  { label: "法人導入", value: "120社" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-[#C5A572] font-light text-xl md:text-2xl">{s.value}</p>
                    <p className="text-white/40 text-[10px] tracking-wider mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-subtle-float">
          <span className="text-white/30 text-[10px] tracking-[0.3em]">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#C5A572] to-transparent" />
        </div>
      </section>

      {/* ━━━ Brand Message ━━━ */}
      <section className="py-24 md:py-32 bg-[#0C1522]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase">Our Mission</p>
            <div className="luxury-divider" />
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <h2 className="text-2xl md:text-4xl font-light leading-relaxed mt-6">
              本物の英語力は、
              <br />
              <span className="text-gold-gradient">人生を変える力になる</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <p className="mt-8 text-white/50 text-sm md:text-base leading-[2] max-w-2xl mx-auto">
              GLOBAL ACCENT ACADEMYは、単なる英会話スクールではありません。
              ビジネスの第一線で活躍するプロフェッショナルのために設計された、
              完全カスタマイズ型の英語教育プログラムです。
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ━━━ Pain Points ━━━ */}
      <section className="py-24 md:py-32 bg-[#FAF8F5] text-[#1A1A1A]">
        <div className="max-w-4xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center">
              <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase">Challenges</p>
              <div className="luxury-divider" />
              <h2 className="text-2xl md:text-3xl font-light mt-6">
                英語学習で、こんな壁にぶつかっていませんか？
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid sm:grid-cols-2 gap-4">
            {[
              "英会話スクールに通ったが、実務で使えるレベルにならない",
              "ミーティングで言いたいことが英語で出てこない",
              "TOEICのスコアは高いのに、会話ができない",
              "忙しすぎて、継続的な学習時間が取れない",
              "ネイティブ講師の言っていることが半分も聞き取れない",
              "海外赴任が決まったが、英語力に不安がある",
            ].map((text, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm luxury-card">
                  <div className="w-2 h-2 bg-[#C5A572] rounded-full flex-shrink-0" />
                  <p className="text-sm md:text-base text-gray-700">{text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ Why Choose Us ━━━ */}
      <section className="py-24 md:py-32 bg-[#0C1522]">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center">
              <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase">Why Choose Us</p>
              <div className="luxury-divider" />
              <h2 className="text-2xl md:text-4xl font-light mt-6">
                選ばれる<span className="text-gold-gradient">4つ</span>の理由
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid md:grid-cols-2 gap-6">
            {[
              { icon: "01", title: "完全カスタマイズカリキュラム", desc: "あなたの業界・職種・目標に合わせて、カリキュラムをゼロから設計。ビジネスの現場で即使える英語力を最短で身につけます。" },
              { icon: "02", title: "エリート講師陣", desc: "ハーバード、オックスフォード等トップ大学出身。ビジネス経験豊富な講師のみを厳選採用。合格率わずか3%の狭き門。" },
              { icon: "03", title: "柔軟なスケジュール", desc: "早朝6時〜深夜23時まで対応。オンライン・対面を自由に選択。忙しいビジネスパーソンでも無理なく継続できます。" },
              { icon: "04", title: "成果保証プログラム", desc: "TOEIC200点UP保証。目標未達成の場合は、達成するまで無料でレッスンを延長。確実な成果にコミットします。" },
            ].map((r, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className="glass rounded-2xl p-8 h-full luxury-card">
                  <span className="text-[#C5A572] text-3xl font-light">{r.icon}</span>
                  <h3 className="text-lg font-medium mt-4">{r.title}</h3>
                  <p className="text-white/50 text-sm mt-3 leading-relaxed">{r.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ Courses ━━━ */}
      <section id="courses" className="py-24 md:py-32 bg-[#FAF8F5] text-[#1A1A1A]">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center">
              <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase">Courses</p>
              <div className="luxury-divider" />
              <h2 className="text-2xl md:text-3xl font-light mt-6">コース紹介</h2>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              { name: "Business English", title: "ビジネス英語コース", price: "月額 ¥78,000〜", features: ["商談・プレゼン英語", "メール・ドキュメント", "異文化コミュニケーション", "業界特化カリキュラム"], popular: true },
              { name: "TOEIC Intensive", title: "TOEIC集中コース", price: "月額 ¥58,000〜", features: ["200点UP保証", "弱点分析テスト", "毎週模擬試験", "専属コーチ付き"], popular: false },
              { name: "Global Leadership", title: "グローバルリーダーコース", price: "月額 ¥128,000〜", features: ["経営幹部向け", "1on1専属レッスン", "海外MBAレベル", "文化戦略コーチング"], popular: false },
            ].map((c, i) => (
              <ScrollReveal key={i} delay={i * 200}>
                <div className={`relative bg-white rounded-2xl p-6 shadow-sm luxury-card h-full ${c.popular ? "border-2 border-[#C5A572]" : "border border-gray-200"}`}>
                  {c.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C5A572] text-white text-[10px] tracking-wider px-4 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  )}
                  <p className="text-[#C5A572] text-[10px] tracking-[0.3em] uppercase">{c.name}</p>
                  <h3 className="text-lg font-medium mt-1">{c.title}</h3>
                  <p className="text-[#C5A572] text-xl font-light mt-3">{c.price}</p>
                  <ul className="mt-5 space-y-2.5">
                    {c.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-[#C5A572] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#trial" className={`mt-6 block text-center py-3 rounded-full text-sm tracking-wider transition-all ${c.popular ? "btn-luxury" : "border border-gray-300 text-gray-700 hover:border-[#C5A572] hover:text-[#C5A572]"}`}>
                    無料体験を予約
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ Teachers ━━━ */}
      <ParallaxImage src={IMAGES.library} alt="Library" className="py-32 md:py-44" overlay="bg-[#0C1522]/80">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center">
              <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase">Instructors</p>
              <div className="luxury-divider" />
              <h2 className="text-2xl md:text-4xl font-light mt-6">エリート講師陣</h2>
              <p className="mt-4 text-white/50 text-sm">採用率わずか3%。厳選されたプロフェッショナル。</p>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              { name: "James Mitchell", title: "ビジネス英語主任", career: "Harvard MBA / 元Goldman Sachs VP", img: IMAGES.teacher1 },
              { name: "Sarah Thompson", title: "TOEIC対策主任", career: "Oxford MA / TESOL認定講師 / 指導歴15年", img: IMAGES.teacher2 },
              { name: "David Chen", title: "エグゼクティブコーチ", career: "Stanford MBA / 元McKinsey Senior Consultant", img: IMAGES.teacher3 },
            ].map((t, i) => (
              <ScrollReveal key={i} delay={i * 200}>
                <div className="glass rounded-2xl overflow-hidden luxury-card">
                  <div className="img-zoom aspect-[3/4]">
                    <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="text-[#C5A572] text-[10px] tracking-[0.2em] uppercase">{t.title}</p>
                    <h3 className="text-base font-medium mt-0.5">{t.name}</h3>
                    <p className="text-white/40 text-xs mt-1.5 leading-relaxed">{t.career}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ParallaxImage>

      {/* ━━━ Stats ━━━ */}
      <section className="py-20 bg-[#0A0F1A]">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: 98, suffix: "%", label: "受講生満足度" },
              { num: 200, suffix: "pt+", label: "TOEIC平均UP" },
              { num: 120, suffix: "社", label: "法人導入実績" },
              { num: 3, suffix: "%", label: "講師採用率" },
            ].map((s, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div>
                  <CountUp end={s.num} suffix={s.suffix} className="text-[#C5A572] text-3xl md:text-4xl font-light" />
                  <p className="text-white/30 text-xs tracking-wider mt-2">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ Testimonials ━━━ */}
      <section className="py-24 md:py-32 bg-[#0C1522]">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center">
              <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase">Success Stories</p>
              <div className="luxury-divider" />
              <h2 className="text-2xl md:text-4xl font-light mt-6">受講生の声</h2>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid md:grid-cols-2 gap-6">
            {[
              { name: "K.T 様", title: "外資系IT企業 マネージャー", result: "TOEIC 650 → 890", text: "3ヶ月で240点UP。業界特化のカリキュラムのおかげで、実際のミーティングで自信を持って発言できるようになりました。" },
              { name: "M.S 様", title: "総合商社 海外事業部", result: "海外赴任に自信を持って", text: "赴任前の3ヶ月で、商談レベルの英語力を身につけることができました。現地でも「英語が上手」と褒められています。" },
              { name: "Y.N 様", title: "スタートアップCEO", result: "海外投資家へのピッチ成功", text: "グローバルリーダーコースで英語プレゼン力を磨き、海外VCからの資金調達に成功。ビジネスの可能性が大きく広がりました。" },
              { name: "A.I 様", title: "外資系コンサル 入社", result: "TOEIC 580 → 920", text: "英語力が足りず諦めかけていた外資系への転職。6ヶ月の集中プログラムで340点UP。見事内定を勝ち取れました。" },
            ].map((r, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className="glass rounded-2xl p-6 h-full flex flex-col">
                  <div className="inline-flex items-center gap-2 bg-[#C5A572]/10 text-[#C5A572] text-xs px-3 py-1 rounded-full self-start mb-4">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    {r.result}
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed flex-1">{r.text}</p>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-white/80 text-sm">{r.name}</p>
                    <p className="text-white/30 text-xs">{r.title}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ Trial CTA ━━━ */}
      <section id="trial" className="relative py-24 md:py-32">
        <img src={IMAGES.lounge} alt="Premium lounge" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0C1522]/80" />
        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          <ScrollReveal>
            <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase">Free Trial Lesson</p>
            <div className="luxury-divider" />
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <h2 className="text-2xl md:text-4xl font-light mt-6 leading-relaxed">
              まずは無料体験レッスンで
              <br />
              <span className="text-gold-gradient">違いを実感してください</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <p className="mt-6 text-white/50 text-sm leading-relaxed">
              60分の無料体験レッスン + 英語力診断テスト + 学習プラン提案
              <br />
              <span className="text-white/30 text-xs">※無理な勧誘は一切ございません</span>
            </p>
          </ScrollReveal>

          {/* Simple Form */}
          <ScrollReveal delay={600}>
            <div className="mt-10 max-w-md mx-auto glass rounded-2xl p-6">
              <div className="space-y-3">
                <input type="text" placeholder="お名前" className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C5A572]" />
                <input type="email" placeholder="メールアドレス" className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C5A572]" />
                <input type="tel" placeholder="電話番号" className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C5A572]" />
                <select className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white/60 text-sm focus:outline-none focus:border-[#C5A572]">
                  <option value="">ご希望のコース</option>
                  <option value="business">ビジネス英語コース</option>
                  <option value="toeic">TOEIC集中コース</option>
                  <option value="global">グローバルリーダーコース</option>
                </select>
                <button className="btn-luxury w-full py-4 rounded-full text-sm tracking-wider">
                  無料体験レッスンを予約する
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ━━━ FAQ ━━━ */}
      <section className="py-24 md:py-32 bg-[#FAF8F5] text-[#1A1A1A]">
        <div className="max-w-3xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center">
              <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase">FAQ</p>
              <div className="luxury-divider" />
              <h2 className="text-2xl md:text-3xl font-light mt-6">よくある質問</h2>
            </div>
          </ScrollReveal>

          <div className="mt-12 space-y-3">
            {[
              { q: "英語初心者でも受講できますか？", a: "はい。レベルチェックテストを行い、お一人ひとりに合ったカリキュラムを作成します。初心者から上級者まで、どのレベルの方にも対応しています。" },
              { q: "オンラインレッスンは対応していますか？", a: "はい。対面・オンラインを自由にお選びいただけます。海外出張中でもレッスンを継続できるため、多くのビジネスパーソンにご好評いただいています。" },
              { q: "TOEIC200点UP保証の条件は？", a: "所定のカリキュラムを受講し、課題を提出された方が対象です。保証期間内に目標未達成の場合は、達成するまで追加レッスンを無料でご提供します。" },
              { q: "法人での導入は可能ですか？", a: "はい。120社以上の法人導入実績があります。社員研修プランや福利厚生プラン等、貴社のニーズに合わせたカスタムプランをご提案いたします。" },
              { q: "途中解約はできますか？", a: "はい。契約期間途中での解約も可能です。未消化分のレッスン料は日割りで返金いたしますので、安心してお申し込みいただけます。" },
            ].map((faq, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <details className="group bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <summary className="flex items-center justify-between p-5">
                    <span className="font-medium text-sm md:text-base">{faq.q}</span>
                    <span className="faq-icon text-[#C5A572] transition-transform ml-3 flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-5 pb-5 pt-2 border-t border-gray-100">
                    <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ Company ━━━ */}
      <section className="py-24 md:py-32 bg-[#0C1522]">
        <div className="max-w-3xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center">
              <p className="text-[#C5A572] text-xs tracking-[0.4em] uppercase">Company</p>
              <div className="luxury-divider" />
              <h2 className="text-2xl md:text-3xl font-light mt-6">会社概要</h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="mt-12 glass rounded-2xl p-6 md:p-8">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ["会社名", "GLOBAL ACCENT ACADEMY 株式会社"],
                    ["所在地", "東京都港区六本木○-○-○ ○○タワー 28F"],
                    ["代表者", "代表取締役 田中 慎一"],
                    ["設立", "2018年1月"],
                    ["事業内容", "英語教育事業 / 法人研修事業 / オンライン教育"],
                    ["講師数", "48名（うちネイティブ講師32名）"],
                    ["受講生数", "累計3,200名以上"],
                  ].map(([label, value]) => (
                    <tr key={label} className="border-b border-white/5 last:border-0">
                      <th className="text-left text-white/40 font-normal py-3 pr-4 w-28 align-top">{label}</th>
                      <td className="text-white/80 py-3">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ━━━ Footer ━━━ */}
      <footer className="py-16 bg-[#080D16] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full border border-[#C5A572] flex items-center justify-center">
              <span className="text-[#C5A572] text-xs font-bold">GA</span>
            </div>
            <span className="text-sm tracking-[0.2em] font-light text-white/60">GLOBAL ACCENT ACADEMY</span>
          </div>
          <div className="flex items-center justify-center gap-6 text-white/30 text-xs">
            <a href="#" className="hover:text-[#C5A572] transition-colors">プライバシーポリシー</a>
            <a href="#" className="hover:text-[#C5A572] transition-colors">特定商取引法に基づく表記</a>
            <a href="#" className="hover:text-[#C5A572] transition-colors">お問い合わせ</a>
          </div>
          <p className="mt-8 text-white/20 text-[10px] tracking-wider">
            &copy; 2026 GLOBAL ACCENT ACADEMY. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* ━━━ Floating CTA ━━━ */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden glass-dark p-3 z-50">
        <a href="#trial" className="btn-luxury w-full block text-center py-3.5 rounded-full text-sm tracking-wider">
          無料体験レッスンを予約する
        </a>
      </div>
    </div>
  );
}
