export default function Home() {
  const faqs = [
    {
      q: "How does auto-switching work?",
      a: "Our firmware monitors connection quality and block signatures in real time. When a block is detected, it instantly rotates to a working protocol and server — no manual action needed."
    },
    {
      q: "Which protocols are supported?",
      a: "WireGuard, OpenVPN, Shadowsocks, V2Ray, and VLESS. The router cycles through all available options until a stable connection is established."
    },
    {
      q: "Do I need technical knowledge to set it up?",
      a: "No. Plug in the router, connect to your dashboard, and it handles everything automatically. Firmware updates are pushed over-the-air."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Auto-Switching VPN Router
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stay Connected Even When{" "}
          <span className="text-[#58a6ff]">Governments Block VPNs</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          A smart router that detects blocks in real time and automatically switches protocols and servers — zero downtime, zero manual effort.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Works in China, Iran, Russia, and more.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay unblocked</p>
          <div className="text-5xl font-bold text-white mb-1">
            $29<span className="text-xl font-normal text-[#8b949e]">/mo</span>
          </div>
          <p className="text-sm text-[#6e7681] mb-8">per router device</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Automatic protocol switching",
              "WireGuard, Shadowsocks, V2Ray & more",
              "Unlimited bandwidth",
              "Over-the-air firmware updates",
              "Web dashboard & mobile alerts",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-8">
        © {new Date().getFullYear()} VPN Block Bypass Router. All rights reserved.
      </footer>
    </main>
  );
}
