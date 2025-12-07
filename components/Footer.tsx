import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-stone-gray text-white" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        <span className="text-2xl font-bold font-heading text-safety-amber uppercase tracking-wider">
                            Riyaz Construction
                        </span>
                        <p className="text-sm leading-6 text-gray-300">
                            Building dreams and constructing reality with integrity, safety, and industrial elegance since 2010.
                        </p>
                        <div className="flex space-x-6">
                            <a href="#" className="text-gray-400 hover:text-safety-amber">
                                <span className="sr-only">Facebook</span>
                                <FaFacebookF className="h-6 w-6" aria-hidden="true" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-safety-amber">
                                <span className="sr-only">Instagram</span>
                                <FaInstagram className="h-6 w-6" aria-hidden="true" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-safety-amber">
                                <span className="sr-only">Twitter</span>
                                <FaTwitter className="h-6 w-6" aria-hidden="true" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-safety-amber">
                                <span className="sr-only">LinkedIn</span>
                                <FaLinkedinIn className="h-6 w-6" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Quick Links</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {['About Us', 'Services', 'Projects', 'Contact', 'Careers'].map((item) => (
                                        <li key={item}>
                                            <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-sm leading-6 text-gray-300 hover:text-safety-amber">
                                                {item}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Contact Us</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li className="flex gap-x-3 text-sm leading-6 text-gray-300">
                                        <FaMapMarkerAlt className="h-6 w-5 flex-none text-safety-amber" aria-hidden="true" />
                                        123 Construction Ave, Building City, BC 12345
                                    </li>
                                    <li className="flex gap-x-3 text-sm leading-6 text-gray-300">
                                        <FaPhone className="h-6 w-5 flex-none text-safety-amber" aria-hidden="true" />
                                        +1 (555) 123-4567
                                    </li>
                                    <li className="flex gap-x-3 text-sm leading-6 text-gray-300">
                                        <FaEnvelope className="h-6 w-5 flex-none text-safety-amber" aria-hidden="true" />
                                        info@riyazconstruction.com
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-1 md:gap-8">
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Subscribe to Newsletter</h3>
                                <p className="mt-2 text-sm leading-6 text-gray-300">
                                    The latest news, articles, and resources, sent to your inbox weekly.
                                </p>
                                <form className="mt-6 sm:flex sm:max-w-md">
                                    <label htmlFor="email-address" className="sr-only">
                                        Email address
                                    </label>
                                    <input
                                        type="email"
                                        name="email-address"
                                        id="email-address"
                                        autoComplete="email"
                                        required
                                        className="w-full min-w-0 appearance-none rounded-md border-0 bg-white/5 px-3 py-1.5 text-base text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-safety-amber sm:w-64 sm:text-sm sm:leading-6"
                                        placeholder="Enter your email"
                                    />
                                    <div className="mt-4 sm:ml-4 sm:mt-0 sm:flex-shrink-0">
                                        <button
                                            type="submit"
                                            className="flex w-full items-center justify-center rounded-md bg-safety-amber px-3 py-2 text-sm font-semibold text-stone-gray shadow-sm hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-amber"
                                        >
                                            Subscribe
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-gray-400">
                        &copy; {new Date().getFullYear()} Riyaz Construction. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
