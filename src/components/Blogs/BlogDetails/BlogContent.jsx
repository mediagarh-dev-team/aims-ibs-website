import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeLeft, fadeUp } from '@/_lib/motion';

const BLOCKS = [
  { type: 'h2', text: 'Overview' },
  { type: 'p', text: 'A breakdown of the five tips that can help you build a successful startup marketing strategy' },
  {
    type: 'p',
    text: 'A business earns its place in someone’s routine by meeting a need well enough to become their preferred choice. Before such a scenario happens, you need to understand what they already buy, what would persuade them to switch, and how to earn their trust.',
  },
  {
    type: 'p',
    text: 'A marketing strategy for startups gives these decisions a direction. It helps you focus your message, choose where to reach potential customers, and judge whether your spending brings worthwhile results.',
  },
  {
    type: 'p',
    text: 'At Tetr College of Business, you learn through building ventures, working across markets, and drawing on practitioners’ experience. This brings marketing into everyday business decisions, from identifying potential buyers to testing what persuaded them to purchase.',
  },
  {
    type: 'p',
    text: 'The following five tips start with understanding those buyers and the business needs you can meet.',
  },
  { type: 'img', src: 'images/blogs/recent-blog-img-1.webp', alt: 'AIMS IBS students at a registration desk' },

  { type: 'h2', text: '1. Start With a Specific Customer and Buying Situation' },
  {
    type: 'p',
    text: 'A broad audience makes it difficult to decide what to say or where to reach people. Narrow your focus to a group whose needs you can investigate.',
  },
  {
    type: 'p',
    text: 'Suppose you are launching a meal service. “Busy people” tells you little. Office workers who struggle to find a reliable lunch near their workplace give you a clearer starting point.',
  },
  {
    type: 'p',
    text: 'To build a successful startup marketing strategy, speak to potential customers about their recent choices:',
  },
  {
    type: 'ul',
    items: [
      'What did they buy last time?',
      'What did your business operation cost?',
      'What made the customer experience inconvenient?',
      'What would persuade them to try another product?',
    ],
  },
  {
    type: 'p',
    text: 'Use these conversations to discover which needs are big enough to change how customers buy things. This provides a better basis for how to determine what your offer should promise and why someone would choose it.',
  },

  { type: 'h2', text: '2. Give Customers a Clear Reason to Choose You' },
  {
    type: 'p',
    text: 'Understanding what customers need helps you decide what your business should promise. Your startup marketing strategy should make this promise clear with the benefits you offer and your credibility.',
  },
  {
    type: 'p',
    text: 'Also, support your communication with verifiable customer information: product features, conditions of service, transparent prices, or verified reviews. Claims such as “premium” add little unless you explain what customers receive.',
  },
  {
    type: 'p',
    text: 'Learning to make these choices is part of developing a brand. In our Bachelor of Management & Technology, you study consumer behavior, brand positioning, and storytelling alongside venture building. This learning approach connects what you learn about customers with how you present and sell your offer.',
  },
  { type: 'p', text: 'Once you have a clear promise, you can set a goal for testing how customers respond.' },

  { type: 'h2', text: '3. Set a Sales Goal and a Budget You Can Test' },
  {
    // This intro was partly cut off in the screenshot: please verify it.
    type: 'p',
    text: 'A clear offer gives customers a reason to buy. An effective marketing strategy for startups also needs a sales target and a spending limit to judge whether a campaign is worth continuing.',
  },
  { type: 'h3', text: 'Set a sales target' },
  { type: 'p', text: 'Specify the orders or new customers you want to gain within a defined period.' },
  { type: 'h3', text: 'Calculate what each sale contributes' },
  {
    type: 'p',
    text: 'Deduct variable costs, including production, packaging, delivery, and transaction fees, from the selling price.',
  },
  { type: 'h3', text: 'Set an acquisition budget' },
  {
    type: 'p',
    text: 'Use this contribution to assess what you can afford to spend on gaining customers. Count repeat purchases only when you have evidence of them.',
  },
  { type: 'h3', text: 'Schedule a review' },
  {
    type: 'p',
    text: 'Decide when to compare spending with sales and whether to continue, adjust or stop the campaign.',
  },
  {
    type: 'p',
    text: 'Making these choices requires an understanding of both marketing and finance. Our Bachelor of Management & Technology curriculum connects these subjects through venture building, giving you opportunities to assess how marketing spending affects the business.',
  },
  { type: 'p', text: 'With a target and budget in place, you can decide where to test your offer.' },

  { type: 'h2', text: '4. Choose Channels That Match How Customers Buy' },
  {
    type: 'p',
    text: 'Knowing where customers find products and look for reviews helps you decide where to spend your marketing budget. Use these insights to guide how to market a startup:',
  },
  {
    type: 'ul',
    items: [
      'Choose one or two channels you can manage consistently',
      'Give each channel a clear role: introducing your offer, answering questions or generating orders',
      'Make pricing, delivery terms, and ordering instructions easy to find',
      'Track which channels bring purchases and what it costs to acquire each customer',
    ],
  },
  {
    type: 'p',
    text: [
      {
        text: 'Putting these decisions into practice requires knowing how advertising, marketplaces, and your website work together. These subjects form part of our ',
      },
      { text: 'Bachelor of Management & Technology', href: '/programs' },
      {
        text: ' curriculum. In the Dubai venture assignment, you apply this learning by building and selling a consumer e-commerce brand.',
      },
    ],
  },
  {
    type: 'p',
    text: 'Test one major change at a time, keeping other conditions constant. This way you know what led to the response and which results are worth looking into further.',
  },

  { type: 'h2', text: '5. Measure Purchases, Repeat Orders and Customer Feedback' },
  {
    type: 'p',
    text: 'Useful marketing strategies for startups evolve as customers respond. Track enough information to understand where the process works and where it breaks.',
  },
  {
    type: 'table',
    head: ['Metric', 'Description'],
    rows: [
      ['Purchase conversion rate', 'Whether visits turn into orders'],
      ['Customer acquisition cost', 'What you spend to gain a new customer'],
      ['Repeat purchase rate', 'Whether customers return'],
      ['Customer feedback', 'Why people buy, hesitate or leave'],
    ],
  },
  {
    type: 'p',
    text: 'Compare results over a defined period. If visits rise without orders, inspect the offer, delivery terms, and checkout before increasing spending.',
  },
  {
    type: 'p',
    text: 'Understanding these gaps helps you decide what to improve. Our curriculum covers these business metrics and conversion improvement, giving you ways to assess your venture’s performance and use the findings to refine your marketing strategy.',
  },

  { type: 'h2', text: 'Put Your Startup Marketing Strategy to Work' },
  {
    type: 'p',
    text: 'A workable strategy gives you a customer to understand, a promise to deliver, and results to learn from. Its value becomes visible when you use feedback to make the next business decision.',
  },
  {
    type: 'p',
    text: [
      {
        text: 'At Tetr College of Business, you get the required exposure through building ventures across markets. You connect marketing with pricing, delivery, and financial performance, applying what you learn at ',
      },
      { text: 'business school', href: '/' },
      { text: ' to decisions within a working business.' },
    ],
  },
  {
    type: 'p',
    text: 'Learn more about our Bachelor of Management & Technology program to build these skills through practical experience.',
  },
];

