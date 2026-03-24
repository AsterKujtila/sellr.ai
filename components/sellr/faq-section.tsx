"use client"

import { useState } from "react"
import { AnimatedSection } from "./animated-section"

const faqs = [
  {
    question: "What can SELLR help me with?",
    answer: "SELLR is your AI-powered sales assistant designed specifically for Whop sellers. It helps you with offer ideas, sales copy, pricing strategies, growth plans, and personalized suggestions to grow your business. Think of it as having a sales expert available 24/7.",
  },
  {
    question: "Is SELLR free on Whop?",
    answer: "Yes! SELLR offers a free tier that gives you access to core features like store analysis, basic insights, and AI chat. Premium features like Autopilot, advanced analytics, and priority support are available through our paid plans on Whop.",
  },
  {
    question: "How does SELLR learn about my store?",
    answer: "SELLR connects securely to your Whop store and analyzes your products, pricing, sales history, and customer behavior using AI. The more you interact with SELLR and the longer it monitors your store, the more personalized and accurate its suggestions become. Your data is always private and secure.",
  },
  {
    question: "Can I talk to support?",
    answer: "Absolutely! You can reach our support team directly through the SELLR app, via email at support@sellr.ai, or through our Discord community. We typically respond within 24 hours, and premium users get priority support with faster response times.",
  },
  {
    question: "What Whop products does SELLR support?",
    answer: "SELLR supports all Whop product types including communities, digital products, courses, memberships, software licenses, and services. Our AI is trained to understand the unique dynamics of each product type and provides tailored recommendations accordingly.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-background">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <AnimatedSection animation="fadeInUp">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-foreground text-center mb-12">
            FAQs
          </h2>
        </AnimatedSection>

        {/* FAQ Items */}
        <div className="bg-card rounded-[24px] p-4 md:p-6">
          {faqs.map((faq, index) => (
            <AnimatedSection key={index} animation="fadeInUp" delay={index * 100}>
              <div
                className={`${
                  index !== faqs.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-5 flex items-center justify-between text-left group"
                >
                  <div className="flex items-center gap-3">
                    {/* Dotted icon */}
                    <div className="w-6 h-6 grid grid-cols-2 gap-0.5 flex-shrink-0">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="w-2 h-2 bg-primary/60 rounded-full" />
                      ))}
                    </div>
                    <span className="text-base md:text-lg font-medium text-foreground pr-4 transition-colors duration-300 group-hover:text-primary">
                      {faq.question}
                    </span>
                  </div>
                  <span 
                    className={`text-2xl text-muted-foreground transition-all duration-500 flex-shrink-0 group-hover:text-foreground ${
                      openIndex === index ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-out ${
                    openIndex === index ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="bg-muted rounded-2xl p-5 ml-9 transition-all duration-300 hover:shadow-md">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
