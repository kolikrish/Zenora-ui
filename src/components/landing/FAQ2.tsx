import React, { useState } from 'react';

interface FAQItem {
  num: string;
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    num: '01',
    question: 'What is Zenora UI?',
    answer:
      'Zenora UI is a library of ready-to-use animated React components and interaction patterns. Add the pieces you need to your own project and customize the source to fit your design.',
  },
  {
    num: '02',
    question: 'How do I add a component to my project?',
    answer:
      'Use the Zenora CLI to add a component by name, browse and copy its source from the component page, or connect through the MCP server and ask your AI coding assistant to find one for you.',
  },
  {
    num: '03',
    question: 'What does the CLI do when I add a component?',
    answer:
      'It places the component source in your project and installs the packages that component imports. You own the resulting code and can edit it directly.',
  },
  {
    num: '04',
    question: 'Do I need a Zenora runtime package or complex setup?',
    answer:
      'No Zenora runtime wrapper is required. Components use standard React and Tailwind CSS, with only the dependencies needed by each component. Check the setup guide if your project needs the MCP server or CLI.',
  },
  {
    num: '05',
    question: 'Can I customize the components?',
    answer:
      'Yes. Components are delivered as readable source code, so you can change their layout, colors, content, props, and animation to match your project.',
  },
  {
    num: '06',
    question: 'Which frameworks and versions are supported?',
    answer:
      'Zenora components are built for React 19 and Next.js 16+ with the App Router, and use standard Tailwind CSS. Review a component’s requirements for its specific animation or UI dependencies.',
  },
  {
    num: '07',
    question: 'Can I use Zenora UI in commercial projects?',
    answer:
      'Free Core components can be used in personal and commercial projects without attribution. Pro components include a commercial license; see the licensing terms for the details that apply to your plan.',
  },
  {
    num: '08',
    question: 'What is the MCP server for?',
    answer:
      'MCP lets a compatible AI coding assistant search the Zenora catalog and retrieve component source in context. You can also use the CLI or copy source manually if you prefer.',
  },
  {
    num: '09',
    question: 'Will components work outside Next.js?',
    answer:
      'Many components are standard React and can be used in other React apps. Some may rely on Next.js features or project-specific setup, so check the component’s source and dependencies before adding it.',
  },
  {
    num: '10',
    question: 'Where can I get help or report an issue?',
    answer:
      'Reach out to the Zenora UI team by email. Include the component name, your framework version, and a short description of the issue so we can help more quickly.',
  },
];

export const FAQ2: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="relative z-10 w-full pt-16 pb-20 md:pt-28 md:pb-32 overflow-visible"
    >
      {/* 2-Column Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:px-12">
        {/* Left Column */}
        <div
          className="min-w-0 self-start md:sticky md:top-28"
        >
          {/* FAQ Badge */}
          <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-primary font-semibold shadow-sm">
            FAQ
          </span>

          {/* Heading */}
          <h2 className="mt-6 uppercase text-5xl md:text-7xl font-bold tracking-tight text-chalk leading-[0.98]">
            Good
            <br />
            questions
          </h2>

          {/* Subtitle */}
          <p className="mt-6 max-w-sm text-pearl/70 text-base md:text-lg leading-relaxed">
            Everything you need to add, customize, and use Zenora UI components. Still have a question? Get in touch.
          </p>

          {/* CTA Ask a question Button */}
          <div className="mt-8">
            <a
              href="mailto:krishkli536@gmail.com?subject=Question%20about%20Zenora%20UI"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full py-2.5 pl-6 pr-2 border border-border bg-panel text-chalk font-medium text-sm transition-all duration-300 hover:border-primary/50 cursor-pointer shadow-sm"
            >
              {/* Expanding Orange Ripple on hover */}
              <span
                aria-hidden="true"
                className="absolute aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-100 bg-primary"
                style={{ left: '50%', top: '50%' }}
              />

              {/* Rolling Text Animation */}
              <span className="relative">
                <span className="relative block overflow-hidden h-[1.3em]">
                  <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
                    Ask a question
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0"
                  >
                    Ask a question
                  </span>
                </span>
              </span>

              {/* White Circle with Arrow */}
              <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-full bg-slate text-chalk transition-colors duration-300 group-hover:bg-white group-hover:text-primary">
                <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-full">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
                    <path
                      d="M4 12h15M13 6l6 6-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex -translate-x-full items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-0"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
                    <path
                      d="M4 12h15M13 6l6 6-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Right Accordion List (Scrolls smoothly past the pinned left column) */}
        <ul className="flex w-full min-w-0 flex-col gap-3">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <li
                key={item.num}
                className={`faq-item relative overflow-hidden transition-all duration-300 ease-in-out cursor-pointer ${
                  isOpen
                    ? 'rounded-3xl bg-panel text-chalk shadow-md ring-1 ring-primary/40'
                    : 'rounded-2xl border border-transparent hover:border-border-soft text-chalk'
                }`}
                onClick={() => toggleItem(index)}
              >
                {/* Giant Faint Number Watermark in Background when Open */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-4 top-2 text-7xl md:text-8xl font-bold font-mono text-primary/10 transition-all duration-300 ease-in-out select-none ${
                    isOpen ? 'rotate-[-8deg] scale-100 opacity-100' : 'rotate-[-14deg] scale-90 opacity-0'
                  }`}
                >
                  {item.num}
                </span>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="relative grid w-full grid-cols-[2.75rem_1fr] md:grid-cols-[3rem_1fr] items-start gap-x-4 px-5 py-4 text-left cursor-pointer"
                >
                  {/* Circular Number Badge */}
                  <span
                    className={`flex size-10 md:size-11 items-center justify-center rounded-full font-mono text-sm md:text-base font-semibold transition-colors duration-300 ease-in-out shrink-0 ${
                      isOpen ? 'bg-primary text-white' : 'bg-slate text-pearl'
                    }`}
                  >
                    {item.num}
                  </span>

                  {/* Question and Collapsible Answer */}
                  <div className="min-w-0 pt-2 md:pt-2.5">
                    {/* Question Title */}
                    <span
                      className={`block pr-16 md:pr-24 font-bold transition-colors duration-300 ${
                        isOpen ? 'text-chalk text-lg md:text-xl' : 'text-pearl text-base md:text-lg font-semibold'
                      }`}
                    >
                      {item.question}
                    </span>

                    {/* Smooth Grid-Template-Rows Expand Transition */}
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        {/* Rounded Speech Bubble for Answer */}
                        <p
                          className={`mt-4 max-w-[48ch] rounded-2xl border border-border-soft bg-charcoal px-5 py-4 text-sm md:text-base text-pearl font-normal leading-relaxed transition-all duration-300 ease-in-out shadow-sm ${
                            isOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                          }`}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

    </section>
  );
};

