import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sprout, ArrowLeft, ExternalLink } from 'lucide-react';

const BELIEFS = [
  'Your walk with God deserves more than one good hour a week.',
  'The word you hear on Sunday should still be shaping you on Wednesday.',
  'No one should have to do faith alone.',
];

const HOW = [
  { title: 'We keep it honest', desc: 'Rooted is built around Scripture and your own walk with God. No noise, no feed designed to keep you scrolling.' },
  { title: 'We keep it private', desc: 'Your prayers and journal entries are personal. We protect them with the same care you take in writing them.' },
  { title: 'We keep it small and steady', desc: 'Five honest minutes on a Tuesday matter more than a perfect plan you abandon by week two.' },
  { title: 'We keep it together', desc: 'Faith grows in company. Prayer, study and play are better when you share them with people you trust.' },
];

const WHAT = [
  { name: 'SpiritScript', line: 'so Sunday\'s sermon is still with you on Wednesday' },
  { name: 'DevoDesk', line: 'so your devotions fit the season you are actually in' },
  { name: 'BibleWell', line: 'so Scripture makes sense in everyday words' },
  { name: 'SoulNotes and Upper Room', line: 'so you remember what God has done' },
  { name: 'Prayer Wall and The Gathering Place', line: 'so you never carry it alone' },
  { name: 'Bible Playzone', line: 'so learning the Bible can be joyful' },
];

const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export default function About() {
  return (
    <div className="min-h-screen bg-teal-dark">
      <div className="py-20 px-6 md:px-12 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #2D4A4A 0%, #1e3333 60%, #152626 100%)' }}>
        <div className="relative max-w-5xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-peach/70 hover:text-peach font-inter text-sm mb-10 transition-colors no-underline">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#1e3333', border: '1px solid rgba(244,196,160,0.3)' }}>
              <Sprout className="w-6 h-6 text-peach" />
            </div>
            <span className="font-lora text-2xl font-bold text-white">About Rooted</span>
          </div>
          <h1 className="font-lora text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Faith was never meant<br />to be a <em className="text-peach">Sunday event.</em>
          </h1>
          <p className="text-white/70 font-inter text-lg leading-relaxed max-w-2xl">
            We believe the word you heard on Sunday should still be shaping you on Wednesday. Everything we build exists to keep you close to God in the days between Sundays.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 py-20">

        <motion.div {...fade} className="mb-20">
          <p className="text-peach font-inter text-xs font-semibold uppercase tracking-widest mb-3">Why we started</p>
          <h2 className="font-lora text-3xl md:text-4xl text-white mb-6">Sunday fills you up. Then Monday happens.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <p className="text-white/70 font-inter leading-relaxed text-base">
              The sermon that moved you is gone by Tuesday. The Bible plan stalls by week two. The prayer you promised to pray gets buried in a group chat. Not because you don't love God, but because life is loud.
            </p>
            <p className="text-white/70 font-inter leading-relaxed text-base">
              Most of us don't drift from God on purpose. We drift on Wednesday. So we set out to build a place for the days between Sundays. It happens to be an app. It's called Rooted.
            </p>
          </div>
        </motion.div>

        <motion.div {...fade} className="mb-20">
          <p className="text-peach font-inter text-xs font-semibold uppercase tracking-widest mb-6">What we believe</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BELIEFS.map((b, i) => (
              <div key={i} className="p-6 rounded-2xl" style={{ background: 'rgba(244,196,160,0.06)', borderLeft: '4px solid #F4C4A0' }}>
                <p className="font-lora text-xl text-white italic leading-snug">{b}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fade} className="mb-20">
          <p className="text-peach font-inter text-xs font-semibold uppercase tracking-widest mb-3">How we live it out</p>
          <h2 className="font-lora text-3xl md:text-4xl text-white mb-10">The way we build</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOW.map((v, i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/10" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <h3 className="font-lora text-xl text-white mb-2">{v.title}</h3>
                <p className="text-white/60 font-inter text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fade} className="mb-20">
          <p className="text-peach font-inter text-xs font-semibold uppercase tracking-widest mb-3">What it looks like</p>
          <h2 className="font-lora text-3xl md:text-4xl text-white mb-8">Every tool has one job.</h2>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {WHAT.map((w) => (
              <li key={w.name} className="py-4 flex flex-col md:flex-row md:items-baseline md:gap-6">
                <span className="font-lora text-xl text-peach md:w-80 flex-shrink-0">{w.name}</span>
                <span className="text-white/70 font-inter">{w.line}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...fade}
          className="mb-20 p-8 md:p-10 rounded-3xl border border-white/10"
          style={{ background: 'linear-gradient(135deg, rgba(244,196,160,0.07) 0%, rgba(244,196,160,0.02) 100%)' }}>
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="flex-1">
              <p className="text-peach font-inter text-xs font-semibold uppercase tracking-widest mb-3">Who builds Rooted</p>
              <h3 className="font-lora text-3xl text-white font-bold mb-4">Plexodev LLC</h3>
              <p className="text-white/70 font-inter leading-relaxed mb-4">
                Rooted is built by <strong className="text-white">Plexodev</strong>, a US-based software company headquartered in Sheridan, Wyoming. Plexodev builds platforms for businesses, and Rooted is its most personal build: an app made by believers who needed it themselves.
              </p>
              <p className="text-white/70 font-inter leading-relaxed mb-6">
                With 14+ clients served, 40+ platforms deployed, and a team serving businesses since 2016, Plexodev brings the same care that goes into its client work to your walk with God.
              </p>
              <a href="https://plexodev.com" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-peach to-peach-warm text-teal px-6 py-3 rounded-full font-inter font-semibold text-sm hover:shadow-lg transition-all no-underline">
                Learn more about Plexodev <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div className="md:w-64 flex-shrink-0">
              <div className="p-6 rounded-2xl border border-white/10 space-y-4" style={{ background: 'rgba(255,255,255,0.04)' }}>
                <p className="text-white/40 font-inter text-xs uppercase tracking-wide font-semibold">Plexodev at a glance</p>
                {[
                  { label: 'Founded', val: '2016' },
                  { label: 'HQ', val: 'Sheridan, WY, USA' },
                  { label: 'Clients Served', val: '14+' },
                  { label: 'Platforms Deployed', val: '40+' },
                  { label: 'Website', val: 'plexodev.com' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-white/[0.06] pb-2 last:border-0 last:pb-0">
                    <span className="text-white/50 font-inter text-sm">{item.label}</span>
                    <span className="text-white font-inter text-sm font-medium">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="text-center">
          <h2 className="font-lora text-3xl text-white mb-4">Stay rooted all week.</h2>
          <p className="text-white/60 font-inter mb-8">Start with a 7-day trial on iPhone or Android. Cancel anytime.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/#download" className="inline-flex items-center gap-2 bg-gradient-to-r from-peach to-peach-warm text-teal px-8 py-3 rounded-full font-inter font-semibold hover:shadow-lg transition-all no-underline">
              Get Rooted
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 border border-peach/40 text-peach px-8 py-3 rounded-full font-inter hover:bg-peach/10 transition-all no-underline">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
