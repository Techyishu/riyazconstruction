'use client';

import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { FaChevronDown } from 'react-icons/fa';

const faqs = [
    {
        question: "What types of construction projects do you handle?",
        answer: "We specialize in a wide range of projects including residential custom homes, commercial office buildings, industrial facilities, and large-scale renovations.",
    },
    {
        question: "Do you provide design services?",
        answer: "Yes, we offer design-build services where our in-house architects and engineers work with you from the initial concept to the final construction drawings.",
    },
    {
        question: "How do you ensure project safety?",
        answer: "Safety is our top priority. We adhere to strict OSHA guidelines, conduct regular safety training for our team, and implement comprehensive safety protocols on every job site.",
    },
    {
        question: "Can you work within my budget?",
        answer: "Absolutely. We work closely with clients to understand their financial constraints and provide value-engineering solutions to deliver the best possible results within the agreed budget.",
    },
    {
        question: "How long does a typical project take?",
        answer: "Project timelines vary depending on the scope and complexity. During the consultation phase, we provide a detailed schedule and keep you updated on progress throughout the project.",
    },
];

export default function FAQ() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-stone-gray sm:text-4xl font-heading uppercase" data-aos="fade-up">Frequently Asked Questions</h2>
                    <p className="mt-6 text-lg leading-8 text-gray-600" data-aos="fade-up" data-aos-delay="100">
                        Have questions? We have answers.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl divide-y divide-gray-900/10">
                    <dl className="mt-10 space-y-6 divide-y divide-gray-900/10">
                        {faqs.map((faq, index) => (
                            <Disclosure as="div" key={faq.question} className="pt-6" data-aos="fade-up" data-aos-delay={index * 50 + 200}>
                                {({ open }) => (
                                    <>
                                        <dt>
                                            <DisclosureButton className="flex w-full items-start justify-between text-left text-gray-900">
                                                <span className="text-base font-semibold leading-7 text-stone-gray font-heading uppercase">{faq.question}</span>
                                                <span className="ml-6 flex h-7 items-center">
                                                    <FaChevronDown
                                                        className={`h-6 w-6 transform ${open ? '-rotate-180' : 'rotate-0'} text-safety-amber transition-transform duration-200`}
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </DisclosureButton>
                                        </dt>
                                        <DisclosurePanel as="dd" className="mt-2 pr-12">
                                            <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
                                        </DisclosurePanel>
                                    </>
                                )}
                            </Disclosure>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
