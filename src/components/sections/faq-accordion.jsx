import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import { MotionItem } from '../ui/motion-primitives';
import { PROJECT_FAQS, PROJECT_INFO } from '../../data/artefino.data';

const FaqAccordion = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 relative bg-transparent border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-[90px] items-start">
        {/* Left Sticky Intro */}
        <div className="lg:sticky lg:top-28 space-y-5">
          <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f]">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <TypewriterTitle
            as="h2"
            className="text-4xl sm:text-5xl font-serif font-semibold text-[#f4efe6] tracking-tight block leading-[1.06]"
          >
            Good to know <em className="italic text-[#b08d4f] font-medium">before you visit</em>
          </TypewriterTitle>
          <p className="text-[#a8a194] text-sm sm:text-base leading-relaxed max-w-md">
            Clear answers regarding ARTEFINO | THALTEJ — our 165 exclusive 4 BHK residences, 43,200 sq. ft. podium, 350 ft. tower spacing, and sample house tours.
          </p>
          <div className="pt-1">
            <a
              href={PROJECT_INFO.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-[26px] py-[15px] rounded-full bg-[#121110] hover:bg-black text-white text-[13px] font-semibold tracking-[0.06em] transition-all hover:-translate-y-0.5"
            >
              <span>Ask on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Editorial Hairline Accordion */}
        <div className="border-t border-white/10">
          {PROJECT_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <MotionItem
                key={index}
                delay={index * 0.04}
                className="border-b border-white/10 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between py-6 text-left group focus:outline-none cursor-pointer gap-5"
                  aria-expanded={isOpen}
                >
                  <span className="text-[22px] sm:text-2xl font-serif font-semibold text-[#f4efe6] group-hover:text-[#d9bf86] transition-colors leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={`w-[38px] h-[38px] rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#b08d4f] border-[#b08d4f] text-[#0c0b09]'
                        : 'bg-transparent border-white/10 text-[#f4efe6] group-hover:border-[#b08d4f]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-8 text-sm text-[#a8a194] leading-relaxed max-w-[620px]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </MotionItem>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqAccordion;
