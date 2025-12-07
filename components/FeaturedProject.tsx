import Image from 'next/image';
import Link from 'next/link';

export default function FeaturedProject() {
    return (
        <div className="overflow-hidden bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                    <div className="lg:pr-8 lg:pt-4">
                        <div className="lg:max-w-lg">
                            <h2 className="text-base font-semibold leading-7 text-safety-amber uppercase tracking-wide" data-aos="fade-right">Featured Project</h2>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-stone-gray sm:text-4xl font-heading uppercase" data-aos="fade-right" data-aos-delay="100">Skyline Tower</p>
                            <p className="mt-6 text-lg leading-8 text-gray-600" data-aos="fade-right" data-aos-delay="200">
                                A 45-story commercial masterpiece located in the heart of the financial district.
                                This project showcases our ability to handle complex high-rise structures with precision and safety.
                                Features include sustainable energy systems, smart building integration, and a premium glass facade.
                            </p>
                            <div className="mt-10 flex items-center gap-x-6" data-aos="fade-right" data-aos-delay="300">
                                <Link
                                    href="/projects"
                                    className="rounded-md bg-stone-gray px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-gray uppercase tracking-wider"
                                >
                                    View Project Details
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-96 w-full lg:h-auto" data-aos="fade-left">
                        <Image
                            src="/images/featured-project.png"
                            alt="Skyline Tower"
                            fill
                            className="absolute inset-0 -z-10 h-full w-full object-cover object-center rounded-xl shadow-2xl ring-1 ring-gray-900/10"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
