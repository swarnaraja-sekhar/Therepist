import { useEffect, useState } from 'react';
import { Play, Calendar, Users, Star, Heart,Lock, Flower2, HeadphonesIcon, Shield, Leaf, MessageCircle, Brain, BookOpen, Bell, HelpCircle, Send, Sparkles, Zap, Plus, Minus, Monitor, Clock, User, Phone, MapPin, Mail, Award } from 'lucide-react';

function App() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // ── Scroll reveal observer ──
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          } else {
            // Remove 'visible' class when elements leave the viewport to trigger animations on back scroll
            entry.target.classList.remove('visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    const observeElements = () => {
      document.querySelectorAll('.reveal').forEach((el) => {
        observer.observe(el);
      });
    };

    observeElements();

    // Use a MutationObserver to automatically track and observe dynamic additions/changes (like HMR) without needing a page refresh
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
  return (
    <div className="min-h-screen bg-[#111311] text-white font-sans" style={{ fontFamily: 'Inter, sans-serif' }}>

      {/* ─── NAVIGATION ─── */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 lg:px-16">
        {/* Logo */}
        <div className="flex items-center gap-1 text-white">
          <div style={{ fontFamily: '"Playfair Display", serif' }} className="text-3xl font-semibold tracking-widest">JR</div>
          <div className="ml-1 pl-3 border-l border-[#c9a97a]/40 flex flex-col text-[9px] tracking-[0.25em] leading-tight text-white/90 uppercase">
            <span>Jennifer Rankin</span>
            <span>Therapy</span>
          </div>
        </div>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center gap-8 text-[11px] font-semibold tracking-widest text-white/80">
          {['About', 'Services', 'How It Works', 'Testimonials', 'FAQs', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="hover:text-[#c9a97a] transition-colors duration-200 uppercase">
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button className="hidden lg:block bg-[#c9a97a] text-[#111311] px-6 py-3 rounded-full text-[11px] font-bold tracking-widest hover:bg-[#b89468] transition-colors duration-200 uppercase">
          Book a Session
        </button>
      </nav>

      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-screen overflow-hidden">

        {/* Full-bleed Hero Image (right half) */}
        <div className="absolute inset-0">
          <img
            src="/hero (2).jpeg"
            alt="Therapy session - woman sitting peacefully"
            className="absolute top-0 h-full object-cover"
            style={{ width: '100%', right: '0', objectPosition: '70% center' }}
          />
          {/* Left dark gradient — solid dark for text area, fades into image */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, #111311 30%, #111311f0 42%, #111311aa 52%, #11131155 62%, transparent 76%)'
          }} />
          {/* Bottom gradient */}
          <div className="absolute inset-x-0 bottom-0 h-40" style={{
            background: 'linear-gradient(to top, #111311 0%, transparent 100%)'
          }} />
          {/* Top gradient */}
          <div className="absolute inset-x-0 top-0 h-32" style={{
            background: 'linear-gradient(to bottom, #111311 0%, transparent 100%)'
          }} />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center min-h-screen">
          <div className="w-full pt-28 pb-16 flex flex-col lg:flex-row items-center lg:items-stretch">

            {/* Left Text Content */}
            <div className="flex flex-col justify-center w-full lg:w-[46%] px-6 md:px-12 lg:pl-16 lg:pr-6">

              {/* Eyebrow */}
              <div className="hero-item flex items-center gap-2 mb-6" style={{ animationDelay: '0.1s' }}>
                <Flower2 size={14} className="text-[#c9a97a]" />
                <span className="text-[#c9a97a] text-[11px] font-bold tracking-[0.2em] uppercase">
                  Therapy for High-Achieving Adults
                </span>
              </div>

              {/* Headline */}
              <h1 style={{ fontFamily: '"Playfair Display", serif', animationDelay: '0.25s' }}
                className="hero-item text-[4.2rem] xl:text-[5rem] font-medium leading-[1.08] text-white mb-2">
                Finally feel like<br />
                <span className="italic text-[#dcd1c4]">yourself</span> again.
              </h1>

              {/* Divider Line */}
              <div className="hero-item w-16 h-[2px] bg-[#c9a97a] mt-5 mb-7" style={{ animationDelay: '0.4s' }} />

              {/* Subheading */}
              <p className="hero-item text-white/75 text-[1.05rem] leading-relaxed mb-10 max-w-[430px]" style={{ animationDelay: '0.45s' }}>
                Personalized, results-driven therapy to help you overcome anxiety, burnout, and emotional overwhelm—
                so you can live with clarity, connection, and confidence.
              </p>

              {/* Feature Pills */}
              {/* eslint-disable-next-line */}
              <div className="hero-item flex flex-wrap gap-x-7 gap-y-4 mb-12" style={{ animationDelay: '0.55s' }}>
                {[
                  { icon: <Users size={16} />, label: 'Personalized\nCare' },
                  { icon: <Shield size={16} />, label: 'Evidence-Based\nApproach' },
                  { icon: <Flower2 size={16} />, label: 'Compassionate\nSupport' },
                ].map(({ icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full border border-[#c9a97a]/40 flex items-center justify-center text-[#c9a97a] shrink-0">
                      {icon}
                    </div>
                    <span className="text-[13px] text-white/80 leading-snug whitespace-pre-line">{label}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              {/* eslint-disable-next-line */}
              <div className="hero-item flex flex-wrap items-center gap-6 mb-14" style={{ animationDelay: '0.65s' }}>
                <button className="bg-[#c9a97a] text-[#111311] px-8 py-4 rounded-full text-[12px] font-bold tracking-widest hover:bg-[#b89468] transition-all duration-200 flex items-center gap-3 shadow-lg hover:shadow-[#c9a97a]/20 hover:shadow-xl uppercase">
                  Book Your Free 15-Min Consultation
                  <span className="text-base">→</span>
                </button>
                <button className="flex items-center gap-3 group">
                  <div className="w-12 h-12 rounded-full border border-[#c9a97a]/50 flex items-center justify-center text-white group-hover:bg-[#c9a97a] group-hover:text-[#111311] group-hover:border-transparent transition-all duration-200">
                    <Play size={16} fill="currentColor" className="ml-0.5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold tracking-widest mb-0.5 uppercase">Watch Video</div>
                    <div className="text-[13px] text-white/60">See how therapy can help</div>
                  </div>
                </button>
              </div>

              {/* Social Proof Strip */}
              {/* eslint-disable-next-line */}
              <div className="hero-item flex items-center gap-5" style={{ animationDelay: '0.75s' }}>
                <div className="flex -space-x-3">
                  {[12, 22, 32, 42].map((n) => (
                    <div key={n} className="w-11 h-11 rounded-full border-2 border-[#111311] overflow-hidden bg-[#2a3028]">
                      <img src={`https://i.pravatar.cc/80?img=${n}`} alt="Client" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5 mb-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={13} fill="#c9a97a" className="text-[#c9a97a]" />
                    ))}
                  </div>
                  <div className="text-[13px] font-semibold">Trusted by 200+ clients</div>
                  <div className="text-[12px] text-white/55">4.9 average rating</div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ─── FLOATING STAT CARDS (right edge, vertically centered) ─── */}
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 flex-col gap-3 w-[250px]">
          {[
            { icon: <Calendar size={20} />, title: 'Only 3 openings left this month', sub: 'Limited availability' },
            { icon: <Users size={20} />, title: '200+ Clients Helped', sub: 'Transforming lives' },
            { icon: <Star size={20} />, title: '4.9 / 5 Rating', sub: 'Average client experience' },
            { icon: <Heart size={20} />, title: 'Most clients see results within 6 sessions', sub: 'Lasting change is possible' },
          ].map(({ icon, title, sub }) => (
            <div key={title}
              className="flex items-center gap-4 px-5 py-4 cursor-default"
              style={{
                background: 'rgba(242, 239, 232, 0.94)',
                backdropFilter: 'blur(12px)',
                borderRadius: '14px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
              }}>
              <div className="w-11 h-11 rounded-full flex items-center justify-center text-white shrink-0"
                style={{ background: '#3a4e38' }}>
                {icon}
              </div>
              <div>
                <div className="font-bold text-[#1a2418] leading-snug mb-0.5"
                  style={{ fontSize: '13px' }}>{title}</div>
                <div className="text-[#6b7a68]"
                  style={{ fontSize: '11.5px' }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* ─── TRUST BANNER ─── */}
      <div className="bg-[#f0ebe3] text-[#1e241e] py-7 border-b border-[#d8d3cb]">
        <div className="max-w-7xl mx-auto px-8 lg:px-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Lock size={26} strokeWidth={1.5} />, main: 'Your privacy is protected.', sub: '100% confidential & secure.' },
            { icon: <Flower2 size={26} strokeWidth={1.5} />, main: 'A safe, supportive space', sub: 'where real healing begins.' },
            { icon: <HeadphonesIcon size={26} strokeWidth={1.5} />, main: 'AI Assistant available 24/7', sub: 'to answer questions & help you book.' },
          ].map(({ icon, main, sub }, i) => (
            <div key={i} className={`reveal d-${i * 100 + 100} flex items-center gap-4 ${i < 2 ? 'md:border-r border-[#d8d3cb]' : ''}`}>
              <div className="text-[#1e241e] shrink-0">{icon}</div>
              <div className="text-[13px] leading-snug">
                <span className="font-semibold">{main}</span><br />
                <span className="text-[#1e241e]/65">{sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── PRESS / FEATURED IN ─── */}
      <div className="bg-[#606a58] text-[#e8e4d4] py-5">
        <div className="max-w-7xl mx-auto px-8 lg:px-16 flex flex-col md:flex-row items-center gap-6 lg:gap-12">
          <div className="text-[10px] font-bold tracking-[0.25em] shrink-0 md:border-r border-[#e8e4d4]/30 md:pr-8 uppercase">
            As Featured In
          </div>
          <div className="reveal flex flex-wrap items-center justify-between w-full gap-4 opacity-90">
            <span style={{ fontFamily: '"Playfair Display", serif' }} className="italic text-xl font-bold">Psychology Today</span>
            <span style={{ fontFamily: '"Playfair Display", serif' }} className="text-xl font-bold tracking-tight">Forbes</span>
            <span className="text-[17px] font-semibold tracking-tight" style={{ fontFamily: 'Inter, sans-serif' }}>mindbodygreen</span>
            <span style={{ fontFamily: '"Playfair Display", serif' }} className="italic text-xl font-bold">Women'sHealth</span>
            <span className="text-xl font-bold tracking-[0.18em]">INSIDER</span>
            <span style={{ fontFamily: '"Playfair Display", serif' }} className="text-xl font-bold tracking-tight">
              FAST<span className="not-italic font-sans">COMPANY</span>
            </span>
          </div>
        </div>
      </div>

      {/* ─── YOU'RE NOT ALONE SECTION ─── */}
      <section className="bg-[#f4f0e8] relative overflow-hidden">

        {/* Upper: 3-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:items-end">

          {/* LEFT: Text */}
          <div className="reveal from-left col-span-1 lg:col-span-5 pt-16 pb-10 px-6 lg:pl-20 lg:pr-6">
            {/* Pill tag */}
            <div className="inline-flex items-center gap-2 bg-[#e2e8df] text-[#3d5a40] text-[11px] font-semibold tracking-wide px-3 py-1.5 rounded-full mb-7">
              <Flower2 size={12} />
              You're not alone
            </div>

            {/* Heading */}
            <h2 style={{ fontFamily: '"Playfair Display", serif' }}
              className="text-[3rem] xl:text-[3.4rem] font-medium leading-[1.1] text-[#1a2418] mb-4">
              If any of this feels<br />
              familiar, <em className="italic text-[#4a6741]">you're not alone.</em>
            </h2>

            {/* Gold underline */}
            <div className="w-20 h-[2px] bg-[#c9a97a] mb-6" />

            {/* Subtext */}
            <p className="text-[#4a5548] text-[15px] leading-relaxed max-w-[360px]">
              Life can look "fine" on the outside — while inside you're overwhelmed, exhausted, and disconnected.
            </p>
          </div>

          {/* CENTER: Woman Photo */}
          <div className="reveal scale-in d-200 col-span-1 lg:col-span-4 relative flex justify-center items-end px-6 lg:px-0">
            <img
              src="/not-alone.png"
              alt="Woman looking thoughtful"
              className="w-full h-[340px] md:h-[440px] object-cover object-top"
              style={{ borderRadius: '50% 50% 0 0 / 40% 40% 0 0' }}
            />
          </div>

          {/* RIGHT: Quote */}
          <div className="reveal from-right d-100 col-span-1 lg:col-span-3 pt-10 pb-16 px-6 lg:pl-6 lg:pr-10">
            <div style={{ fontFamily: '"Playfair Display", serif' }}
              className="text-[#c9a97a] text-[5rem] leading-none mb-2">"</div>
            <p style={{ fontFamily: '"Playfair Display", serif' }}
              className="text-[#1a2418] text-[1.35rem] font-medium leading-snug">
              You keep holding it all together, but it's exhausting.
            </p>
            <div className="w-10 h-[2px] bg-[#c9a97a] mt-5" />
          </div>
        </div>

        {/* ─── 6 Symptom Cards ─── */}
        <div className="bg-white/50 border-t border-[#e0dbd0]">
          <div className="reveal px-6 md:px-14 lg:px-20 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {[
              { icon: <Flower2 size={22} />, bg: 'bg-[#f5e8e8]', color: 'text-[#b56b6b]', title: 'Constant Overthinking', desc: `Your mind won't slow down, even at night.` },
              { icon: <Heart size={22} />, bg: 'bg-[#fdeede]', color: 'text-[#c4834a]', title: 'Emotional Exhaustion', desc: 'You wake up tired, no matter how much you sleep.' },
              { icon: <Shield size={22} />, bg: 'bg-[#e4efeb]', color: 'text-[#4a7a5e]', title: 'Anxiety & Worry', desc: 'Small things feel big. You feel on edge all the time.' },
              { icon: <Users size={22} />, bg: 'bg-[#e6eeea]', color: 'text-[#4a6e5c]', title: 'Relationship Struggles', desc: 'Communication breaks down. You feel disconnected.' },
              { icon: <Star size={22} />, bg: 'bg-[#f5e8e8]', color: 'text-[#b56b6b]', title: 'Burnout & Pressure', desc: `You're doing too much and forgetting you.` },
              { icon: <Leaf size={22} />, bg: 'bg-[#e4efeb]', color: 'text-[#4a7a5e]', title: 'Feeling Lost', desc: `You've lost touch with yourself and what really matters.` },
            ].map(({ icon, bg, color, title, desc }) => (
              <div key={title} className="flex flex-col items-start p-4 rounded-2xl bg-white/80 shadow-sm border border-[#e8e3da] hover:shadow-md transition-shadow duration-200">
                <div className={`w-12 h-12 ${bg} ${color} rounded-xl flex items-center justify-center mb-4 shrink-0`}>
                  {icon}
                </div>
                <div className="text-[13px] font-bold text-[#1a2418] mb-1.5 leading-snug">{title}</div>
                <div className="text-[12px] text-[#5a6a58] leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Dark Validation Bar ─── */}
        <div className="bg-[#2b3828]">
          <div className="reveal px-14 lg:px-20 py-7 flex flex-col md:flex-row items-center gap-8">

            {/* Left text */}
            <div className="flex items-center gap-6 md:border-r border-white/20 md:pr-10 shrink-0">
              <div className="w-16 h-16 rounded-full bg-[#3d5040] flex items-center justify-center shrink-0">
                <Flower2 size={28} className="text-[#c9a97a]" strokeWidth={1.5} />
              </div>
              <div>
                <p style={{ fontFamily: '"Playfair Display", serif' }}
                  className="text-white text-[1.35rem] font-medium leading-snug">
                  These feelings are valid.<br />
                  <em className="italic text-[#c9a97a]">And change is possible.</em>
                </p>
              </div>
            </div>

            {/* Right: 3 features */}
            <div className="flex flex-wrap md:flex-nowrap items-center gap-8 md:pl-4">
              {[
                { icon: <Heart size={18} />, label: 'A safe space\nto be heard' },
                { icon: <Users size={18} />, label: 'Guided support\nthat makes sense for you' },
                { icon: <Star size={18} />, label: 'Real progress\nat a pace that feels right' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full border border-[#c9a97a]/50 flex items-center justify-center text-[#c9a97a] shrink-0">
                    {icon}
                  </div>
                  <span className="text-white text-[13px] font-medium leading-snug whitespace-pre-line">{label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </section>



      {/* ─── TRANSFORMATION SECTION ─── */}
      <section className="relative overflow-hidden" style={{ background: '#0f1410' }}>

        {/* Ambient background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 80% 60% at 65% 40%, rgba(58,78,46,0.45) 0%, transparent 70%)'
          }} />
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 50% 40% at 80% 20%, rgba(201,169,122,0.08) 0%, transparent 60%)'
          }} />
        </div>

        {/* Content */}
        <div className="relative z-10 px-8 lg:px-16 pt-20 pb-0">

          {/* Eyebrow */}
          <div className="reveal flex items-center justify-center gap-2 mb-6">
            <Flower2 size={13} className="text-[#c9a97a]" />
            <span className="text-[#c9a97a] text-[11px] font-bold tracking-[0.22em] uppercase">Transformation That Lasts</span>
          </div>

          {/* Heading */}
          <h2 style={{ fontFamily: '"Playfair Display", serif' }}
            className="reveal d-100 text-center text-[3rem] xl:text-[3.6rem] font-medium leading-[1.1] text-white mb-5">
            Imagine a life that feels<br />
            <em className="italic text-[#8aaa6e]">lighter</em>,{' '}
            <em className="italic text-[#8aaa6e]">clearer</em>, and more{' '}
            <em className="italic text-[#c9a97a]">you.</em>
          </h2>

          {/* Subtitle */}
          <p className="reveal d-200 text-center text-white/60 text-[15px] leading-relaxed mb-14 max-w-xl mx-auto">
            Therapy isn't just about talking — it's about real change.<br />
            Here's what life can look like on the other side.
          </p>

          {/* Before / After Cards — with real photos */}
          <div className="before-after-grid grid grid-cols-5 gap-3 max-w-7xl mx-auto">
            {[
              {
                before: 'Constant anxiety and racing thoughts',
                after: 'Calm mind and emotional clarity',
                beforeImg: '/card1_before.png',
                afterImg: '/card1_after.png',
                icon: <Flower2 size={18} className="text-[#b56b6b]" />,
              },
              {
                before: 'Burnout and constant fatigue',
                after: 'Renewed energy and motivation',
                beforeImg: '/card2_before.png',
                afterImg: '/card2_after.png',
                icon: <Heart size={18} className="text-[#c4834a]" />,
              },
              {
                before: 'Overthinking and self-doubt',
                after: 'Confidence and inner peace',
                beforeImg: '/card3_before.png',
                afterImg: '/card3_after.png',
                icon: <Shield size={18} className="text-[#4a7a5e]" />,
              },
              {
                before: 'Relationship stress and disconnection',
                after: 'Stronger connections and understanding',
                beforeImg: '/card4_before.png',
                afterImg: '/card4_after.png',
                icon: <Users size={18} className="text-[#8aaa6e]" />,
              },
              {
                before: 'Feeling lost and stuck in life',
                after: 'Purpose, direction, and fulfillment',
                beforeImg: '/card5_before.png',
                afterImg: '/card5_after.png',
                icon: <Star size={18} className="text-[#c9a97a]" />,
              },
            ].map(({ before, after, beforeImg, afterImg, icon }, idx) => {
              const beforeH = 260; // px — before image height
              const afterH  = 230; // px — after image height
              return (
                <div
                  key={before}
                  className="reveal scale-in card-hover rounded-2xl overflow-hidden flex flex-col"
                  style={{ boxShadow: '0 12px 48px rgba(0,0,0,0.6)', transitionDelay: `${idx * 80}ms`, background: '#131713' }}
                >
                  {/* ─── SINGLE RELATIVE BLOCK — both images flush, icon at seam ─── */}
                  <div className="relative" style={{ background: '#111' }}>

                    {/* BEFORE photo — grayscale */}
                    <img
                      src={beforeImg}
                      alt={`Before: ${before}`}
                      className="w-full object-cover block"
                      style={{ height: `${beforeH}px`, filter: 'grayscale(100%) brightness(0.55)' }}
                    />

                    {/* AFTER photo — warm golden, flush below */}
                    <img
                      src={afterImg}
                      alt={`After: ${after}`}
                      className="w-full object-cover block"
                      style={{ height: `${afterH}px`, filter: 'brightness(0.85) saturate(1.2)' }}
                    />

                    {/* ── BEFORE: dark gradient top → text overlay ── */}
                    <div
                      className="absolute left-0 right-0 top-0"
                      style={{
                        height: `${beforeH}px`,
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.70) 40%, transparent 100%)',
                        pointerEvents: 'none',
                      }}
                    />
                    {/* BEFORE label + text */}
                    <div className="absolute top-0 left-0 right-0 px-5 pt-5 text-center">
                      <div
                        className="text-[10px] font-bold tracking-[0.28em] uppercase mb-2"
                        style={{ color: '#c9a97a' }}
                      >
                        Before
                      </div>
                      <p className="text-white text-[14px] font-semibold leading-snug">
                        {before}
                      </p>
                    </div>

                    {/* ── AFTER: dark gradient bottom → text overlay ── */}
                    <div
                      className="absolute left-0 right-0"
                      style={{
                        top: `${beforeH}px`,
                        height: `${afterH}px`,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.65) 40%, transparent 100%)',
                        pointerEvents: 'none',
                      }}
                    />
                    {/* AFTER label + text + green line — bottom of after photo */}
                    <div
                      className="absolute left-0 right-0 px-5 pb-5 text-center"
                      style={{ bottom: 0 }}
                    >
                      <div
                        className="text-[10px] font-bold tracking-[0.28em] uppercase mb-1.5"
                        style={{ color: 'rgba(255,255,255,0.55)' }}
                      >
                        After
                      </div>
                      <p className="text-white text-[14px] font-bold leading-snug mb-3">{after}</p>
                      <div
                        className="mx-auto rounded-full"
                        style={{ width: '30px', height: '2px', background: '#8aaa6e' }}
                      />
                    </div>

                    {/* ── ICON — at the exact seam between both photos ── */}
                    <div
                      className="absolute left-0 right-0 flex flex-col items-center z-20"
                      style={{ top: `${beforeH}px`, transform: 'translateY(-50%)' }}
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{
                          background: 'radial-gradient(circle, #f2ecdc 50%, #d8c8a4 100%)',
                          border: '2.5px solid rgba(255,255,255,0.60)',
                          boxShadow: '0 0 24px rgba(201,169,122,0.60), 0 6px 18px rgba(0,0,0,0.55)',
                        }}
                      >
                        {icon}
                      </div>
                      {/* Green dot below icon */}
                      <div
                        className="w-1.5 h-1.5 rounded-full mt-2"
                        style={{ background: '#8aaa6e', boxShadow: '0 0 6px #8aaa6e' }}
                      />
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dark Bottom Bar */}
        <div className="relative z-10 mt-12" style={{ background: '#1a2318' }}>
          <div className="px-8 lg:px-16 py-8 flex flex-col md:flex-row items-center gap-10">
            <div className="flex items-center gap-5 md:border-r border-white/10 md:pr-12 shrink-0">
              <div className="w-14 h-14 rounded-full bg-[#2e3a28] flex items-center justify-center shrink-0">
                <Leaf size={24} className="text-[#8aaa6e]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-white text-[1.15rem] font-semibold leading-snug">You don't have to stay stuck.</p>
                <p style={{ fontFamily: '"Playfair Display", serif' }} className="italic text-[#c9a97a] text-[1rem] leading-snug mt-0.5">
                  A new chapter is possible — and it starts with one step.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap md:flex-nowrap items-center gap-8 md:pl-4">
              {[
                { icon: <Heart size={16} />, title: 'Compassionate support', sub: `You'll never feel judged here.` },
                { icon: <Shield size={16} />, title: 'Evidence-based approach', sub: 'Proven methods, personalized for you.' },
                { icon: <Star size={16} />, title: 'Real, lasting change', sub: 'Small steps today, better tomorrows.' },
              ].map(({ icon, title, sub }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full border border-[#c9a97a]/40 flex items-center justify-center text-[#c9a97a] shrink-0 mt-0.5">{icon}</div>
                  <div>
                    <div className="text-white text-[13px] font-semibold">{title}</div>
                    <div className="text-white/50 text-[11.5px] mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* ─── HOW JENNIFER HELPS SECTION ─── */}
      <section className="relative overflow-hidden" style={{ background: '#0d1210' }}>

        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(58,78,46,0.35) 0%, transparent 70%)'
          }} />
        </div>

        <div className="relative z-10 px-8 lg:px-20 pt-20 pb-0">

          {/* ── Eyebrow ── */}
          <div className="reveal flex items-center justify-center gap-2 mb-5">
            <Flower2 size={13} className="text-[#c9a97a]" />
            <span className="text-[#c9a97a] text-[11px] font-bold tracking-[0.22em] uppercase">How Jennifer Helps</span>
          </div>

          {/* ── Heading ── */}
          <h2
            style={{ fontFamily: '"Playfair Display", serif' }}
            className="reveal d-100 text-center text-[3rem] xl:text-[3.6rem] font-medium leading-[1.1] text-white mb-5"
          >
            Your Healing Journey,<br />
            <em className="italic text-white">Simple, Personalized, </em>
            <em className="italic text-[#8aaa6e]">Transformative.</em>
          </h2>

          {/* ── Subtitle ── */}
          <p className="reveal d-200 text-center text-white/55 text-[15px] leading-relaxed mb-14 max-w-lg mx-auto">
            Therapy with Jennifer is designed to meet you where you are and<br />
            guide you toward the life you want to feel again.
          </p>

          {/* ── Step Connector Row ── */}
          <div className="hidden md:flex relative items-end justify-between mb-[-32px] px-[calc(16.666%/2)]" style={{ zIndex: 10 }}>
            {/* Step 1 */}
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: '#2a3828', border: '1.5px solid rgba(201,169,122,0.3)' }}
              >
                <Calendar size={22} className="text-[#c9a97a]" strokeWidth={1.5} />
              </div>
              <span className="text-[10px] font-bold tracking-[0.22em] text-white/50 uppercase">Step 1</span>
            </div>

            {/* Solid curved connector line — Step 1 → Step 2 */}
            <div className="flex-1 relative" style={{ height: '56px', marginBottom: '28px' }}>
              <svg
                viewBox="0 0 300 56" preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
              >
                <path
                  d="M 10 44 Q 150 4 290 44"
                  stroke="rgba(201,169,122,0.55)"
                  strokeWidth="1.8"
                  fill="none"
                  strokeLinecap="round"
                />
                <polygon points="288,40 298,44 288,48" fill="rgba(201,169,122,0.7)" />
              </svg>
            </div>

            {/* Step 2 — raised */}
            <div className="flex flex-col items-center gap-2 mb-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: '#3a4e38', border: '1.5px solid rgba(201,169,122,0.5)', boxShadow: '0 0 20px rgba(138,170,110,0.2)' }}
              >
                <Users size={22} className="text-[#c9a97a]" strokeWidth={1.5} />
              </div>
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#c9a97a] uppercase">Step 2</span>
            </div>

            {/* Solid curved connector line — Step 2 → Step 3 */}
            <div className="flex-1 relative" style={{ height: '56px', marginBottom: '28px' }}>
              <svg
                viewBox="0 0 300 56" preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
              >
                <path
                  d="M 10 14 Q 150 52 290 14"
                  stroke="rgba(201,169,122,0.55)"
                  strokeWidth="1.8"
                  fill="none"
                  strokeLinecap="round"
                />
                <polygon points="288,10 298,14 288,18" fill="rgba(201,169,122,0.7)" />
              </svg>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: '#2a3828', border: '1.5px solid rgba(201,169,122,0.3)' }}
              >
                <Leaf size={22} className="text-[#c9a97a]" strokeWidth={1.5} />
              </div>
              <span className="text-[10px] font-bold tracking-[0.22em] text-white/50 uppercase">Step 3</span>
            </div>
          </div>

          {/* ── 3 Step Cards ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                img: '/step1.png',
                title: 'Start with a',
                titleItalic: 'Free Consultation',
                desc: 'A 15-minute, no-pressure conversation to talk about what you\'re going through and see if we\'re the right fit.',
                checks: [
                  ['Share your concerns', 'Understand how'],
                  ['Ask questions', 'I can help'],
                ],
              },
              {
                num: '02',
                img: '/step2.png',
                title: 'Get Your Personalized',
                titleItalic: 'Therapy Roadmap',
                desc: 'Together, we\'ll explore what\'s beneath the surface and create a personalized plan that fits your goals and your life.',
                checks: [
                  ['Deep understanding', 'Personalized plan'],
                  ['of your patterns', 'just for you'],
                ],
              },
              {
                num: '03',
                img: '/step3.png',
                title: 'Experience Lasting',
                titleItalic: 'Transformation',
                desc: 'You\'ll feel more in control, more connected, and more like yourself again — with tools that create real, lasting change.',
                checks: [
                  ['Emotional clarity', 'Stronger relationships'],
                  ['and balance', 'and self-confidence'],
                ],
              },
            ].map(({ num, img, title, titleItalic, desc, checks }, idx) => (
              <div
                key={num}
                className="reveal scale-in card-hover rounded-2xl overflow-hidden flex flex-col"
                style={{
                  background: '#1a2018',
                  border: '1px solid rgba(201,169,122,0.12)',
                  boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
                  transitionDelay: `${idx * 100}ms`,
                }}
              >
                {/* Photo + number badge + heading overlaid at bottom */}
                <div className="relative">
                  <img
                    src={img}
                    alt={titleItalic}
                    className="w-full object-cover block"
                    style={{ height: '260px', filter: 'brightness(0.78) saturate(0.9)' }}
                  />
                  {/* Deep dark gradient from bottom — makes heading readable */}
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, transparent 30%, rgba(15,20,14,0.75) 65%, rgba(15,20,14,0.97) 100%)' }}
                  />
                  {/* Number badge — top-left */}
                  <div
                    className="absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background: 'rgba(240,234,216,0.92)',
                      backdropFilter: 'blur(8px)',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
                    }}
                  >
                    <span
                      style={{ fontFamily: '"Playfair Display", serif' }}
                      className="text-[#3a2e1a] text-[15px] font-bold"
                    >{num}</span>
                  </div>
                  {/* Heading overlaid at bottom of image */}
                  <div className="absolute bottom-0 left-0 right-0 px-6 pb-5">
                    <h3
                      style={{ fontFamily: '"Playfair Display", serif' }}
                      className="text-white text-[1.35rem]  font-medium leading-snug"
                    >
                      {title}<br />
                      <em className="italic text-[#c9a97a]">{titleItalic}</em>
                    </h3>
                  </div>
                </div>

                {/* Text Content — description + checklist only */}
                <div className="px-6 pt-5 pb-6 flex flex-col flex-1">

                  {/* Divider */}
                  <div className="w-10 h-[1.5px] bg-[#c9a97a]/40 my-4" />

                  {/* Description */}
                  <p className="text-white/60 text-[13.5px] leading-relaxed mb-5">{desc}</p>

                  {/* Check items — 2 column */}
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-auto">
                    {checks.flat().map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                          style={{ background: 'rgba(138,170,110,0.2)', border: '1px solid #8aaa6e' }}
                        >
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1.5 4L3 5.5L6.5 2" stroke="#8aaa6e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <span className="text-white/65 text-[11.5px] leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Trust Bar ── */}
        <div className="relative z-10 mt-10" style={{ background: '#151c13' }}>
          <div className="px-8 lg:px-20 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Users size={20} />, title: 'Personalized\n1:1 Care', sub: "You're never just\nanother client." },
              { icon: <Shield size={20} />, title: 'Evidence-Based\nApproach', sub: 'Proven methods that\ncreate real results.' },
              { icon: <Heart size={20} />, title: 'Compassionate\nSupport', sub: 'A safe, non-judgmental\nspace to heal.' },
              { icon: <Lock size={20} />, title: 'Confidential\n& Secure', sub: 'Your privacy is always\nprotected.' },
            ].map(({ icon, title, sub }, i) => (
              <div key={i} className={`flex items-start gap-4 ${i < 3 ? 'md:border-r border-white/8' : ''}`}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: '#2a3828', color: '#c9a97a' }}
                >
                  {icon}
                </div>
                <div>
                  <div className="text-white text-[12.5px] font-semibold leading-snug whitespace-pre-line mb-1">{title}</div>
                  <div className="text-white/45 text-[11.5px] leading-snug whitespace-pre-line">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Testimonial + CTA Bar ── */}
        <div
          className="relative z-10 mx-8 lg:mx-20 mb-16 mt-6 rounded-2xl overflow-hidden"
          style={{ background: '#f0ebe3' }}
        >
          <div className="flex flex-col md:flex-row items-center">

            {/* Quote */}
            <div className="flex-1 px-8 py-7 border-r border-[#ddd8ce]">
              <div
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="text-[#c9a97a] text-[3rem] leading-none mb-1"
              >"</div>
              <p
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="text-[#1a2418] text-[1rem] italic leading-relaxed"
              >
                "Jennifer helped me understand myself in ways I never could on my own. I finally feel calm, confident, and{' '}
                <em className="font-semibold">excited about my life again.</em>"
              </p>
            </div>

            {/* Avatar + Stars */}
            <div className="flex items-center gap-4 px-8 py-7 border-r border-[#ddd8ce]">
              <img
                src="/jennifer-avatar.png"
                alt="Verified Client"
                className="w-14 h-14 rounded-full object-cover object-top shrink-0"
                style={{ border: '2px solid #c9a97a' }}
              />
              <div>
                <div className="flex gap-0.5 mb-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={13} fill="#c9a97a" className="text-[#c9a97a]" />
                  ))}
                </div>
                <div className="text-[#1a2418] text-[13px] font-semibold">— M.S.</div>
                <div className="text-[#6b7a68] text-[11.5px]">Verified Client</div>
              </div>
            </div>

            {/* CTA */}
            <div className="px-8 py-7 flex flex-col gap-3 shrink-0">
              <div className="text-[#1a2418] text-[13px] font-semibold">Ready to take the first step?</div>
              <div className="text-[#6b7a68] text-[12px] mb-1">Book your free consultation today.</div>
              <button
                className="flex items-center gap-2 px-5 py-3 rounded-full text-[11px] font-bold tracking-widest uppercase text-white"
                style={{ background: '#2a3828' }}
              >
                Book Your Free Consultation
                <span className="text-base">→</span>
              </button>
            </div>

          </div>
        </div>

      </section>

      {/* ─── WHY JENNIFER IS DIFFERENT SECTION ─── */}
      <section className="relative overflow-hidden" style={{ background: '#111c10' }}>

        <div className="flex flex-col lg:flex-row min-h-[680px]">

          {/* ── LEFT: Jennifer portrait + floating quote ── */}
          <div className="relative w-full lg:w-[38%] min-h-[380px] lg:min-h-auto shrink-0">
            {/* Portrait photo — full height */}
            <img
              src="/jennifer-portrait.png"
              alt="Jennifer Rankin, Licensed Therapist"
              className="absolute inset-0 w-full h-full object-cover object-top"
              style={{ filter: 'brightness(0.82)' }}
            />
            {/* Right-side gradient so it blends into the dark section */}
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(to right, transparent 55%, #111c10 100%)'
            }} />
            {/* Bottom gradient */}
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(to top, #111c10 0%, transparent 35%)'
            }} />

            {/* Floating quote card */}
            <div
              className="absolute bottom-10 left-6 right-10 rounded-2xl px-6 py-5"
              style={{
                background: 'rgba(20,28,18,0.88)',
                backdropFilter: 'blur(14px)',
                border: '1px solid rgba(201,169,122,0.18)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              }}
            >
              {/* Big open-quote */}
              <div
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="text-[#c9a97a] text-[2.8rem] leading-none mb-1"
              >"</div>
              <p className="text-white/85 text-[13px] leading-relaxed mb-3">
                You deserve more than generic advice.<br />
                You deserve a therapist who{' '}
                <em style={{ fontFamily: '"Playfair Display", serif' }} className="italic text-white font-medium">truly gets you.</em>
              </p>
              {/* Signature */}
              <p
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="italic text-[#c9a97a] text-[1.1rem] mb-0.5"
              >Jennifer Rankin</p>
              <p className="text-white/40 text-[11px] tracking-wide">Licensed Therapist</p>
            </div>
          </div>

          {/* ── RIGHT: Content ── */}
          <div className="w-full lg:flex-1 flex flex-col justify-center px-6 lg:px-14 py-16">

            {/* Eyebrow */}
            <div className="reveal flex items-center gap-2 mb-5">
              <Flower2 size={13} className="text-[#c9a97a]" />
              <span className="text-[#c9a97a] text-[11px] font-bold tracking-[0.22em] uppercase">Why Jennifer Is Different</span>
            </div>

            {/* Heading */}
            <h2
              style={{ fontFamily: '"Playfair Display", serif' }}
              className="reveal d-100 text-[2.8rem] xl:text-[3.2rem] font-medium leading-[1.1] text-white mb-4"
            >
              Not just therapy.<br />
              A <em className="italic text-[#c9a97a]">different</em> kind of care.
            </h2>

            {/* Gold dot divider */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-12 h-[1.5px]" style={{ background: 'rgba(201,169,122,0.3)' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-[#c9a97a]" />
              <div className="w-12 h-[1.5px]" style={{ background: 'rgba(201,169,122,0.3)' }} />
            </div>

            {/* Subtitle */}
            <p className="reveal d-200 text-white/55 text-[14px] leading-relaxed mb-8 max-w-lg">
              Jennifer combines clinical expertise, genuine empathy,<br />
              and a personalized approach to create real, lasting change.
            </p>

            {/* ── Top 5 Feature Cards ── */}
            <div className="reveal d-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
              {[
                { icon: <Users size={20} />, title: 'Personalized\nCare', desc: 'Every session is tailored to you, your story, and your goals. You\'re never just a number here.' },
                { icon: <Shield size={20} />, title: 'Evidence-Based\nApproach', desc: 'Proven therapeutic methods grounded in science — so you get real results that last.' },
                { icon: <Heart size={20} />, title: 'Deep Empathy,\nReal Connection', desc: 'This is a safe, judgment-free space where you feel heard, understood, and supported.' },
                { icon: <Calendar size={20} />, title: 'Focused\nAttention', desc: 'Limited number of clients each month to ensure the attention you truly deserve.' },
                { icon: <Flower2 size={20} />, title: 'Holistic Mind\n& Heart', desc: 'We address the root causes, not just the symptoms — mind, body and relationships.' },
              ].map(({ icon, title, desc }) => (
                <div
                  key={title}
                  className="card-hover rounded-2xl p-4 flex flex-col"
                  style={{
                    background: '#1a2318',
                    border: '1px solid rgba(201,169,122,0.10)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
                  }}
                >
                  {/* Icon circle */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mb-3 shrink-0"
                    style={{ background: 'rgba(201,169,122,0.10)', border: '1px solid rgba(201,169,122,0.25)', color: '#c9a97a' }}
                  >
                    {icon}
                  </div>
                  <div
                    className="text-white text-[12.5px] font-semibold leading-snug mb-2 whitespace-pre-line"
                    style={{ fontFamily: '"Playfair Display", serif' }}
                  >{title}</div>
                  <p className="text-white/45 text-[11px] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            {/* ── Bottom 5 Stats Row ── */}
            <div
              className="reveal d-300 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-3 rounded-2xl p-6 lg:p-4"
              style={{ background: '#141d12', border: '1px solid rgba(201,169,122,0.08)' }}
            >
              {[
                { icon: <Star size={18} />, title: 'Highly Qualified\n& Experienced', desc: 'Years of specialized training and hands-on experience you can trust.' },
                { icon: <Lock size={18} />, title: 'Confidential\n& Private', desc: 'Your privacy is 100% protected. This is your safe space.' },
                { icon: <Star size={18} />, title: 'Trusted by\n200+ Clients', desc: 'Consistently rated 4.9/5 for life-changing results.', stars: true },
                { icon: <Calendar size={18} />, title: 'Flexible &\nConvenient', desc: 'Online or in-person sessions that fit your life, not the other way around.' },
                { icon: <Heart size={18} />, title: 'Committed to\nYour Growth', desc: 'We\'re with you every step of the way toward your best life.' },
              ].map(({ icon, title, desc, stars }) => (
                <div key={title} className="flex flex-col gap-1.5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(201,169,122,0.10)', border: '1px solid rgba(201,169,122,0.2)', color: '#c9a97a' }}
                  >
                    {icon}
                  </div>
                  <div className="text-white text-[11.5px] font-semibold leading-snug whitespace-pre-line">{title}</div>
                  {stars && (
                    <div className="flex gap-0.5 my-0.5">
                      {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="#c9a97a" className="text-[#c9a97a]" />)}
                    </div>
                  )}
                  <p className="text-white/40 text-[10.5px] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom Banner ── */}
        <div
          className="text-center py-4 border-t"
          style={{ borderColor: 'rgba(201,169,122,0.15)', background: '#0f1410' }}
        >
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase" style={{ color: 'rgba(201,169,122,0.6)' }}>
            This isn't just therapy.{' '}
            <span className="text-[#c9a97a]">It's a partnership in</span>{' '}
            <span className="text-white">Your Transformation.</span>
          </p>
        </div>

      </section>

      {/* ─── AI ASSISTANT SECTION ─── */}
      <section className="relative overflow-hidden" style={{ background: '#0a0f09' }}>

        {/* Ambient background */}
        <div className="absolute inset-0">
          <img src="/step3.png" alt="" className="w-full h-full object-cover opacity-20" style={{ filter: 'blur(2px) saturate(0.5)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0a0f09 45%, rgba(10,15,9,0.75) 100%)' }} />
        </div>

        {/* ── MAIN 3-COL ROW ── */}
        <div className="relative z-10 flex flex-col lg:flex-row gap-10 lg:gap-8 px-6 lg:px-16 pt-16 pb-0 items-center lg:items-end">

          {/* LEFT: Text + Features */}
          <div className="w-full lg:w-[33%] shrink-0 flex flex-col pb-6 lg:pb-12">

            <div className="reveal flex items-center gap-2 mb-5">
              <Sparkles size={13} className="text-[#c9a97a]" />
              <span className="text-[#c9a97a] text-[11px] font-bold tracking-[0.22em] uppercase">AI Assistant</span>
            </div>

            <h2
              style={{ fontFamily: '"Playfair Display", serif' }}
              className="reveal text-[2.7rem] xl:text-[3.1rem] font-medium leading-[1.1] text-white mb-4"
            >
              Support begins<br />
              the moment{' '}
              <em className="italic text-[#8aaa6e]">you arrive.</em>
            </h2>

            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-[1.5px]" style={{ background: 'rgba(201,169,122,0.35)' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-[#c9a97a]" />
            </div>

            <p className="text-white/50 text-[14px] leading-relaxed mb-8">
              Our AI Assistant is here 24/7 to listen, understand,<br />
              and guide you to the right support — anytime you need.
            </p>

            <div className="flex flex-col gap-5 mb-9">
              {[
                { icon: <MessageCircle size={18} />, title: 'Instant, Compassionate Support', desc: "Share what's on your mind and get thoughtful responses in seconds." },
                { icon: <Calendar size={18} />, title: 'Smart Booking Made Easy', desc: 'Check availability, view services, and book your session — all in one place.' },
                { icon: <Brain size={18} />, title: 'Personalized Guidance', desc: 'Get helpful resources, coping strategies, and therapeutic insights tailored for you.' },
                { icon: <Lock size={18} />, title: 'Private. Secure. Always.', desc: 'Your conversations are confidential and encrypted. Your safety is our priority.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(201,169,122,0.08)', border: '1px solid rgba(201,169,122,0.22)', color: '#c9a97a' }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div className="text-[#c9a97a] text-[13px] font-semibold mb-0.5">{title}</div>
                    <p className="text-white/48 text-[12px] leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="flex items-center gap-2 px-6 py-3 rounded-full text-[11px] font-bold tracking-widest uppercase w-fit"
              style={{ border: '1.5px solid rgba(201,169,122,0.55)', color: '#c9a97a', background: 'transparent' }}
            >
              Chat with AI Assistant <span className="text-base">→</span>
            </button>
          </div>

          {/* CENTER: Chat UI Mockup */}
          <div className="w-full lg:flex-1 flex justify-center items-end pb-6 lg:pb-0">
            <div
              className="w-full max-w-[340px] rounded-t-3xl flex flex-col"
              style={{
                background: '#141d12',
                border: '1px solid rgba(201,169,122,0.14)',
                borderBottom: 'none',
                boxShadow: '0 -12px 60px rgba(0,0,0,0.55)',
                minHeight: '500px',
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)', background: '#1a2418' }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: '#2a3828', color: '#8aaa6e' }}>
                  <Leaf size={16} />
                </div>
                <div className="flex-1">
                  <div className="text-white text-[13px] font-semibold">Jennifer's AI Assistant</div>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#6aaa50]" />
                    <span className="text-[10.5px] text-[#6aaa50]">Online</span>
                  </div>
                </div>
                <div className="text-white/25 text-lg">⋮</div>
              </div>

              {/* Messages */}
              <div className="flex-1 px-4 py-4 flex flex-col gap-3">
                <div className="flex flex-col gap-1 max-w-[88%]">
                  <div className="px-4 py-2.5 rounded-2xl rounded-tl-sm text-[12.5px] leading-relaxed" style={{ background: '#1f2d1e', color: 'rgba(255,255,255,0.85)' }}>
                    Hi, I'm here for you. 💚<br />How are you feeling right now?
                  </div>
                  <span className="text-[10px] text-white/25 pl-1">10:30 AM</span>
                </div>

                <div className="flex flex-col items-end gap-1 max-w-[85%] self-end">
                  <div className="px-4 py-2.5 rounded-2xl rounded-tr-sm text-[12.5px] leading-relaxed" style={{ background: '#3a4e38', color: 'rgba(255,255,255,0.9)' }}>
                    I've been feeling overwhelmed and anxious lately.
                  </div>
                  <span className="text-[10px] text-white/25 pr-1">10:31 AM ✓✓</span>
                </div>

                <div className="flex flex-col gap-1 max-w-[92%]">
                  <div className="px-4 py-2.5 rounded-2xl rounded-tl-sm text-[12.5px] leading-relaxed" style={{ background: '#1f2d1e', color: 'rgba(255,255,255,0.85)' }}>
                    Thank you for sharing that with me. You're not alone, and it's okay to feel this way. Would you like some guidance to help you feel a little better?
                  </div>
                  <span className="text-[10px] text-white/25 pl-1">10:31 AM</span>
                </div>

                {/* Quick chips */}
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {[
                    { icon: <Leaf size={11} />, label: 'Yes, coping tips' },
                    { icon: <Users size={11} />, label: 'Talk to a therapist' },
                    { icon: <Calendar size={11} />, label: 'Book a session' },
                    { icon: <Heart size={11} />, label: 'Just need to vent' },
                  ].map(({ icon, label }) => (
                    <button
                      key={label}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-medium"
                      style={{ background: 'rgba(201,169,122,0.07)', border: '1px solid rgba(201,169,122,0.2)', color: 'rgba(255,255,255,0.65)' }}
                    >
                      <span className="text-[#c9a97a]">{icon}</span>{label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <div className="flex-1 text-white/22 text-[12.5px]">Type your message...</div>
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#3a4e38', color: '#8aaa6e' }}>
                  <Send size={14} />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: 24/7 card */}
          <div className="w-full lg:w-[21%] shrink-0 flex flex-col items-center justify-center pb-16 lg:pb-16">
            <div
              className="w-full rounded-2xl p-6 text-center flex flex-col items-center gap-3"
              style={{ background: 'rgba(20,29,18,0.82)', backdropFilter: 'blur(16px)', border: '1px solid rgba(201,169,122,0.15)', boxShadow: '0 8px 40px rgba(0,0,0,0.4)' }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-1"
                style={{ background: 'rgba(201,169,122,0.1)', border: '1.5px solid rgba(201,169,122,0.35)', color: '#c9a97a' }}
              >
                <Brain size={24} strokeWidth={1.5} />
              </div>
              <h3
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="text-white text-[1.15rem] font-medium leading-snug text-center"
              >
                Your 24/7<br />
                <em className="italic text-[#c9a97a]">Emotional<br />Support Partner</em>
              </h3>
              <div className="w-8 h-[1px] bg-[#c9a97a]/30" />
              <p className="text-white/48 text-[12px] leading-relaxed text-center">
                Always here.<br />Always listening.<br />Always on your side.
              </p>
            </div>
          </div>
        </div>

        {/* ── BOTTOM CAPABILITIES PANEL ── */}
        <div
          className="relative z-10 mx-6 lg:mx-16 mt-8 rounded-2xl"
          style={{ background: 'rgba(20,29,18,0.72)', backdropFilter: 'blur(12px)', border: '1px solid rgba(201,169,122,0.1)' }}
        >
          <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-6 px-6 lg:px-8 py-6">
            <div className="flex items-center gap-2 shrink-0 border-b lg:border-b-0 lg:border-r border-white/8 pb-4 lg:pb-0 lg:pr-7 lg:mr-1 w-full lg:w-auto justify-center lg:justify-start">
              <Sparkles size={13} className="text-[#c9a97a]" />
              <span className="text-white text-[13.5px] font-semibold max-w-[160px] leading-snug">Here's what our AI Assistant can help you with</span>
            </div>

            <div className="w-full lg:flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
              {[
                { icon: <Heart size={19} />, label: 'Emotional Support', desc: "Talk about what you're feeling anytime." },
                { icon: <BookOpen size={19} />, label: 'Therapy Resources', desc: 'Access articles, exercises, and self-help tools.' },
                { icon: <Calendar size={19} />, label: 'Session Booking', desc: 'Find the right time and book with ease.' },
                { icon: <Bell size={19} />, label: 'Reminders', desc: 'Get gentle reminders for your upcoming sessions.' },
                { icon: <HelpCircle size={19} />, label: 'FAQs & Guidance', desc: 'Get answers to common questions instantly.' },
              ].map(({ icon, label, desc }) => (
                <div key={label} className="flex flex-col items-center text-center gap-2">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: 'rgba(201,169,122,0.08)', border: '1px solid rgba(201,169,122,0.2)', color: '#c9a97a' }}>
                    {icon}
                  </div>
                  <div className="text-white text-[11.5px] font-semibold">{label}</div>
                  <p className="text-white/38 text-[10.5px] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <div className="shrink-0 border-t lg:border-t-0 lg:border-l border-white/8 pt-6 lg:pt-0 pl-0 lg:pl-7 flex flex-col gap-3 w-full lg:max-w-[190px] items-center lg:items-start text-center lg:text-left">
              <div className="text-[#c9a97a] text-[2rem] leading-none" style={{ fontFamily: '"Playfair Display", serif' }}>"</div>
              <p style={{ fontFamily: '"Playfair Display", serif' }} className="text-white text-[1rem] font-medium leading-snug">
                Healing starts with a conversation. Let's start yours today.
              </p>
              <div className="w-8 h-[1.5px] bg-[#c9a97a]/40" />
              <button
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-bold tracking-widest uppercase mt-1"
                style={{ background: '#2a3828', color: 'rgba(255,255,255,0.85)' }}
              >
                Chat Now <span>→</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── Trust bar ── */}
        <div
          className="relative z-10 px-6 lg:px-16 py-6 flex flex-col sm:flex-row gap-6 items-center justify-between mt-8"
          style={{ borderTop: '1px solid rgba(201,169,122,0.10)', background: 'rgba(8,12,7,0.9)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(201,169,122,0.08)', border: '1px solid rgba(201,169,122,0.2)', color: '#c9a97a' }}>
              <Zap size={14} />
            </div>
            <p className="text-white/42 text-[12px]">
              Powered by <span className="text-white/70 font-medium">advanced AI</span>. Guided by{' '}
              <span className="text-[#c9a97a] font-medium">compassion</span>. Backed by{' '}
              <span className="text-white/70 font-medium">Jennifer's expertise</span>.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {[12, 22, 32].map(n => (
                <div key={n} className="w-8 h-8 rounded-full border-2 border-[#080c07] overflow-hidden">
                  <img src={`https://i.pravatar.cc/64?img=${n}`} alt="client" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} size={11} fill="#c9a97a" className="text-[#c9a97a]" />)}
              </div>
              <div className="text-white/38 text-[10.5px] mt-0.5">Trusted by hundreds of clients</div>
            </div>
          </div>
        </div>

      </section>

      {/* ─── HEALING JOURNEY CTA SECTION ─── */}
      <section className="relative overflow-hidden" style={{ background: '#060a05' }}>

        {/* Full-bleed background — warm cozy room visible on the right */}
        <div className="absolute inset-0">
          <img
            src="/step1.png"
            alt=""
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.55) saturate(0.8)', objectPosition: 'center 40%' }}
          />
          {/* Heavy dark on left, lighter on right to show photo */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(4,8,3,0.96) 0%, rgba(4,8,3,0.85) 45%, rgba(4,8,3,0.40) 72%, rgba(4,8,3,0.15) 100%)' }} />
          {/* Subtle bottom darkening */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(4,8,3,0.7) 0%, transparent 40%)' }} />
        </div>

        {/* ── HERO CONTENT AREA ── */}
        <div className="relative z-10 px-6 lg:px-20 pt-16 pb-0">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-0 items-center lg:items-start">

            {/* LEFT: Main content — 60% */}
            <div className="w-full lg:w-[60%] shrink-0">

              {/* Eyebrow */}
              <div className="reveal flex items-center gap-2 mb-5">
                <Leaf size={13} className="text-[#c9a97a]" />
                <span className="text-[#c9a97a] text-[11px] font-bold tracking-[0.28em] uppercase">You Don't Have to Do This Alone.</span>
              </div>

              {/* Main heading — large, left-aligned */}
              <h2
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="reveal text-[4rem] xl:text-[4.8rem] font-medium leading-[1.0] text-white mb-1"
              >
                Your healing journey
              </h2>
              <h2
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="reveal d-100 text-[4rem] xl:text-[4.8rem] font-medium leading-[1.0] italic text-[#c9a97a] mb-7"
              >
                starts with one brave step.
              </h2>

              {/* Gold dot divider — centered within left col */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-14 h-[1px]" style={{ background: 'rgba(201,169,122,0.35)' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-[#c9a97a]" />
                <div className="w-14 h-[1px]" style={{ background: 'rgba(201,169,122,0.35)' }} />
              </div>

              {/* Subtitle — centered */}
              <p className="reveal d-200 text-white/58 text-[15px] leading-relaxed mb-12 text-center max-w-[480px]">
                You've carried so much for so long. It's time to put yourself first.<br />
                Jennifer is here to walk beside you with compassion,<br />
                guidance, and unwavering support.
              </p>

              {/* 3 affirmation items */}
              <div className="reveal d-300 flex flex-col sm:flex-row gap-6 sm:gap-0 justify-between mb-14 pr-0 lg:pr-8">
                {[
                  { icon: <Heart size={20} />, line1: 'You are worthy', line2: 'of support, peace,', line3: 'and a life you love.' },
                  { icon: <Leaf size={20} />, line1: 'Change is possible.', line2: 'Healing starts now,', line3: 'and hope is real.' },
                  { icon: <Sparkles size={20} />, line1: 'A brighter tomorrow', line2: 'is waiting, and you', line3: "don't have to earn it." },
                ].map(({ icon, line1, line2, line3 }) => (
                  <div key={line1} className="flex flex-col items-center text-center gap-3 w-full sm:w-[30%]">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(201,169,122,0.07)', border: '1px solid rgba(201,169,122,0.28)', color: '#c9a97a' }}
                    >
                      {icon}
                    </div>
                    <p className="text-white/62 text-[12.5px] leading-[1.7]">
                      {line1}<br />{line2}<br />{line3}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Floating quote card — 40% */}
            <div className="w-full lg:flex-1 flex justify-center lg:justify-end pt-6 pb-12 lg:pb-0 pr-0 lg:pr-2">
              <div
                className="reveal rounded-2xl px-8 py-7 w-full max-w-[320px]"
                style={{
                  background: 'rgba(12,18,10,0.78)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(201,169,122,0.16)',
                  boxShadow: '0 16px 56px rgba(0,0,0,0.55)',
                }}
              >
                {/* Double-quote icon */}
                <div
                  className="text-[#c9a97a] text-[3.2rem] leading-none mb-3"
                  style={{ fontFamily: '"Playfair Display", serif', lineHeight: '0.8' }}
                >""</div>
                <p className="text-white/82 text-[14.5px] leading-relaxed mb-5">
                  You are not your past.<br />
                  You are not alone.<br />
                  You are not too much.
                </p>
                {/* Short gold rule */}
                <div className="w-8 h-[2px] mb-5" style={{ background: 'rgba(201,169,122,0.55)' }} />
                <p
                  style={{ fontFamily: '"Playfair Display", serif' }}
                  className="italic text-[#c9a97a] text-[1.35rem] leading-snug mb-4"
                >
                  You are<br />just getting started.
                </p>
                <Heart size={15} className="text-[#c9a97a]" style={{ opacity: 0.55 }} />
              </div>
            </div>

          </div>
        </div>

        {/* ── CTA PANEL ── */}
        <div
          className="relative z-10 mx-10 lg:mx-16 rounded-2xl mb-0"
          style={{ background: 'rgba(18,26,16,0.85)', backdropFilter: 'blur(14px)', border: '1px solid rgba(201,169,122,0.14)' }}
        >
          <div className="flex items-center gap-8 px-8 py-7">

            {/* Left: heading + button */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Leaf size={15} className="text-[#c9a97a]" />
              </div>
              <h3 className="text-white text-[1.3rem] font-semibold leading-snug mb-0.5">
                Let's begin your transformation—together.
              </h3>
              <p
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="italic text-[#c9a97a] text-[1rem] mb-5"
              >
                Book your free consultation today.
              </p>
              <button
                className="flex items-center gap-3 px-7 py-3.5 rounded-full text-[11px] font-bold tracking-widest uppercase"
                style={{ border: '1.5px solid rgba(201,169,122,0.6)', color: '#c9a97a', background: 'transparent' }}
              >
                Book My Free Consultation <span className="text-base">→</span>
              </button>
            </div>

            {/* Divider */}
            <div className="w-[1px] self-stretch" style={{ background: 'rgba(255,255,255,0.07)' }} />

            {/* Center: no pressure */}
            <div className="flex items-center gap-4 shrink-0">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ background: 'rgba(201,169,122,0.08)', border: '1px solid rgba(201,169,122,0.25)', color: '#c9a97a' }}
              >
                <Heart size={20} />
              </div>
              <p className="text-white/55 text-[13px] leading-relaxed">
                No pressure,<br />
                just a conversation.<br />
                Let's see if we're the right fit.
              </p>
            </div>

            {/* Divider */}
            <div className="w-[1px] self-stretch" style={{ background: 'rgba(255,255,255,0.07)' }} />

            {/* Right: Jennifer sign-off */}
            <div className="shrink-0 text-right">
              <p
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="italic text-[#c9a97a] text-[1.6rem] leading-snug"
              >
                I can't wait<br />to meet you.
              </p>
              <div className="flex items-center justify-end gap-1 mt-2">
                <Heart size={13} className="text-[#c9a97a]" />
                <span
                  style={{ fontFamily: '"Playfair Display", serif' }}
                  className="italic text-white/60 text-[14px]"
                >— Jennifer</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── PROMISE BAR ── */}
        <div
          className="relative z-10 mt-4 px-6 lg:px-16 py-6 flex flex-col lg:flex-row items-center lg:items-center gap-6 lg:gap-8"
          style={{ background: 'rgba(10,14,9,0.92)', borderTop: '1px solid rgba(201,169,122,0.10)' }}
        >
          {/* Promise label */}
          <div className="flex items-center gap-3 shrink-0 border-b lg:border-b-0 lg:border-r border-white/8 pb-4 lg:pb-0 pr-0 lg:pr-8 w-full lg:w-auto justify-center lg:justify-start">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ background: 'rgba(201,169,122,0.08)', border: '1px solid rgba(201,169,122,0.25)', color: '#c9a97a' }}
            >
              <Shield size={18} />
            </div>
            <span className="text-[#c9a97a] text-[10px] font-bold tracking-[0.22em] uppercase leading-snug">
              Your Well-Being Is<br />Our Promise
            </span>
          </div>

          {/* 4 trust items */}
          <div className="w-full lg:flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Lock size={16} />, title: 'Safe & Confidential', desc: 'Your privacy is always protected.' },
              { icon: <Heart size={16} />, title: 'Compassionate Care', desc: "You'll always be met with kindness." },
              { icon: <Calendar size={16} />, title: 'On Your Terms', desc: 'Flexible scheduling that works for you.' },
              { icon: <Sparkles size={16} />, title: 'Real Results', desc: 'Meaningful change is possible.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: 'rgba(201,169,122,0.06)', border: '1px solid rgba(201,169,122,0.18)', color: '#c9a97a' }}
                >
                  {icon}
                </div>
                <div>
                  <div className="text-white text-[11.5px] font-semibold">{title}</div>
                  <div className="text-white/38 text-[10.5px] mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom tagline ── */}
        <div
          className="relative z-10 py-5 text-center border-t"
          style={{ borderColor: 'rgba(201,169,122,0.08)', background: 'rgba(4,8,3,0.95)' }}
        >
          <p className="text-white/40 text-[12.5px] tracking-wide">
            <Heart size={11} className="inline text-[#c9a97a] mr-1.5 align-middle" />
            You deserve a life that feels like you again.{' '}
            <span className="text-[#c9a97a] font-semibold tracking-[0.18em] uppercase text-[11px]">
              Let's Make That Happen — Together.
            </span>
            <Leaf size={11} className="inline text-[#c9a97a] ml-1.5 align-middle" />
          </p>
        </div>

      </section>

      {/* ─── TESTIMONIALS SECTION ─── */}
      <section className="relative overflow-hidden" style={{ background: '#080d07' }}>

        {/* Ambient background */}
        <div className="absolute inset-0">
          <img src="/jennifer-portrait.png" alt="" className="w-full h-full object-cover opacity-15" style={{ filter: 'blur(3px) saturate(0.5)', objectPosition: 'center' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #080d07 0%, rgba(8,13,7,0.82) 40%, rgba(8,13,7,0.92) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(8,13,7,0.8) 0%, transparent 40%, transparent 60%, rgba(8,13,7,0.8) 100%)' }} />
        </div>

        <div className="relative z-10 px-10 lg:px-16 pt-16 pb-0">

          {/* ── Header ── */}
          <div className="text-center mb-12">
            <div className="reveal flex items-center justify-center gap-2 mb-4">
              <Flower2 size={13} className="text-[#c9a97a]" />
              <span className="text-[#c9a97a] text-[11px] font-bold tracking-[0.28em] uppercase">Real Stories. Real Healing.</span>
            </div>
            <h2
              style={{ fontFamily: '"Playfair Display", serif' }}
              className="reveal text-[3.6rem] xl:text-[4.2rem] font-medium leading-[1.05] text-white mb-0"
            >
              Lives transformed.
            </h2>
            <h2
              style={{ fontFamily: '"Playfair Display", serif' }}
              className="reveal d-100 text-[3.6rem] xl:text-[4.2rem] font-medium leading-[1.05] italic text-[#c9a97a] mb-5"
            >
              Hearts renewed.
            </h2>
            {/* Gold dot */}
            <div className="flex items-center justify-center gap-2 mb-5">
              <div className="w-12 h-[1px]" style={{ background: 'rgba(201,169,122,0.3)' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-[#c9a97a]" />
              <div className="w-12 h-[1px]" style={{ background: 'rgba(201,169,122,0.3)' }} />
            </div>
            <p className="reveal d-200 text-white/52 text-[15px] leading-relaxed">
              Jennifer creates a safe space where clients feel seen, understood,<br />
              and empowered to heal from the inside out.
            </p>
          </div>

          {/* ── 3 Testimonial Cards ── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-10">

            {/* LEFT: Text testimonial */}
            <div
              className="reveal scale-in card-hover rounded-2xl p-7 flex flex-col"
              style={{ background: 'rgba(18,26,16,0.80)', backdropFilter: 'blur(14px)', border: '1px solid rgba(201,169,122,0.13)', boxShadow: '0 8px 40px rgba(0,0,0,0.45)' }}
            >
              <div
                className="text-[#c9a97a] text-[3rem] leading-none mb-4"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >""</div>
              <p className="text-white/80 text-[14px] leading-relaxed flex-1 mb-6">
                I came to Jennifer at my lowest point. Through her guidance, I found clarity, confidence, and a version of myself I hadn't seen in years.
              </p>
              <div className="w-8 h-[1.5px] mb-5" style={{ background: 'rgba(201,169,122,0.45)' }} />
              <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/64?img=5" alt="Amanda R." className="w-10 h-10 rounded-full object-cover border" style={{ borderColor: 'rgba(201,169,122,0.3)' }} />
                <div>
                  <div className="text-white text-[13px] font-semibold">Amanda R.</div>
                  <div className="text-white/45 text-[11px]">Anxiety & Overthinking</div>
                  <div className="flex gap-0.5 mt-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="#c9a97a" className="text-[#c9a97a]" />)}
                  </div>
                </div>
              </div>
            </div>

            {/* CENTER: Featured video story card */}
            <div
              className="reveal scale-in card-hover rounded-2xl overflow-hidden flex flex-col"
              style={{
                background: '#141d12',
                border: '1.5px solid rgba(201,169,122,0.28)',
                boxShadow: '0 16px 60px rgba(0,0,0,0.6)',
                transitionDelay: '80ms',
              }}
            >
              {/* Video story photo */}
              <div className="relative">
                {/* Video badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(10,15,9,0.75)', backdropFilter: 'blur(8px)', border: '1px solid rgba(201,169,122,0.2)' }}>
                  <Play size={10} fill="#c9a97a" className="text-[#c9a97a]" />
                  <span className="text-[#c9a97a] text-[10px] font-bold tracking-widest uppercase">Video Story</span>
                </div>
                <img
                  src="/jennifer-portrait.png"
                  alt="Sarah M."
                  className="w-full object-cover block"
                  style={{ height: '240px', filter: 'brightness(0.7) saturate(0.9)' }}
                />
                {/* Dark gradient bottom */}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(20,29,18,0.97) 100%)' }} />
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(6px)', border: '1.5px solid rgba(255,255,255,0.35)' }}
                  >
                    <Play size={20} fill="white" className="text-white ml-0.5" />
                  </div>
                </div>
                {/* Quote overlaid at bottom of photo */}
                <div className="absolute bottom-0 left-0 right-0 px-6 pb-5">
                  <p
                    style={{ fontFamily: '"Playfair Display", serif' }}
                    className="text-white text-[1.05rem] font-medium leading-snug"
                  >
                    "Jennifer didn't just listen,<br />
                    she truly understood me.<br />
                    <em className="italic text-[#c9a97a]">That changed everything."</em>
                  </p>
                </div>
              </div>
              {/* Card bottom */}
              <div className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/64?img=9" alt="Sarah M." className="w-9 h-9 rounded-full object-cover border" style={{ borderColor: 'rgba(201,169,122,0.3)' }} />
                  <div>
                    <div className="text-white text-[12.5px] font-semibold">Sarah M.</div>
                    <div className="text-white/45 text-[11px]">Burnout & Self-Worth</div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="#c9a97a" className="text-[#c9a97a]" />)}
                  <span className="text-white/60 text-[11px] ml-1">5.0</span>
                </div>
              </div>
            </div>

            {/* RIGHT: Text testimonial */}
            <div
              className="reveal scale-in card-hover rounded-2xl p-7 flex flex-col"
              style={{ background: 'rgba(18,26,16,0.80)', backdropFilter: 'blur(14px)', border: '1px solid rgba(201,169,122,0.13)', boxShadow: '0 8px 40px rgba(0,0,0,0.45)', transitionDelay: '160ms' }}
            >
              <div
                className="text-[#c9a97a] text-[3rem] leading-none mb-4"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >""</div>
              <p className="text-white/80 text-[14px] leading-relaxed flex-1 mb-6">
                Therapy with Jennifer helped me heal old wounds and build healthier relationships. I finally feel at peace.
              </p>
              <div className="w-8 h-[1.5px] mb-5" style={{ background: 'rgba(201,169,122,0.45)' }} />
              <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/64?img=12" alt="Michael T." className="w-10 h-10 rounded-full object-cover border" style={{ borderColor: 'rgba(201,169,122,0.3)' }} />
                <div>
                  <div className="text-white text-[13px] font-semibold">Michael T.</div>
                  <div className="text-white/45 text-[11px]">Relationship & Stress</div>
                  <div className="flex gap-0.5 mt-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="#c9a97a" className="text-[#c9a97a]" />)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Center italic pull-quote ── */}
          <div className="reveal flex items-center justify-center gap-5 mb-10">
            <Leaf size={20} className="text-[#c9a97a] opacity-50 shrink-0" style={{ transform: 'scaleX(-1)' }} />
            <p
              style={{ fontFamily: '"Playfair Display", serif' }}
              className="italic text-white/80 text-[1.25rem] leading-snug text-center"
            >
              "You're not just another client.<br />
              <span className="text-[#c9a97a]">You're a story worth healing.</span>
            </p>
            <Leaf size={20} className="text-[#c9a97a] opacity-50 shrink-0" />
          </div>

          {/* ── Stats bar ── */}
          <div
            className="reveal rounded-2xl mb-0"
            style={{ background: 'rgba(15,22,13,0.85)', border: '1px solid rgba(201,169,122,0.10)' }}
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-6 md:gap-y-0 divide-x-0 md:divide-x divide-white/6 px-2 py-6">
              {[
                { icon: <Users size={22} />, stat: '200+', label: 'Clients Helped', sub: 'And counting' },
                { icon: <Star size={22} />, stat: '4.9/5', label: 'Average Rating', sub: 'Across all platforms' },
                { icon: <Heart size={22} />, stat: '98%', label: 'Clients Recommend', sub: 'To their loved ones' },
                { icon: <MessageCircle size={22} />, stat: '1000+', label: 'Sessions Completed', sub: 'With care & compassion' },
                { icon: <Shield size={22} />, stat: '100%', label: 'Confidential & Safe', sub: 'Your privacy is always protected' },
              ].map(({ icon, stat, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-2 px-4 py-2">
                  <div className="text-[#c9a97a] opacity-60 mb-1">{icon}</div>
                  <div
                    style={{ fontFamily: '"Playfair Display", serif' }}
                    className="text-white text-[2rem] font-medium leading-none"
                  >{stat}</div>
                  <div className="text-white/65 text-[12px] font-semibold">{label}</div>
                  <div className="text-white/35 text-[10.5px]">{sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── CTA button ── */}
          <div className="flex justify-center py-8">
            <button
              className="flex items-center gap-3 px-8 py-3.5 rounded-full text-[11px] font-bold tracking-widest uppercase"
              style={{ border: '1.5px solid rgba(201,169,122,0.4)', color: '#c9a97a', background: 'rgba(20,29,18,0.6)', backdropFilter: 'blur(8px)' }}
            >
              Read More Stories <span className="text-base">→</span>
            </button>
          </div>

        </div>

      </section>

      {/* ─── FAQ SECTION ─── */}
      <section id="faqs" className="relative overflow-hidden pt-24 pb-0" style={{ background: '#090e08' }}>

        {/* Header */}
        <div className="relative z-10 text-center mb-16 px-6">
          <div className="reveal flex items-center justify-center gap-2 mb-4">
            <Leaf size={12} className="text-[#c9a97a]" />
            <span className="text-[#c9a97a] text-[10px] font-bold tracking-[0.3em] uppercase">FAQ</span>
          </div>
          <h2
            style={{ fontFamily: '"Playfair Display", serif' }}
            className="reveal text-[3.6rem] xl:text-[4.2rem] font-medium leading-[1.05] text-white mb-0"
          >
            Questions are natural.
          </h2>
          <h2
            style={{ fontFamily: '"Playfair Display", serif' }}
            className="reveal d-100 text-[3.6rem] xl:text-[4.2rem] font-medium leading-[1.05] italic text-[#c9a97a] mb-5"
          >
            Getting help is the brave step.
          </h2>
          
          {/* Gold dot & line divider */}
          <div className="reveal d-150 flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-[1.5px]" style={{ background: 'linear-gradient(to right, transparent, rgba(201,169,122,0.4))' }} />
            <Sparkles size={12} className="text-[#c9a97a] opacity-80" />
            <div className="w-16 h-[1.5px]" style={{ background: 'linear-gradient(to left, transparent, rgba(201,169,122,0.4))' }} />
          </div>

          <p className="reveal d-200 text-white/50 text-[14.5px] leading-relaxed max-w-2xl mx-auto">
            Here are answers to some of the most common questions<br />
            about starting therapy with Jennifer.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 flex flex-col lg:flex-row gap-8 items-start mb-20">
          
          {/* Left: FAQ Accordion items */}
          <div className="w-full lg:w-[63%] flex flex-col gap-3">
            {[
              {
                icon: <MessageCircle size={18} />,
                q: "Is therapy confidential?",
                a: "Absolutely. Your privacy is my top priority. Everything you share is 100% confidential and protected by professional ethics and legal standards."
              },
              {
                icon: <Monitor size={18} />,
                q: "Do you offer online or in-person sessions?",
                a: "Yes, I offer both convenient online video sessions (telehealth) and in-person sessions at my cozy office. You can choose the format that feels most comfortable and fits your schedule."
              },
              {
                icon: <Shield size={18} />,
                q: "Do you accept insurance?",
                a: "I operate as an out-of-network provider. I can provide you with a monthly superbill to submit to your insurance company for potential reimbursement. Please check with your provider regarding out-of-network benefits."
              },
              {
                icon: <Clock size={18} />,
                q: "How long does therapy take to work?",
                a: "The duration of therapy is unique to each individual. Some clients feel a sense of relief and gain clarity within a few sessions, while others choose longer-term therapy to process deeper patterns and achieve lasting growth."
              },
              {
                icon: <User size={18} />,
                q: "What can I expect in my first session?",
                a: "Our first session is a gentle, low-pressure conversation. We'll explore what brings you to therapy, discuss your goals, and begin building a collaborative relationship. It's a safe space to share as much or as little as you feel ready to."
              },
              {
                icon: <Heart size={18} />,
                q: "What if I'm nervous or unsure about starting?",
                a: "It is completely normal to feel nervous or hesitant before starting therapy. Taking the first step requires courage. We will go entirely at your pace, and there is no pressure to share anything before you feel ready."
              },
              {
                icon: <Calendar size={18} />,
                q: "How often will we meet?",
                a: "Typically, we meet weekly or bi-weekly. Consistent sessions build momentum and support your progress. As you begin to feel stronger and reach your goals, we can discuss transitioning to less frequent check-ins."
              },
              {
                icon: <HelpCircle size={18} />,
                q: "Do you help with specific issues or life transitions?",
                a: "Yes, I specialize in supporting clients through anxiety, career burnout, life transitions, relationship challenges, and self-worth. We'll tailor our approach to address your unique situation."
              }
            ].map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="reveal rounded-xl overflow-hidden transition-all duration-300"
                  style={{
                    background: isOpen ? 'rgba(20,29,18,0.45)' : 'rgba(14,20,13,0.35)',
                    border: isOpen ? '1px solid rgba(201,169,122,0.22)' : '1px solid rgba(255,255,255,0.04)',
                    boxShadow: isOpen ? '0 8px 32px rgba(0,0,0,0.25)' : 'none'
                  }}
                >
                  <button
                    className="w-full flex items-center justify-between px-6 py-4.5 text-left"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon container */}
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                        style={{
                          background: isOpen ? 'rgba(201,169,122,0.1)' : 'rgba(255,255,255,0.02)',
                          border: isOpen ? '1px solid rgba(201,169,122,0.28)' : '1px solid rgba(255,255,255,0.08)',
                          color: isOpen ? '#c9a97a' : 'rgba(255,255,255,0.6)'
                        }}
                      >
                        {item.icon}
                      </div>
                      <span
                        className="text-[14.5px] font-semibold transition-colors duration-200"
                        style={{ color: isOpen ? '#ffffff' : 'rgba(255,255,255,0.85)' }}
                      >
                        {item.q}
                      </span>
                    </div>
                    
                    {/* Plus/minus toggler */}
                    <div className="text-white/60 shrink-0 ml-4">
                      {isOpen ? <Minus size={15} className="text-[#c9a97a]" /> : <Plus size={15} />}
                    </div>
                  </button>

                  {/* Expanded content */}
                  <div
                    className="transition-all duration-300 ease-in-out"
                    style={{
                      maxHeight: isOpen ? '200px' : '0px',
                      opacity: isOpen ? 1 : 0,
                      overflow: 'hidden'
                    }}
                  >
                    <div className="px-6 pb-5 pt-0.5 ml-14 text-[13.5px] leading-relaxed text-white/65">
                      {item.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Info / Contact box */}
          <div
            className="reveal w-full lg:w-[37%] rounded-2xl overflow-hidden flex flex-col shrink-0"
            style={{
              background: 'rgba(14,20,13,0.6)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(201,169,122,0.16)',
              boxShadow: '0 16px 48px rgba(0,0,0,0.45)',
              alignSelf: 'stretch'
            }}
          >
            {/* Office room photo */}
            <div className="relative h-[200px] overflow-hidden">
              <img
                src="/step1.png"
                alt="Cozy therapy office room"
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(0.6) saturate(0.85)' }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(14,20,13,0.98) 100%)' }} />
            </div>

            {/* Content info */}
            <div className="flex-1 flex flex-col items-center text-center p-8 pt-2">
              {/* Gold leaf icon badge */}
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-5 shrink-0"
                style={{
                  background: 'rgba(201,169,122,0.06)',
                  border: '1.5px solid rgba(201,169,122,0.28)',
                  color: '#c9a97a'
                }}
              >
                <Leaf size={22} />
              </div>

              <h3
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="text-white text-[1.65rem] font-medium mb-3"
              >
                Still have a question?
              </h3>

              {/* Gold line rule */}
              <div className="w-8 h-[1.5px] bg-[#c9a97a]/35 mb-4" />

              <p className="text-white/60 text-[13px] leading-relaxed max-w-[260px] mb-8">
                I'm here to help. Reach out anytime or book a free consultation and we'll talk through it together.
              </p>

              <button
                className="w-full py-3.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-8 transition-colors duration-200"
                style={{
                  border: '1.5px solid rgba(201,169,122,0.4)',
                  color: '#c9a97a',
                  background: 'rgba(20,29,18,0.5)',
                }}
              >
                Book a Free Consultation <span className="text-xs ml-1">→</span>
              </button>

              {/* Fine separator line */}
              <div className="w-full h-[1px] bg-white/8 mb-8" />

              {/* Phone contact details */}
              <div className="flex items-center gap-4 text-left w-full px-1">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: 'rgba(201,169,122,0.08)',
                    color: '#c9a97a'
                  }}
                >
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-white text-[12px] font-semibold">Prefer to talk?</div>
                  <div className="text-white/40 text-[10.5px] mb-0.5">Call or text us anytime.</div>
                  <div className="text-[#c9a97a] text-[15.5px] font-bold tracking-wider">(619) 555-0198</div>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* ── TRUST BAR ── */}
        <div
          className="relative z-10 w-full"
          style={{ background: 'rgba(10,14,9,0.92)', borderTop: '1px solid rgba(201,169,122,0.12)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left side: Sacred trust badge */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="relative flex items-center justify-center">
                <div className="w-14 h-14 rounded-full border border-[#c9a97a]/25 flex items-center justify-center text-[#c9a97a]"
                     style={{ boxShadow: '0 0 15px rgba(201,169,122,0.15)' }}>
                  <Lock size={20} />
                </div>
                {/* Inner ring */}
                <div className="absolute inset-1 rounded-full border border-[#c9a97a]/10 pointer-events-none" />
              </div>
              <div>
                <div className="text-white text-[13.5px] font-semibold leading-snug">Your trust is sacred.</div>
                <div style={{ fontFamily: '"Playfair Display", serif' }} className="italic text-[#c9a97a] text-[13.5px]">Your healing is safe here.</div>
              </div>
            </div>

            {/* Vertical separator on desktop */}
            <div className="hidden md:block w-[1px] h-10 bg-white/10" />

            {/* Right side: 4 items */}
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {[
                { icon: <Lock size={15} />, title: '100% Confidential', desc: 'Your privacy is always protected.' },
                { icon: <Heart size={15} />, title: 'Non-Judgmental', desc: 'A safe space to be fully yourself.' },
                { icon: <Calendar size={15} />, title: 'Flexible Scheduling', desc: 'Sessions that fit your life.' },
                { icon: <Flower2 size={15} />, title: 'Client-Centered Care', desc: 'Your goals, your pace, your healing.' }
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(201,169,122,0.06)', color: '#c9a97a', border: '1px solid rgba(201,169,122,0.15)' }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div className="text-white text-[11px] font-bold tracking-wide">{title}</div>
                    <div className="text-white/40 text-[9.5px] mt-0.5 leading-snug">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* ─── FOOTER SECTION ─── */}
      <footer className="relative overflow-hidden pt-20 pb-8" style={{ background: '#050705', borderTop: '1px solid rgba(201,169,122,0.12)' }}>

        {/* ── 1. Top Panel (Pre-Footer Banner) ── */}
        <div className="max-w-7xl mx-auto px-6 lg:px-16 mb-20">
          <div 
            className="reveal scale-in relative rounded-2xl overflow-hidden flex flex-col lg:flex-row items-stretch"
            style={{ 
              background: '#090e08', 
              border: '1.5px solid rgba(201,169,122,0.22)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.5)'
            }}
          >
            {/* Left side content (60% width) */}
            <div className="w-full lg:w-[60%] p-10 lg:p-14 flex flex-col justify-center relative z-10">
              <div className="flex items-start gap-4 mb-4">
                <Leaf size={24} className="text-[#c9a97a] shrink-0 mt-1" />
                <div>
                  <h3 
                    style={{ fontFamily: '"Playfair Display", serif' }} 
                    className="text-white text-[2rem] lg:text-[2.5rem] font-medium leading-[1.15]"
                  >
                    You're not just looking for therapy.
                  </h3>
                  <h3 
                    style={{ fontFamily: '"Playfair Display", serif' }} 
                    className="italic text-[#c9a97a] text-[2rem] lg:text-[2.5rem] font-medium leading-[1.15] mt-1"
                  >
                    You're looking for change.
                  </h3>
                </div>
              </div>

              {/* Sparkle divider line */}
              <div className="flex items-center gap-3 my-6">
                <div className="w-16 h-[1px]" style={{ background: 'linear-gradient(to right, transparent, rgba(201,169,122,0.35))' }} />
                <Sparkles size={12} className="text-[#c9a97a] opacity-80" />
                <div className="w-16 h-[1px]" style={{ background: 'linear-gradient(to left, transparent, rgba(201,169,122,0.35))' }} />
              </div>

              <p 
                style={{ fontFamily: '"Playfair Display", serif' }} 
                className="text-white/80 text-[1.4rem] lg:text-[1.6rem] font-light italic"
              >
                Let's take the first step—together.
              </p>
            </div>

            {/* Vertical divider line */}
            <div className="hidden lg:block w-[1.5px] self-stretch" style={{ background: 'linear-gradient(to bottom, rgba(201,169,122,0), rgba(201,169,122,0.25) 30%, rgba(201,169,122,0.25) 70%, rgba(201,169,122,0))' }} />

            {/* Right side content (40% width) with ambient photo background */}
            <div className="w-full lg:w-[40%] p-10 lg:p-14 flex flex-col justify-center items-center text-center relative overflow-hidden min-h-[300px]">
              {/* Cozy photo with candle/plant in background */}
              <div className="absolute inset-0 z-0">
                <img 
                  src="/step1.png" 
                  alt="" 
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.28) saturate(0.85)', objectPosition: 'right center' }} 
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #090e08 0%, rgba(9,14,8,0.7) 40%, rgba(9,14,8,0.4) 100%)' }} />
              </div>

              {/* Content overlay */}
              <div className="relative z-10 flex flex-col items-center">
                <Heart size={20} className="text-[#c9a97a] mb-3" />
                <span className="text-[#c9a97a] text-[10px] font-bold tracking-[0.25em] uppercase mb-4">
                  I Can't Wait to Meet You.
                </span>
                <p className="text-white/75 text-[13px] leading-relaxed mb-6 max-w-xs">
                  Compassionate support.<br />
                  Real connection. Lasting change.
                </p>

                <button 
                  className="px-8 py-3.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 transition-all duration-300 hover:bg-[#c9a97a] hover:text-[#090e08]"
                  style={{ 
                    border: '1.5px solid rgba(201,169,122,0.6)', 
                    color: '#c9a97a',
                    background: 'rgba(20,29,18,0.7)',
                    backdropFilter: 'blur(4px)'
                  }}
                >
                  Book My Free Consultation <span className="text-xs ml-1">→</span>
                </button>

                <p className="text-white/35 text-[9px] uppercase tracking-wider mb-0.5">
                  Spots are limited each month.
                </p>
                <p 
                  style={{ fontFamily: '"Playfair Display", serif' }} 
                  className="text-[#c9a97a] italic text-[12.5px] leading-none"
                >
                  Your healing journey matters.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. Main Footer Links & Info ── */}
        <div className="max-w-7xl mx-auto px-6 lg:px-16 mb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          
          {/* Logo & Contact details (4 cols) */}
          <div className="reveal flex flex-col gap-6 lg:col-span-4">
            <div className="flex flex-col gap-1">
              <Leaf size={24} className="text-[#c9a97a] mb-2" />
              <div style={{ fontFamily: '"Playfair Display", serif' }} className="text-2xl font-medium tracking-wide text-white">
                JENNIFER RANKIN
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-10 h-[1px] bg-[#c9a97a]/40" />
                <span className="text-[#c9a97a] text-[9.5px] font-bold tracking-[0.35em] uppercase">Therapy</span>
                <div className="w-10 h-[1px] bg-[#c9a97a]/40" />
              </div>
            </div>

            <p className="text-white/50 text-[13px] leading-relaxed max-w-xs">
              Compassionate therapy.<br />
              Meaningful change. Real results.
            </p>

            {/* Contact Info Items */}
            <div className="flex flex-col gap-3 mt-2">
              <a href="tel:6195550198" className="flex items-center gap-3 text-white/70 hover:text-[#c9a97a] transition-colors text-[13px]">
                <Phone size={15} className="text-[#c9a97a]/80" />
                <span>(619) 555-0198</span>
              </a>
              <a href="mailto:hello@jenniferrankintherapy.com" className="flex items-center gap-3 text-white/70 hover:text-[#c9a97a] transition-colors text-[13px] break-all">
                <Mail size={15} className="text-[#c9a97a]/80" />
                <span>hello@jenniferrankintherapy.com</span>
              </a>
              <div className="flex items-center gap-3 text-white/70 text-[13px]">
                <MapPin size={15} className="text-[#c9a97a]/80" />
                <span>San Diego, California</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 text-[13px]">
                <Calendar size={15} className="text-[#c9a97a]/80" />
                <span>Online & In-Person Sessions</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3.5 mt-2">
              {[
                {
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                    </svg>
                  ),
                  link: '#'
                },
                {
                  icon: (
                    <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                  link: '#'
                },
                {
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  ),
                  link: '#'
                }
              ].map((soc, i) => (
                <a 
                  key={i}
                  href={soc.link}
                  className="w-9 h-9 rounded-full border border-white/8 flex items-center justify-center text-white/60 hover:text-[#c9a97a] hover:border-[#c9a97a]/40 transition-all duration-200"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="reveal d-100 flex flex-col gap-5 lg:col-span-2">
            <h4 className="text-[#c9a97a] text-[10px] font-bold tracking-[0.25em] uppercase border-b border-white/5 pb-3">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3 text-[13px] text-white/60">
              {[
                { label: 'Home', href: '#' },
                { label: 'About Jennifer', href: '#about' },
                { label: 'Services', href: '#services', sub: true },
                { label: 'Specializations', href: '#specializations', sub: true },
                { label: 'How It Works', href: '#how-it-works' },
                { label: 'FAQs', href: '#faqs' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Blog', href: '#blog' },
                { label: 'Contact', href: '#contact' }
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-[#c9a97a] transition-colors flex items-center justify-between group">
                    <span>{link.label}</span>
                    {link.sub && <span className="text-[10px] text-white/20 group-hover:text-[#c9a97a]/60 transition-colors">›</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links (2 cols) */}
          <div className="reveal d-150 flex flex-col gap-5 lg:col-span-2">
            <h4 className="text-[#c9a97a] text-[10px] font-bold tracking-[0.25em] uppercase border-b border-white/5 pb-3">
              Services
            </h4>
            <ul className="flex flex-col gap-3 text-[13px] text-white/60">
              {[
                'Anxiety Therapy',
                'Depression Therapy',
                'Trauma Therapy',
                'Life Transitions',
                'Stress & Burnout',
                'Self-Esteem & Confidence',
                'Mindfulness-Based Therapy',
                'EMDR Therapy'
              ].map((srv, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-[#c9a97a] transition-colors">
                    {srv}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links (2 cols) */}
          <div className="reveal d-200 flex flex-col gap-5 lg:col-span-2">
            <h4 className="text-[#c9a97a] text-[10px] font-bold tracking-[0.25em] uppercase border-b border-white/5 pb-3">
              Resources
            </h4>
            <ul className="flex flex-col gap-3 text-[13px] text-white/60">
              {[
                'Therapy FAQs',
                'Preparing for Your First Session',
                'Insurance & Payments',
                'Forms & Policies',
                'Recommended Resources'
              ].map((rsc, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-[#c9a97a] transition-colors">
                    {rsc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Connected (3 cols) */}
          <div className="reveal d-250 lg:col-span-4 w-full">
            <div 
              className="rounded-2xl p-6 flex flex-col gap-4"
              style={{ 
                background: 'rgba(14,20,13,0.4)', 
                border: '1px solid rgba(201,169,122,0.14)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.3)'
              }}
            >
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#c9a97a]" />
                <span className="text-[#c9a97a] text-[10px] font-bold tracking-[0.2em] uppercase">
                  Stay Connected
                </span>
              </div>

              <p className="text-white/60 text-[12.5px] leading-relaxed">
                Therapy insights, self-care tips, and updates—straight to your inbox.
              </p>

              <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2.5 mt-2">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full px-4 py-3 rounded-xl text-[13px] text-white placeholder-white/25 focus:outline-none focus:border-[#c9a97a]/50 transition-colors"
                  style={{ 
                    background: 'rgba(10,14,9,0.7)', 
                    border: '1px solid rgba(255,255,255,0.06)' 
                  }}
                />
                <button 
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-colors duration-250"
                  style={{ 
                    background: '#c9a97a', 
                    color: '#050705'
                  }}
                >
                  Join the Community
                </button>
              </form>

              <div className="flex items-center gap-2 text-white/35 text-[10px] justify-center mt-1">
                <Lock size={10} className="text-[#c9a97a]/60" />
                <span>We respect your privacy. Unsubscribe anytime.</span>
              </div>
            </div>
          </div>

        </div>

        {/* ── 3. Trust / Credentials Bar ── */}
        <div 
          className="reveal w-full border-t border-b border-white/5 py-8 mb-8"
          style={{ background: 'rgba(10,14,9,0.4)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: <Shield size={20} />, title: 'Licensed & Insured', desc: 'LCSW #123456' },
              { icon: <Award size={20} />, title: 'Ethical & Professional', desc: 'ACA Code of Ethics' },
              { icon: <Lock size={20} />, title: '100% Confidential', desc: 'Your privacy is always protected.' },
              { icon: <Heart size={20} />, title: 'Client-Centered Care', desc: 'You are seen. You are heard. You matter.' },
              { icon: <Leaf size={20} />, title: 'Continuing Education', desc: 'Committed to growth and excellence.' }
            ].map((cred, i) => (
              <div key={i} className="flex items-start gap-3">
                <div 
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(201,169,122,0.06)', color: '#c9a97a', border: '1px solid rgba(201,169,122,0.15)' }}
                >
                  {cred.icon}
                </div>
                <div>
                  <div className="text-white text-[11px] font-bold tracking-wide uppercase leading-tight">
                    {cred.title}
                  </div>
                  <div className="text-white/40 text-[9.5px] mt-1 leading-snug">
                    {cred.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 4. Bottom Copy bar ── */}
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-white/35">
          <div className="flex items-center gap-2">
            <Leaf size={14} className="text-[#c9a97a]/50" />
            <span>© 2024 Jennifer Rankin Therapy, Inc. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a href="#" className="hover:text-[#c9a97a] transition-colors">Privacy Policy</a>
            <span className="text-white/10">|</span>
            <a href="#" className="hover:text-[#c9a97a] transition-colors">Terms of Service</a>
            <span className="text-white/10">|</span>
            <a href="#" className="hover:text-[#c9a97a] transition-colors">Notice of Privacy Practices</a>
            <span className="text-white/10">|</span>
            <a href="#" className="hover:text-[#c9a97a] transition-colors">Website by [Your Studio]</a>
          </div>
        </div>

      </footer>

    </div>
  );
}

export default App;
