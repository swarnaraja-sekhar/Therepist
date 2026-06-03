import { useEffect } from 'react';
import { Play, Calendar, Users, Star, Heart, Lock, Flower2, HeadphonesIcon, Shield, Leaf } from 'lucide-react';

function App() {
  // ── Scroll reveal observer ──
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
          <div className="w-full pt-28 pb-16 flex">

            {/* Left Text Content */}
            <div className="flex flex-col justify-center w-[46%] pl-8 lg:pl-16 pr-6">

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
        <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3 w-[250px]">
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

      {/* ─── YOU'RE NOT ALONE SECTION ─── */}
      <section className="bg-[#f4f0e8] relative overflow-hidden">

        {/* Upper: 3-column layout */}
        <div className="grid grid-cols-12 items-end">

          {/* LEFT: Text */}
          <div className="reveal from-left col-span-5 pt-16 pb-10 pl-14 lg:pl-20 pr-6">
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
          <div className="reveal scale-in d-200 col-span-4 relative flex justify-center items-end">
            <img
              src="/not-alone.png"
              alt="Woman looking thoughtful"
              className="w-full h-[440px] object-cover object-top"
              style={{ borderRadius: '50% 50% 0 0 / 40% 40% 0 0' }}
            />
          </div>

          {/* RIGHT: Quote */}
          <div className="reveal from-right d-100 col-span-3 pt-16 pb-10 pl-6 pr-10">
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
          <div className="reveal px-14 lg:px-20 py-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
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

          {/* Before / After Cards */}
          <div className="grid grid-cols-5 gap-3">
            {[
              { before: 'Constant anxiety and racing thoughts', after: 'Calm mind and emotional clarity', icon: <Flower2 size={18} className="text-[#b56b6b]" />, beforeBg: 'linear-gradient(to bottom, #1a1a1a 0%, #2d2520 100%)', afterBg: 'linear-gradient(to top, #d4a96a 0%, #e8c992 50%, #f5e0b0 100%)' },
              { before: 'Burnout and constant fatigue', after: 'Renewed energy and motivation', icon: <Heart size={18} className="text-[#c4834a]" />, beforeBg: 'linear-gradient(to bottom, #181818 0%, #252830 100%)', afterBg: 'linear-gradient(to top, #c8a060 0%, #e0c080 50%, #f0d8a0 100%)' },
              { before: 'Overthinking and self-doubt', after: 'Confidence and inner peace', icon: <Shield size={18} className="text-[#4a7a5e]" />, beforeBg: 'linear-gradient(to bottom, #1c1c1c 0%, #282828 100%)', afterBg: 'linear-gradient(to top, #c09050 0%, #ddb870 50%, #edd8a0 100%)' },
              { before: 'Relationship stress and disconnection', after: 'Stronger connections and understanding', icon: <Users size={18} className="text-[#8aaa6e]" />, beforeBg: 'linear-gradient(to bottom, #1a1a1a 0%, #252520 100%)', afterBg: 'linear-gradient(to top, #bfa060 0%, #d8b870 50%, #ecd898 100%)' },
              { before: 'Feeling lost and stuck in life', after: 'Purpose, direction, and fulfillment', icon: <Star size={18} className="text-[#c9a97a]" />, beforeBg: 'linear-gradient(to bottom, #181818 0%, #202020 100%)', afterBg: 'linear-gradient(to top, #c8a055 0%, #ddc070 50%, #ecd8a0 100%)' },
            ].map(({ before, after, icon, beforeBg, afterBg }, idx) => (
              <div key={before} className="reveal scale-in card-hover rounded-2xl overflow-hidden flex flex-col"
                style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.45)', transitionDelay: `${idx * 80}ms` }}>
                {/* BEFORE top */}
                <div className="relative flex flex-col justify-between p-4" style={{ background: beforeBg, minHeight: '180px' }}>
                  <div className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase text-center">Before</div>
                  <p className="text-white/80 text-[12px] font-medium text-center leading-snug px-1 pb-4">{before}</p>
                </div>
                {/* Center icon connector */}
                <div className="relative flex justify-center z-10" style={{ margin: '-18px 0' }}>
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg border-2 border-[#f0ead8]">
                    {icon}
                  </div>
                </div>
                {/* AFTER bottom */}
                <div className="relative flex flex-col justify-between p-4" style={{ background: afterBg, minHeight: '180px' }}>
                  <div className="h-5" />
                  <p className="text-[#3a2e1a] text-[12px] font-bold text-center leading-snug px-1">{after}</p>
                  <div className="text-[10px] font-bold tracking-[0.2em] text-[#3a2e1a]/50 uppercase text-center mt-1">After</div>
                </div>
              </div>
            ))}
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

    </div>
  );
}

export default App;
