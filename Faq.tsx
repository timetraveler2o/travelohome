import React, { useState } from 'react';
import { FAQS } from '../constants';

const FaqItem: React.FC<{
    faq: { question: string; answer: string };
    isOpen: boolean;
    onClick: () => void;
}> = ({ faq, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-200 py-6">
            <button
                onClick={onClick}
                className="flex justify-between items-center w-full text-left text-lg font-semibold text-slate-800 focus:outline-none"
            >
                <span>{faq.question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                    <i className="fas fa-plus text-blue-600"></i>
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
            >
                <p className="pt-4 text-slate-600 leading-relaxed">
                    {faq.answer}
                </p>
            </div>
        </div>
    );
};

const Faq: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-slate-50 py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Frequently Asked Questions</h2>
                        <p className="text-lg text-slate-500 mt-3">
                            Have questions? We've got answers. Find the information you need below.
                        </p>
                    </div>
                    <div>
                        {FAQS.map((faq, index) => (
                            <FaqItem
                                key={index}
                                faq={faq}
                                isOpen={openIndex === index}
                                onClick={() => handleClick(index)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq;
