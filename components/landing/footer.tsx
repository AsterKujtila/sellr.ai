import Link from "next/link"

const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Contact"],
  Legal: ["Privacy", "Terms", "Cookies", "Security"],
}

export function Footer() {
  return (
    <footer className="bg-[#1a0a08] px-6 md:px-[60px] pt-20 pb-10">
      <div className="flex flex-col md:flex-row items-start justify-between gap-9 md:gap-[60px] mb-[60px] flex-wrap">
        {/* Brand */}
        <div>
          <div className="inline-flex items-center bg-white/10 text-white px-5 py-2.5 rounded-full font-figtree font-bold text-base mb-5">
            sellr
          </div>
          <div className="font-fraunces font-light text-[28px] text-white/70 leading-[1.3] max-w-[280px]">
            SELLR makes<br />
            <em className="italic text-white/45">selling better.</em>
          </div>
        </div>

        {/* Links */}
        <div className="flex gap-9 md:gap-[60px] flex-wrap">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-figtree font-semibold text-xs text-white/25 tracking-[0.1em] uppercase mb-4">
                {title}
              </h4>
              {links.map((link) => (
                <Link
                  key={link}
                  href="#"
                  className="block font-figtree font-light text-sm text-white/40 mb-2.5 transition-colors hover:text-white/80"
                >
                  {link}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/5 pt-7 flex flex-col md:flex-row items-center justify-between gap-3 flex-wrap">
        <div className="font-figtree text-xs text-white/20">
          © 2026 SELLR. All rights reserved. Built for Whop sellers.
        </div>
        <div className="font-figtree text-xs text-white/20">
          Made with ♥ for the creator economy.
        </div>
      </div>
    </footer>
  )
}
