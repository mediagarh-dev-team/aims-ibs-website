'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { fadeLeft, fadeUp, stagger, viewport } from '@/_lib/motion';

/* ----------------------------- shared classes ----------------------------- */

const inputCls =
    'h-[40px] w-full border border-[#E3E6EE] bg-white px-3 text-[12px] text-[#222] outline-none transition-colors placeholder:text-[#A3A7B3] focus:border-[#43358F] md:text-[13px]';

/* ---------------------------------- data ---------------------------------- */

const feeTypes = ['Admission Fee', 'Tuition Fee', 'Library Fee', 'Late Payment Fee'];

/* ------------------------------ small pieces ------------------------------ */

function Field({ label, required = false, className = '', children }) {
    return (
        <div className={className}>
            <label className="mb-1.5 block text-[11px] font-semibold text-[#222] md:text-[12px]">
                {label} {required && <span className="text-[#E34A21]">*</span>}
            </label>
            {children}
        </div>
    );
}

/* --------------------------------- section --------------------------------- */

const sectionStagger = stagger(0.2);
const textStagger = stagger(0.15);
const chipStagger = stagger(0.08);

export default function PayOnline() {
    const [feeType, setFeeType] = useState('');
    const ease = 'easeOut';

    return (
        <motion.section
            id="pay-online"
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative overflow-hidden bg-[#43358F] py-20 lg:py-[90px]"
        >
            {/* decorative corner blocks */}
            <span className="absolute bottom-0 left-0 h-[22px] w-[22px] bg-[#F472B6] sm:h-[34px] sm:w-[34px]" />
            <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, y: -60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
                className="pointer-events-none absolute right-0 top-0 h-[70px] w-12 bg-[url('/images/pay-online/Group_173.webp')] bg-contain bg-right-top bg-no-repeat md:h-[90px] md:w-[67px] lg:h-[150px] lg:w-[108px]"
            />
            <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, y: -60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
                className="pointer-events-none absolute left-0 top-0 h-[70px] w-12 bg-[url('/images/pay-online/Group-172.webp')] bg-contain bg-left-top bg-no-repeat md:h-[90px] md:w-[67px] lg:h-[150px] lg:w-[108px]"
            />

            <div className="custom-container relative">
                <div className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-12 xl:grid-cols-[1fr_540px]">
                    {/* ------------------------------ Left content ------------------------------ */}
                    <motion.div variants={textStagger} className="flex max-w-[480px] flex-col gap-3 md:gap-4">
                        <motion.span
                            variants={fadeLeft}
                            className="inline-flex w-fit items-center gap-2 border border-white/60 px-3 py-[6px] text-[10px] font-medium uppercase leading-none tracking-[0.15em] text-white md:text-[12px]"
                        >
                            <span className="h-[6px] w-[6px] bg-[#E34A21]" />
                            Pay Online
                        </motion.span>

                        <motion.h2
                            variants={fadeUp}
                            className="text-[32px] leading-[1.15] text-white sm:text-[36px] lg:text-[44px] xl:text-[48px]"
                        >
                            <span className="font-light">Fast, Secure, and Hassle-Free </span>
                            <span className="font-bold italic">Fee Payments</span>
                        </motion.h2>

                        <motion.p variants={fadeUp} className="mt-1 text-[16px] font-medium leading-[1.6] text-white md:text-[20px]">
                            Choose your fee type below and complete payment online in just a few clicks
                        </motion.p>

                        <motion.p variants={fadeUp} className="text-[13px] leading-[1.7] text-[#D9D9D9] md:text-[15px]">
                            Simplify your payment process. Select the fee type that applies to you, review the details, and pay securely
                            through our online gateway.
                        </motion.p>

                        {/* Fee types */}
                        <motion.div variants={fadeUp} className="mt-2 border-t border-white/20 pt-4 md:pt-5">
                            <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#9080EE] md:text-[11px]">Fee Types</p>

                            <motion.ul variants={chipStagger} className="mt-3 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                                {feeTypes.map((type) => {
                                    return (
                                        <motion.li key={type} variants={fadeUp}>
                                            <button
                                                type="button"
                                                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-[12px] text-white transition-all duration-300 md:py-[14px] md:text-[13px] border-white/30 bg-white/[0.06] hover:border-white/70 hover:bg-white/10
                                                    `}
                                            >
                                                <span className="h-[6px] w-[6px] shrink-0 bg-[#E34A21]" />
                                                {type}
                                            </button>
                                        </motion.li>
                                    );
                                })}
                            </motion.ul>
                        </motion.div>
                    </motion.div>

                    {/* ------------------------------ Right: form card ------------------------------ */}
                    <motion.div variants={fadeUp} className="mr-2 w-full lg:mr-0">
                        <div className="bg-white p-5 shadow-[8px_8px_0_0_#9080EE] sm:p-6 md:shadow-[12px_12px_0_0_#9080EE]">
                            <h3 className="text-[18px] font-semibold text-black md:text-[20px]">Payment Form</h3>
                            <span className="mb-4 mt-2 block h-[3px] w-[60px] bg-[#E34A21] md:mb-5 md:w-[80px]" />

                            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 md:gap-4">
                                <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:gap-4">
                                    <Field label="Student Name" required>
                                        <input className={inputCls} placeholder="Enter student name" />
                                    </Field>
                                    <Field label="Roll Number">
                                        <input className={inputCls} placeholder="Enter roll number" />
                                    </Field>
                                </div>

                                <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:gap-4">
                                    <Field label="Course" required>
                                        <input className={inputCls} placeholder="Enter course" />
                                    </Field>
                                    <Field label="Batch Year" required>
                                        <input className={inputCls} placeholder="e.g. 2026" />
                                    </Field>
                                </div>

                                <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:gap-4">
                                    <Field label="Fee Type" required>
                                        <div className="relative">
                                            <select
                                                value={feeType}
                                                onChange={(e) => setFeeType(e.target.value)}
                                                className={`${inputCls} appearance-none pr-8 ${feeType ? 'text-[#222]' : 'text-[#A3A7B3]'}`}
                                            >
                                                <option value="">--Select Fee Type--</option>
                                                {feeTypes.map((type) => (
                                                    <option key={type} value={type} className="text-[#222]">
                                                        {type}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown
                                                size={14}
                                                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#555]"
                                            />
                                        </div>
                                    </Field>
                                    <Field label="Amount" required>
                                        <input type="number" inputMode="decimal" className={inputCls} placeholder="Enter amount" />
                                    </Field>
                                </div>

                                <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:gap-4">
                                    <Field label="Contact No." required>
                                        <input type="tel" inputMode="numeric" className={inputCls} placeholder="Enter contact number" />
                                    </Field>
                                    <Field label="UPI Address">
                                        <input className={inputCls} placeholder="name@upi" />
                                    </Field>
                                </div>

                                <Field label="Remarks">
                                    <textarea
                                        rows={4}
                                        className={`${inputCls} h-[90px] resize-none py-2.5 md:h-[100px]`}
                                        placeholder="Add a note (optional)"
                                    />
                                </Field>

                                <button
                                    type="submit"
                                    className="group mt-1 flex h-[42px] w-full items-center justify-center gap-2 bg-[#E34A21] text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#c93d17] active:scale-[0.99] md:h-[46px] md:text-[14px]"
                                >
                                    Proceed to Pay
                                    <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                                </button>

                                <p className="text-center text-[10px] leading-[1.5] text-[#666] md:text-[11px]">
                                    Payments are processed securely through our online gateway.
                                </p>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}