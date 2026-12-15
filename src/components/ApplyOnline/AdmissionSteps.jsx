import { motion } from 'framer-motion';
import { User, Mail, FileText, Upload, CheckCircle2 } from 'lucide-react';
import { fadeUp, stagger, viewport } from '@/_lib/motion';
import TopRightShape from '@/components/Common/TopRightShape';

const sectionStagger = stagger(0.15);
const cardStagger = stagger(0.12);

const steps = [
    {
        id: '01',
        title: 'Register',
        desc: 'Create an account with your primary details.',
        Icon: User,
    },
    {
        id: '02',
        title: 'Verify Email',
        desc: 'Verify your email using the link sent to you.',
        Icon: Mail,
    },
    {
        id: '03',
        title: 'Fill Application Form',
        desc: 'Enter your personal and academic information.',
        Icon: FileText,
    },
    {
        id: '04',
        title: 'Upload Documents',
        desc: 'Upload your educational certificates and ID proofs.',
        Icon: Upload,
    },
    {
        id: '05',
        title: 'Submit Form',
        desc: 'Review your details and submit the form for review by the institute.',
        Icon: CheckCircle2,
    },
];

export default function AdmissionSteps() {
    return (
        <motion.section
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative overflow-hidden bg-white py-16 lg:py-[100px]"
        >

            <TopRightShape color="bg-[#9080EE]" />

            <div className="custom-container relative">
                {/* Heading */}
                <div className="flex flex-col items-center text-center">
                    <motion.span
                        variants={fadeUp}
                        className="inline-flex items-center gap-2 border border-[#43358F] px-3 py-[6px] text-[13px] font-semibold uppercase leading-none tracking-[0.15em] text-[#43358F]"
                    >
                        <span className="h-[6px] w-[6px] bg-[#E34A21]" />
                        Admission Process
                    </motion.span>

                    <motion.h2
                        variants={fadeUp}
                        className="mt-3 md:mt-5 text-[32px] leading-tight text-black sm:text-[36px] lg:text-[48px]"
                    >
                        <span className="font-light">Steps to </span>
                        <span className="font-bold italic">Follow</span>
                    </motion.h2>
                </div>

                {/* Cards */}
                <motion.div
                    variants={cardStagger}
                    className="mt-8 md:mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5 lg:gap-4"
                >
                    {steps.map(({ id, title, desc, Icon }) => (
                        <motion.div
                            key={id}
                            variants={fadeUp}
                            className="group flex flex-col gap-3 border border-[#C5D5F3] bg-[#FFF] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#9080EE] hover:shadow-[0_10px_30px_-12px_rgba(67,53,143,0.35)]"
                        >
                            <div className="flex items-center justify-between">
                                <span className="flex h-[42px] md:h-[50px] w-[42px] md:w-[50px] p-3 md:p-1 items-center justify-center bg-[#EEEAFB] text-[#43358F] transition-colors duration-300 group-hover:bg-[#43358F] group-hover:text-white">
                                    <Icon size={25} strokeWidth={1.8} />
                                </span>
                                <span className="text-[px] font-semibold leading-none text-[#D6CEF7] sm:text-[34px] md:text-[40px]">{id}</span>
                            </div>

                            <span className="my-2 block h-[3px] w-[18px] bg-[#E8573A]" />

                            <h3 className=" text-[17px] md:text-[20px] font-semibold leading-snug text-black">{title}</h3>
                            <p className="text-[12px] md:text-[15px] leading-[1.6] text-[#404040]">{desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </motion.section>
    );
}