/* ---------- Table of contents (built from the h2 / h3 blocks) ---------- */
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
const ITEMS = BLOCKS.map((b, i) => (b.type === 'h2' || b.type === 'h3' ? { ...b, id: `${slug(b.text)}-${i}` } : b));
const HEADINGS = ITEMS.filter((b) => b.id);

// The heading stops this many px below the top of the screen when you click a TOC link.
// If your sticky header covers the heading, increase this (and the lg:top-[56px] class below).
const SCROLL_OFFSET = 74;

/* ---------- Small pieces ---------- */
const bodyCls = 'text-[15px] leading-[1.8] text-black lg:text-base';

function Reveal({ children, className = '' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Rich({ text }) {
  const parts = typeof text === 'string' ? [{ text }] : text;
  return parts.map((p, i) =>
    p.href ? (
      <a
        key={i}
        href={p.href}
        className="text-brand-orange underline underline-offset-2 transition-colors hover:text-[#d63f14]"
      >
        {p.text}
      </a>
    ) : (
      <span key={i}>{p.text}</span>
    ),
  );
}

function Block({ b }) {
  switch (b.type) {
    case 'h2':
      return (
        <Reveal className="mt-4 first:mt-0">
          <h2 id={b.id} className="text-xl font-bold leading-snug text-black lg:text-2xl">
            {b.text}
          </h2>
        </Reveal>
      );
    case 'h3':
      return (
        <Reveal>
          <h3 id={b.id} className="flex items-center gap-2.5 text-lg font-bold text-black lg:text-xl">
            <span className="size-1.5 shrink-0 bg-black" />
            {b.text}
          </h3>
        </Reveal>
      );
    case 'p':
      return (
        <p className={bodyCls}>
          <Rich text={b.text} />
        </p>
      );
    case 'ul':
      return (
        <Reveal>
          <ul className="space-y-3 pl-1">
            {b.items.map((t) => (
              <li key={t} className={`flex items-start gap-3 ${bodyCls}`}>
                <span className="mt-[0.75em] size-1.5 shrink-0 bg-black" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      );
    case 'img':
      return (
        <Reveal>
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              src={process.env.IMG_PATH + b.src}
              alt={b.alt}
              fill
              sizes="(min-width: 1024px) 855px, 100vw"
              quality={100}
              unoptimized
              className="object-cover"
            />
          </div>
        </Reveal>
      );
    case 'table':
      return (
        <Reveal>
          <div className="overflow-x-auto">
            <table className="w-full max-w-[648px] min-w-[420px] border-collapse border border-black text-sm lg:text-[15px]">
              <thead>
                <tr>
                  {b.head.map((h) => (
                    <th key={h} className="border border-black px-4 py-2 text-center font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => (
                  <tr key={r[0]} className="transition-colors hover:bg-[#EDEBFA]">
                    {r.map((c) => (
                      <td key={c} className="border border-black px-4 py-2 text-center">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      );
    default:
      return null;
  }
}

function SubscribeCard() {
  const [done, setDone] = useState(false);

  return (
    <div className="bg-[#43358F] p-6 text-white lg:p-[25px]">
      <h3 className="text-xl font-light lg:text-[22px]">Subscribe to stay in touch.</h3>
      <p className="mt-2 text-xs leading-relaxed text-white/80 lg:text-[13px]">
        All the latest buzz around events, excursions, free masterclasses, and case studies — delivered to your inbox,
        once every month.
      </p>

      {done ? (
        <p role="status" className="mt-8 text-sm font-medium lg:mt-[44px]">
          Thank you for subscribing!
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: send the email to your API / newsletter service here
            setDone(true);
          }}
          className="mt-8 flex items-center gap-3 border-b border-white/40 pb-2 transition-colors focus-within:border-white lg:mt-[44px]"
        >
          <label htmlFor="blog-subscribe" className="sr-only">
            Email address
          </label>
          <input
            id="blog-subscribe"
            type="email"
            required
            placeholder="Enter your email"
            className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/70"
          />
          <button
            type="submit"
            aria-label="Subscribe"
            className="text-brand-orange transition-transform duration-300 hover:translate-x-1"
          >
            <ArrowRight className="size-7" strokeWidth={1.5} />
          </button>
        </form>
      )}
    </div>
  );
}

export default function BlogContent() {
  const [activeId, setActiveId] = useState(HEADINGS[0].id);
  const [tocOpen, setTocOpen] = useState(false); // mobile only (always open on desktop)

  // Click a TOC link: scroll so the heading rests SCROLL_OFFSET px below the top
  const goTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET, behavior: 'smooth' });
    setActiveId(id);
    setTocOpen(false);
  };

  // Active TOC link follows the scroll position
  useEffect(() => {
    const onScroll = () => {
      let current = HEADINGS[0].id;
      for (const h of HEADINGS) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= SCROLL_OFFSET + 12) current = h.id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="bg-white py-10 lg:pb-[90px] lg:pt-[50px]">
      <div className="custom-container">
        <div className="grid gap-8 lg:grid-cols-[369fr_855fr] lg:gap-14">
          {/* Left: sticky logo + table of contents + subscribe */}
          <aside className="lg:sticky lg:top-[56px] lg:max-h-[calc(100svh-56px)] lg:self-start lg:overflow-y-auto [scrollbar-width:none]">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="flex items-center gap-3">
                <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-white border border-[#43358F]">
                  <Image
                    src={process.env.IMG_PATH + 'images/logo.svg'}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="36px"
                    quality={100}
                    unoptimized
                    className="object-contain"
                  />
                </span>
                <span className="text-lg text-black">AIMS IBS</span>
              </div>

              <div className="mt-6 lg:mt-[44px]">
                <button
                  type="button"
                  onClick={() => setTocOpen((v) => !v)}
                  aria-expanded={tocOpen}
                  className="flex w-full items-center justify-between text-left lg:pointer-events-none"
                >
                  <span className="text-sm font-bold text-black lg:text-[15px]">Table of Contents</span>
                  <ChevronDown
                    className={`size-4 transition-transform duration-300 lg:hidden ${tocOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out lg:grid-rows-[1fr] ${
                    tocOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="mt-3 lg:mt-5">
                      {HEADINGS.map((h, i) => {
                        const active = activeId === h.id;
                        return (
                          <li key={h.id}>
                            <a
                              href={`#${h.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                goTo(h.id);
                              }}
                              className={`relative block py-1.5 pl-3 text-[13px] leading-snug transition-all duration-300 lg:text-sm ${
                                active ? ' text-black' : 'text-black/55 hover:text-[#43358F]'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`absolute inset-y-1 left-0 w-[3px] origin-top bg-[#43358F] transition-transform duration-300 ${
                                  active ? 'scale-y-100' : 'scale-y-0'
                                }`}
                              />
                              {i + 1}. {h.text}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 hidden lg:block">
                <SubscribeCard />
              </div>
            </motion.div>
          </aside>

          {/* Right: article */}
          <div className="min-w-0">
            <article className="flex flex-col gap-4">
              {ITEMS.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </article>

            {/* Subscribe card moves below the article on mobile / tablet */}
            <div className="mt-10 lg:hidden">
              <SubscribeCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
