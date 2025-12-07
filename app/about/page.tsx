import TeamGrid from "@/components/TeamGrid";
import Certifications from "@/components/Certifications";
import CoreValues from "@/components/CoreValues";
import Image from "next/image";

export default function About() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-stone-gray py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-heading uppercase" data-aos="fade-right">About Us</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-300" data-aos="fade-right" data-aos-delay="100">
                            Building a legacy of trust and excellence since 2010.
                        </p>
                    </div>
                </div>
            </div>

            {/* Story Section */}
            <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start">
                    <div className="lg:pr-4">
                        <div className="lg:max-w-lg">
                            <h2 className="text-base font-semibold leading-7 text-safety-amber uppercase tracking-wide" data-aos="fade-up">Our Story</h2>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-stone-gray sm:text-4xl font-heading uppercase" data-aos="fade-up" data-aos-delay="100">Founded on Integrity</p>
                            <p className="mt-6 text-xl leading-8 text-gray-700" data-aos="fade-up" data-aos-delay="200">
                                Riyaz Construction was founded by Riyaz Ahmed in 2010 with a singular vision: to redefine the construction landscape through unwavering commitment to quality and safety.
                            </p>
                            <div className="mt-8 space-y-8 text-gray-600" data-aos="fade-up" data-aos-delay="300">
                                <p>
                                    What started as a small team of dedicated engineers has grown into a premier construction firm handling complex projects across residential, commercial, and industrial sectors. We believe that every brick laid is a testament to our promise of durability and excellence.
                                </p>
                                <p>
                                    Our philosophy is simple: "Building Dreams, Constructing Reality." We don't just build structures; we create environments where people thrive. Our industrial elegance approach combines the raw strength of construction with refined aesthetics.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-96 w-full lg:h-full" data-aos="fade-left">
                        <Image
                            src="/images/hero-bg.png"
                            alt="Our Story"
                            fill
                            className="absolute inset-0 -z-10 h-full w-full object-cover object-center rounded-xl shadow-2xl ring-1 ring-gray-900/10"
                        />
                    </div>
                </div>
            </div>

            <TeamGrid />
            <CoreValues />
            <Certifications />
        </div>
    );
}
