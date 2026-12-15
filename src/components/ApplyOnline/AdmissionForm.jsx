'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Eye, EyeOff } from 'lucide-react';
import { fadeLeft, fadeUp, stagger, viewport } from '@/_lib/motion';

/* ----------------------------- shared classes ----------------------------- */

const inputCls =
    'h-[40px] w-full border border-[#E3E6EE] bg-white px-3 text-[12px] text-[#222] outline-none transition-colors placeholder:text-[#A3A7B3] focus:border-[#43358F] md:text-[13px]';

const orangeBtn =
    'flex h-[42px] w-full items-center justify-center bg-[#E34A21] text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#c93d17] active:scale-[0.99] md:h-[46px] md:text-[14px]';

const purpleBtn =
    'h-[40px] shrink-0 bg-[#43358F] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#33286f] md:px-5 md:text-[13px]';

const linkBtn = 'text-[12px] font-semibold text-[#43358F] underline-offset-2 hover:underline md:text-[13px]';

/* ------------------------------ small pieces ------------------------------ */

function Field({ label, children, className = '' }) {
    return (
        <div className={className}>
            <label className="mb-1.5 block text-[11px] font-semibold text-[#222] md:text-[12px]">
                {label} <span className="text-[#E34A21]">*</span>
            </label>
            {children}
        </div>
    );
}

function Select({ placeholder }) {
    return (
        <div className="relative">
            <select defaultValue="" className={`${inputCls} appearance-none pr-8 text-[#A3A7B3]`}>
                <option value="">{placeholder}</option>
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#555]" />
        </div>
    );
}

function Checkbox({ children }) {
    return (
        <label className="flex cursor-pointer items-start gap-2 text-[11px] leading-[1.5] text-[#333] md:text-[12px]">
            <input type="checkbox" className="mt-[3px] h-[14px] w-[14px] shrink-0 accent-[#43358F]" />
            <span>{children}</span>
        </label>
    );
}

/* ------------------------------ register form ------------------------------ */

function RegisterForm() {
    return (
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 md:gap-4">
            <Field label="Name">
                <input className={inputCls} placeholder="Enter your name" />
            </Field>

            <Field label="Email Address">
                <div className="flex">
                    <input type="email" className={`${inputCls} min-w-0 flex-1`} placeholder="Enter your email" />
                    <button type="button" className={purpleBtn}>
                        Validate
                    </button>
                </div>
            </Field>

            <Field label="Mobile Number">
                <div className="flex">
                    <div className="relative w-[78px] shrink-0 md:w-[86px]">
                        <select defaultValue="+91" className={`${inputCls} appearance-none pr-7`}>
                            <option value="+91">+91</option>
                        </select>
                        <ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#555]" />
                    </div>
                    <input type="tel" className={`${inputCls} min-w-0 flex-1 border-l-0`} placeholder="Enter mobile number" />
                </div>
            </Field>

            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:gap-4">
                <Field label="Select State">
                    <Select placeholder="Select state" />
                </Field>
                <Field label="Select City">
                    <Select placeholder="Select city" />
                </Field>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:gap-4">
                <Field label="Select Course">
                    <Select placeholder="Select course" />
                </Field>
                <Field label="Select Specialization">
                    <Select placeholder="Select specialization" />
                </Field>
            </div>

            <Field label="Captcha">
                <div className="flex flex-wrap items-stretch gap-2 min-[420px]:flex-nowrap">
                    <span className="flex h-[40px] min-w-[96px] select-none items-center justify-center bg-[#EEEAFB] px-3 text-[15px] font-bold italic tracking-[0.25em] text-[#43358F]">
                        X7K2P
                    </span>
                    <button
                        type="button"
                        className="h-[40px] border border-[#43358F] px-3 text-[11px] font-semibold text-[#43358F] transition-colors hover:bg-[#43358F] hover:text-white md:text-[12px]"
                    >
                        Refresh
                    </button>
                    <input className={`${inputCls} min-w-[120px] flex-1`} placeholder="Enter captcha" />
                </div>
            </Field>

            <Checkbox>
                I agree to receive information by signing up with AIMS IBS Institute. <span className="text-[#E34A21]">*</span>
            </Checkbox>

            <button type="submit" className={orangeBtn}>
                Register
            </button>
        </form>
    );
}

/* ------------------------------- login forms ------------------------------- */

