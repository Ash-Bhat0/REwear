import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Handshake, MessageCircle, Palette, Store } from 'lucide-react';
import { CONTACT_TOPICS } from '../../data/site';
import { Button, DemoTag } from '../../components/rw/ui';

const EMAIL_RE = /^\S+@\S+\.\S+$/;

const ContactPage = () => {
  const [params] = useSearchParams();
  const initialTopic = CONTACT_TOPICS.some((t) => t.value === params.get('topic')) ? params.get('topic') : 'general';
  const [form, setForm] = useState({ name: '', email: '', topic: initialTopic, message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell us your name';
    if (!EMAIL_RE.test(form.email)) next.email = 'Please enter a valid email';
    if (form.message.trim().length < 10) next.message = 'A few more words, please (10+ characters)';
    setErrors(next);
    if (!Object.keys(next).length) setSent(true);
  };

  return (
    <section data-slide="" className="rw-section">
      <div className="rw-container grid lg:grid-cols-[0.9fr_1.1fr] gap-12">
        <div>
          <span className="rw-eyebrow mb-5">Contact</span>
          <h1 className="rw-h1 text-[clamp(2.5rem,5.4vw,4.6rem)]!">Start the Conversation</h1>
          <p className="rw-lead mt-6 max-w-lg">Whether you want to sell, create, partner or just ask a question — we’d love to hear from you.</p>
          <ul className="mt-10 space-y-4">
            {[
              { icon: Store, t: 'Sellers', d: 'Questions about listing, AI checks or pricing.' },
              { icon: Palette, t: 'Creators', d: 'Showcase and sell your upcycled work on ReWear.' },
              { icon: Handshake, t: 'Rental partners', d: 'Turn idle or seasonal inventory into rental income.' },
              { icon: MessageCircle, t: 'Everyone else', d: 'Press, feedback and general questions.' },
            ].map((c) => (
              <li key={c.t} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blush text-wine"><c.icon size={20} /></span>
                <span><span className="block font-semibold">{c.t}</span><span className="text-ink-soft">{c.d}</span></span>
              </li>
            ))}
          </ul>
        </div>

        {sent ? (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rw-card bg-white! p-10 text-center self-start">
            <CheckCircle2 size={56} className="mx-auto text-ok" />
            <h2 className="mt-5 font-display text-4xl">Thank you, {form.name.split(' ')[0]}!</h2>
            <p className="mt-3 text-ink-soft">Your message about “{CONTACT_TOPICS.find((t) => t.value === form.topic).label.toLowerCase()}” has been received.</p>
            <div className="mt-4"><DemoTag>Demo — nothing was actually sent</DemoTag></div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/" variant="outline">Back to home</Button>
              <button type="button" className="rw-btn rw-btn-primary" onClick={() => { setSent(false); setForm({ name: '', email: '', topic: 'general', message: '' }); }}>
                Send another
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={submit} noValidate className="rw-card bg-white! p-6 sm:p-9 space-y-5 self-start">
            <div className="flex items-center justify-between">
              <h2 className="rw-h3">Send us a message</h2>
              <DemoTag />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="rw-label">Name</span>
                <input className="rw-input" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={Boolean(errors.name)} autoComplete="name" />
                {errors.name && <span className="mt-1 block text-sm text-fail">{errors.name}</span>}
              </label>
              <label className="block">
                <span className="rw-label">Email</span>
                <input className="rw-input" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} aria-invalid={Boolean(errors.email)} autoComplete="email" />
                {errors.email && <span className="mt-1 block text-sm text-fail">{errors.email}</span>}
              </label>
            </div>
            <fieldset>
              <legend className="rw-label">Topic</legend>
              <div className="flex flex-wrap gap-2">
                {CONTACT_TOPICS.map((t) => (
                  <button key={t.value} type="button" className="rw-chip" aria-pressed={form.topic === t.value} onClick={() => set('topic', t.value)}>{t.label}</button>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className="rw-label">Message</span>
              <textarea className="rw-input min-h-36" value={form.message} onChange={(e) => set('message', e.target.value)} aria-invalid={Boolean(errors.message)} />
              {errors.message && <span className="mt-1 block text-sm text-fail">{errors.message}</span>}
            </label>
            <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg w-full">Start the Conversation <ArrowRight size={18} /></button>
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactPage;
