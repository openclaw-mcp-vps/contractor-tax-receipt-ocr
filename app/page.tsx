export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#';

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-block bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For 1099 Contractors &amp; Freelancers
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          OCR Receipts into{' '}
          <span className="text-[#58a6ff]">Tax-Ready</span>{' '}
          Expense Reports
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Snap a photo of any receipt. Our AI extracts the data, categorizes your expenses, and generates IRS-compliant reports — all from your phone.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Free Trial — $12/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { stat: '< 5s', label: 'OCR scan time' },
            { stat: '20+', label: 'Expense categories' },
            { stat: '100%', label: 'IRS-compliant' },
          ].map(({ stat, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { icon: '📷', title: 'Camera Scanning', desc: 'Point your phone at any receipt — paper, digital, or crumpled.' },
            { icon: '🤖', title: 'Auto-Categorize', desc: 'AI maps expenses to Schedule C categories automatically.' },
            { icon: '📄', title: 'Export Reports', desc: 'Download PDF or CSV reports ready for your accountant or TurboTax.' },
          ].map(({ icon, title, desc }) => (
            <div key={title}>
              <div className="text-3xl mb-3">{icon}</div>
              <h3 className="font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited receipt scans',
              'Client-side OCR (private by default)',
              'Schedule C auto-categorization',
              'PDF &amp; CSV export',
              'Mileage log integration',
              'Priority email support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] mt-4">7-day free trial. No credit card required to start.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Is my receipt data private?',
              a: 'Yes. OCR processing happens entirely on your device using Tesseract.js — your receipt images never leave your phone unless you choose to back them up.',
            },
            {
              q: 'Which expense categories are supported?',
              a: 'We support all 20 IRS Schedule C categories including advertising, car &amp; truck, home office, meals (50%), travel, and more. Custom categories are also available.',
            },
            {
              q: 'Can I use this at tax time with my accountant?',
              a: 'Absolutely. Export a single PDF or CSV covering any date range. The report includes vendor, date, amount, category, and notes — everything your accountant or tax software needs.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed" dangerouslySetInnerHTML={{ __html: a }} />
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#8b949e]">
        <p>© {new Date().getFullYear()} ReceiptScan. Built for independent contractors.</p>
        <p className="mt-1">Questions? <a href="mailto:hello@receiptscan.app" className="text-[#58a6ff] hover:underline">hello@receiptscan.app</a></p>
      </footer>
    </main>
  );
}