function LoginForm() {
    const [mode, setMode] = useState('password'); // password | otp | forgot
    const [show, setShow] = useState(false);

    const anim = {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.2 },
    };

    return (
        <AnimatePresence mode="wait" initial={false}>
            {mode === 'password' && (
                <motion.form key="pw" {...anim} onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 md:gap-4">
                    <Field label="Email">
                        <input className={inputCls} placeholder="Enter your email" />
                    </Field>

                    <Field label="Password">
                        <div className="relative">
                            <input type={show ? 'text' : 'password'} className={`${inputCls} pr-10`} placeholder="Enter your password" />
                            <button
                                type="button"
                                onClick={() => setShow((s) => !s)}
                                aria-label={show ? 'Hide password' : 'Show password'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666]"
                            >
                                {show ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                        </div>
                    </Field>

                    <div className="flex items-center justify-between gap-3">
                        <Checkbox>Remember me</Checkbox>
                        <button type="button" onClick={() => setMode('otp')} className={linkBtn}>
                            Login via OTP
                        </button>
                    </div>

                    <button type="submit" className={orangeBtn}>
                        Login
                    </button>

                    <div className="text-center">
                        <button type="button" onClick={() => setMode('forgot')} className={linkBtn}>
                            Forgot Password?
                        </button>
                    </div>
                </motion.form>
            )}

            {mode === 'otp' && (
                <motion.form key="otp" {...anim} onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 md:gap-4">
                    <Field label="Email ID">
                        <div className="flex">
                            <input className={`${inputCls} min-w-0 flex-1`} placeholder="Enter registered email" />
                            <button type="button" className={purpleBtn}>
                                Get OTP
                            </button>
                        </div>
                    </Field>

                    <Field label="Enter OTP">
                        <div className="flex justify-between gap-2">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <input
                                    key={i}
                                    maxLength={1}
                                    inputMode="numeric"
                                    aria-label={`OTP digit ${i + 1}`}
                                    className="h-[44px] w-full min-w-0 border border-[#E3E6EE] bg-white text-center text-[16px] font-semibold text-[#43358F] outline-none transition-colors focus:border-[#43358F]"
                                />
                            ))}
                        </div>
                    </Field>

                    <button type="submit" className={orangeBtn}>
                        Submit
                    </button>

                    <div className="text-center">
                        <button type="button" onClick={() => setMode('password')} className={linkBtn}>
                            Login via Password
                        </button>
                    </div>
                </motion.form>
            )}

            {mode === 'forgot' && (
                <motion.form key="fp" {...anim} onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 md:gap-4">
                    <Field label="Registered Email ID">
                        <input type="email" className={inputCls} placeholder="Enter your registered email" />
                    </Field>

                    <button type="submit" className={orangeBtn}>
                        Submit
                    </button>

                    <div className="text-center">
                        <button type="button" onClick={() => setMode('password')} className={linkBtn}>
                            Login Now
                        </button>
                    </div>
                </motion.form>
            )}
        </AnimatePresence>
    );
}

/* --------------------------------- section --------------------------------- */

const sectionStagger = stagger(0.2);
const textStagger = stagger(0.15);

export default function AdmissionForm() {
    const [tab, setTab] = useState('register');
    const ease = 'easeOut';
    return (
        <motion.section
            id="admission-form"
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative overflow-hidden bg-[#43358F] py-20 lg:py-[90px]"
        >
            {/* decorative corner blocks */}
            <span className="absolute bottom-0 left-0 h-[22px] w-[22px] bg-[#F0C300] sm:h-[34px] sm:w-[34px]" />
            <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, y: -60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
                className="pointer-events-none absolute right-0 top-0 h-[70px] w-12 bg-[url('/images/pay-online/Group_173.webp')] bg-contain bg-right-top bg-no-repeat md:h-[90px] md:w-[67px] lg:h-[150] lg:w-[108px]"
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
                    {/* Left content */}
                    <motion.div variants={textStagger} className="max-w-[480px] flex flex-col gap-3 md:gap-4">
                        <motion.span
                            variants={fadeLeft}
                            className="w-fit inline-flex items-center gap-2 border border-white/60 px-3 py-[6px] text-[10px] font-medium uppercase leading-none tracking-[0.15em] text-white md:text-[12px]"
                        >
                            <span className="h-[6px] w-[6px] bg-[#E34A21]" />
                            Admission Open
                        </motion.span>

                        <motion.h2
                            variants={fadeUp}
                            className="text-[32px] leading-[1.15] text-white sm:text-[36px] lg:text-[44px] xl:text-[48px]"
                        >
                            <span className="block font-light">Register to Begin Your</span>
                            <span className="block font-bold italic">Application</span>
                        </motion.h2>

                        <motion.p variants={fadeUp} className="mt-2 text-[16px] font-medium leading-[1.6] text-white md:text-[20px]">
                            Create your account with your primary details and start your AIMS IBS application.
                        </motion.p>

                        <motion.p variants={fadeUp} className="text-[14px] leading-[1.7] text-[#D9D9D9] md:text-[16px]">
                            Already registered? Switch to the{' '}
                            <button
                                type="button"
                                onClick={() => setTab('login')}
                                className="text-[#D9D9D9]"
                            >
                                Login tab
                            </button>{' '}
                            to continue your application.
                        </motion.p>
                    </motion.div>

                    {/* Right: form card */}
                    <motion.div variants={fadeUp} className="mr-2 w-full lg:mr-0">
                        <div className="bg-white p-5 shadow-[8px_8px_0_0_#9080EE] sm:p-6 md:shadow-[12px_12px_0_0_#9080EE]">
                            <h3 className="text-[18px] font-semibold text-black md:text-[20px]">Admission Open</h3>
                            <span className="mb-4 mt-2 block h-[3px] w-[60px] bg-[#E34A21] md:mb-5 md:w-[80px]" />

                            {/* tabs */}
                            <div role="tablist" className="mb-5 grid grid-cols-2 border border-[#E3E6EE]">
                                {[
                                    ['register', 'Register'],
                                    ['login', 'Login'],
                                ].map(([key, label]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        role="tab"
                                        aria-selected={tab === key}
                                        onClick={() => setTab(key)}
                                        className={`h-[38px] text-[12px] font-semibold transition-colors duration-300 md:h-[42px] md:text-[13px] ${tab === key ? 'bg-[#43358F] text-white' : 'bg-white text-black hover:bg-[#EEEAFB]'
                                            }`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>

                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={tab}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    {tab === 'register' ? <RegisterForm /> : <LoginForm />}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}