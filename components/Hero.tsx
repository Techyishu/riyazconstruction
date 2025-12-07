import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    return (
        <div className="relative h-screen w-full overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src="/images/hero-bg.png"
                    alt="Construction Site"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/50" />
            </div>
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
                <h1
                    className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl font-heading uppercase"
                    data-aos="fade-up"
                >
                    Building Dreams, <br />
                    <span className="text-safety-amber">Constructing Reality</span>
                </h1>
                <p
                    className="mt-6 max-w-2xl text-lg leading-8 text-gray-200"
                    data-aos="fade-up"
                    data-aos-delay="200"
                >
                    Premier construction services for residential, commercial, and industrial projects.
                    We build with integrity, safety, and excellence.
                </p>
                <div
                    className="mt-10 flex items-center justify-center gap-x-6"
                    data-aos="fade-up"
                    data-aos-delay="400"
                >
                    <Link
                        href="/projects"
                        className="rounded-md bg-safety-amber px-8 py-3.5 text-sm font-semibold text-stone-gray shadow-sm hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-amber uppercase tracking-wider"
                    >
                        View Our Work
                    </Link>
                    <Link href="/contact" className="text-sm font-semibold leading-6 text-white hover:text-safety-amber uppercase tracking-wider">
                        Contact Us <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
