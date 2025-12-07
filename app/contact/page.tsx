import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
    return (
        <div className="bg-white">
            <div className="bg-stone-gray py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-heading uppercase" data-aos="fade-up">Contact Us</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-300" data-aos="fade-up" data-aos-delay="100">
                            Ready to start your project? Get in touch with us today.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
                <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
                    <div className="lg:pr-8">
                        <h3 className="text-2xl font-bold tracking-tight text-stone-gray font-heading uppercase" data-aos="fade-right">Get in Touch</h3>
                        <p className="mt-6 text-lg leading-8 text-gray-600" data-aos="fade-right" data-aos-delay="100">
                            We'd love to hear from you. Whether you have a question about our services, pricing, or need a consultation, our team is ready to answer all your questions.
                        </p>
                        <dl className="mt-10 space-y-4 text-base leading-7 text-gray-600" data-aos="fade-right" data-aos-delay="200">
                            <div className="flex gap-x-4">
                                <dt className="flex-none">
                                    <span className="sr-only">Address</span>
                                    <FaMapMarkerAlt className="h-7 w-6 text-safety-amber" aria-hidden="true" />
                                </dt>
                                <dd>
                                    123 Construction Ave<br />
                                    Building City, BC 12345
                                </dd>
                            </div>
                            <div className="flex gap-x-4">
                                <dt className="flex-none">
                                    <span className="sr-only">Telephone</span>
                                    <FaPhone className="h-7 w-6 text-safety-amber" aria-hidden="true" />
                                </dt>
                                <dd>
                                    <a className="hover:text-stone-gray" href="tel:+1 (555) 123-4567">
                                        +1 (555) 123-4567
                                    </a>
                                </dd>
                            </div>
                            <div className="flex gap-x-4">
                                <dt className="flex-none">
                                    <span className="sr-only">Email</span>
                                    <FaEnvelope className="h-7 w-6 text-safety-amber" aria-hidden="true" />
                                </dt>
                                <dd>
                                    <a className="hover:text-stone-gray" href="mailto:info@riyazconstruction.com">
                                        info@riyazconstruction.com
                                    </a>
                                </dd>
                            </div>
                        </dl>
                        <div className="mt-10 h-96 w-full rounded-2xl overflow-hidden shadow-lg" data-aos="fade-up" data-aos-delay="300">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes+Square!5e0!3m2!1sen!2sus!4v1510579767645"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                    <div data-aos="fade-left">
                        <ContactForm />
                    </div>
                </div>
            </div>
            <FAQ />
        </div>
    );
}
