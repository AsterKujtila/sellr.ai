"use client"

import { useEffect, useRef, useState } from "react"

function SellrThinking() {
  return (
    <div className="sellr-thinking scale-[0.85] origin-left">
      <span>sellr</span>
      <div className="st-dots">
        <div className="st-dot" />
        <div className="st-dot" />
        <div className="st-dot" />
      </div>
    </div>
  )
}

export function RevenuePulseSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [kpis, setKpis] = useState({ revenue: 0, orders: 0, conversion: 0, score: 0 })
  const [chartHeights, setChartHeights] = useState([0, 0, 0, 0, 0, 0, 0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true)
          // Animate KPIs
          setTimeout(() => {
            const duration = 1400
            const start = performance.now()
            const animate = (now: number) => {
              const p = Math.min((now - start) / duration, 1)
              const eased = 1 - Math.pow(1 - p, 3)
              setKpis({
                revenue: Math.round(4280 * eased),
                orders: Math.round(847 * eased),
                conversion: Math.round(38 * eased) / 10,
                score: Math.round(82 * eased),
              })
              if (p < 1) requestAnimationFrame(animate)
            }
            requestAnimationFrame(animate)
          }, 300)
          // Animate chart
          const heights = [45, 33, 55, 79, 67, 90, 100]
          heights.forEach((h, i) => {
            setTimeout(() => {
              setChartHeights((prev) => {
                const next = [...prev]
                next[i] = h
                return next
              })
            }, 400 + i * 80)
          })
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [visible])

  return (
    <section ref={ref} id="revenue" className="min-h-screen bg-[#0d0d0a] py-[100px] px-5 md:px-10 relative overflow-hidden">
      {/* Orbs */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(ellipse,rgba(196,114,74,0.08),transparent_70%)] animate-mesh-drift pointer-events-none" />
      <div className="absolute bottom-[-50px] left-[-100px] w-[400px] h-[400px] rounded-full bg-[radial-gradient(ellipse,rgba(42,26,20,0.20),transparent_70%)] animate-mesh-drift pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "26s" }} />
      
      {/* Scanline */}
      <div className="absolute left-0 right-0 h-px bg-[rgba(196,114,74,0.06)] animate-scan-line pointer-events-none" />
      
      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Header */}
      <div className={`text-center mb-[60px] relative z-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="inline-flex items-center gap-1.5 font-figtree text-[11px] font-semibold tracking-[0.12em] text-[rgba(196,114,74,0.70)] uppercase mb-5">
          <span className="text-[rgba(196,114,74,0.50)] mr-1">■</span>
          Your store. Amplified.
        </div>
        <h2 className="font-fraunces font-light text-[clamp(40px,6vw,72px)] leading-[1.05] tracking-[-0.03em] text-white">
          Watch your revenue<br />
          <em className="italic text-[#c4724a]">come alive.</em>
        </h2>
      </div>

      {/* Dashboard Window */}
      <div className={`max-w-[1100px] mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.04)] relative z-10 transition-all duration-700 delay-100 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-[0.92]"}`}>
        {/* Chrome */}
        <div className="bg-[#1a1510] px-5 py-3.5 flex items-center gap-3 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto bg-white/5 rounded-full px-4 py-1 font-mono text-[11px] text-white/25">
            app.sellr.ai/dashboard
          </div>
          <div className="flex gap-2">
            <div className="w-7 h-7 rounded-lg bg-white/5" />
            <div className="w-7 h-7 rounded-lg bg-white/5" />
          </div>
        </div>

        {/* Interior */}
        <div className="bg-[#111008] grid md:grid-cols-[200px_1fr] min-h-[520px]">
          {/* Sidebar - hidden on mobile */}
          <div className="hidden md:flex flex-col border-r border-white/5 p-5">
            <div className="bg-[#2a1a14] text-white px-4 py-2 rounded-full font-figtree font-bold text-[13px] text-center mb-6">
              sellr
            </div>
            {[
              { label: "Dashboard", active: true },
              { label: "Chat", active: false },
              { label: "Offer Builder", active: false },
              { label: "Analyzer", active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] font-figtree text-[13px] mb-0.5 cursor-pointer transition-all ${
                  item.active
                    ? "text-[#c4724a] bg-[rgba(196,114,74,0.08)]"
                    : "text-white/40 hover:bg-white/[0.04] hover:text-white/70"
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-current flex-shrink-0" />
                {item.label}
              </div>
            ))}
            
            <div className="mt-auto flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] font-figtree text-[13px] text-white/40 cursor-pointer hover:bg-white/[0.04]">
              <div className="w-2 h-2 rounded-full bg-current flex-shrink-0" />
              Credits
            </div>

            {/* Credits Ring */}
            <div className="mt-4 flex flex-col items-center gap-1.5">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle cx="30" cy="30" r="22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
                <circle
                  cx="30"
                  cy="30"
                  r="22"
                  fill="none"
                  stroke="#c4724a"
                  strokeWidth="5"
                  strokeDasharray="138"
                  strokeDashoffset="35"
                  strokeLinecap="round"
                  transform="rotate(-90 30 30)"
                />
                <text x="30" y="34" textAnchor="middle" fontFamily="Figtree,sans-serif" fontWeight="700" fontSize="11" fill="#fff">
                  18
                </text>
              </svg>
              <div className="font-figtree text-[10px] text-white/25">credits</div>
            </div>
          </div>

          {/* Main */}
          <div className="p-5 md:p-7 flex flex-col gap-5">
            <div className="font-fraunces font-light text-2xl text-white">
              Hey Alex <span role="img" aria-label="wave">👋</span>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Revenue (7d)", value: `$${kpis.revenue.toLocaleString()}`, trend: "↑ 12.4%" },
                { label: "Total Orders", value: kpis.orders.toString(), trend: "↑ 8.1%" },
                { label: "Conversion", value: `${kpis.conversion.toFixed(1)}%`, trend: "↑ 0.4%" },
                { label: "Store Score", value: `${kpis.score}/100`, trend: "↑ 5pts" },
              ].map((kpi) => (
                <div key={kpi.label} className="bg-white/[0.04] rounded-[14px] p-4 border border-white/5">
                  <div className="font-figtree text-[11px] text-white/30 mb-1.5">{kpi.label}</div>
                  <div className="font-fraunces font-bold text-2xl text-white tracking-[-0.02em]">
                    {kpi.value}
                  </div>
                  <div className="inline-flex items-center gap-1 bg-[rgba(74,222,128,0.12)] text-[#4ade80] px-2 py-0.5 rounded-full font-figtree text-[11px] font-semibold mt-1.5">
                    {kpi.trend}
                  </div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-white/[0.03] rounded-[14px] px-5 py-4 border border-white/5">
              <div className="font-figtree text-xs text-white/30 mb-3">Revenue · Last 7 days</div>
              <div className="flex items-end gap-1.5 h-20">
                {chartHeights.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-b from-[#c4724a] to-[rgba(196,114,74,0.20)] relative transition-all duration-1000"
                    style={{ height: `${h}%` }}
                  >
                    <div className="absolute inset-0 rounded-t bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                  </div>
                ))}
              </div>
            </div>

            {/* Activity */}
            <div>
              <div className="font-figtree text-[11px] text-white/25 mb-2 tracking-[0.06em] uppercase">
                Recent Activity
              </div>
              {[
                { dot: "#c4724a", text: <>New order: &ldquo;Elite Marketing Bundle&rdquo; · <strong className="text-white/70">$47</strong></>, time: "2m ago" },
                { dot: "#4ade80", text: "SELLR optimized your checkout headline → CTR +8%", time: "14m ago" },
                { dot: "#60a5fa", text: <>Store analysis complete · Score: <strong className="text-white/70">82/100</strong></>, time: "1h ago" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-white/[0.04]">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.dot }} />
                  <div className="font-figtree text-xs text-white/50 leading-relaxed">
                    {item.text}
                  </div>
                  <div className="ml-auto font-mono text-[10px] text-white/20">
                    {item.time}
                  </div>
                </div>
              ))}
              
              <div className="mt-3 flex items-center gap-2.5">
                <SellrThinking />
                <div className="font-figtree text-xs text-white/30 italic">
                  Analyzing new opportunities...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Badges */}
      <div className="hidden md:block relative max-w-[1100px] mx-auto h-[60px] mt-5 pointer-events-none">
        {[
          { text: "📈 Revenue up 34% this month", left: "5%", delay: "0s" },
          { text: "🏆 #1 Tool for Whop Sellers", left: "40%", delay: "-1s" },
          { text: "⚡ 2.4k active sellers", left: "auto", right: "5%", delay: "-2s" },
        ].map((badge, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full px-5 py-2.5 font-figtree text-[13px] font-medium text-[#2a1a14] shadow-md animate-float-badge"
            style={{
              top: `${-40 + i * 10}px`,
              left: badge.left,
              right: badge.right,
              animationDelay: badge.delay,
              animationDuration: `${3 + i * 0.3}s`,
            }}
          >
            {badge.text}
          </div>
        ))}
      </div>
    </section>
  )
}
