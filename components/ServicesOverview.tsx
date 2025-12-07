import { FaHome, FaBuilding, FaTools } from 'react-icons/fa';
import Link from 'next/link';

const services = [
    {
        name: 'Residential Construction',
        description: 'Custom homes built to your exact specifications. We turn your vision into a comfortable, durable reality.',
        icon: FaHome,
        href: '/services#residential',
    },
    {
        name: 'Commercial Projects',
        description: 'State-of-the-art office buildings, retail spaces, and industrial facilities designed for business success.',
        icon: FaBuilding,
        href: '/services#commercial',
    },
    {
        name: 'Renovation & Remodeling',
        description: 'Transform existing spaces with our expert renovation services. Modernize and upgrade your property.',
        icon: FaTools,
        href: '/services#renovation',
    },
];

export default function ServicesOverview() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-stone-gray sm:text-4xl font-heading uppercase" data-aos="fade-up">Our Expertise</h2>
                    <p className="mt-2 text-lg leading-8 text-gray-600" data-aos="fade-up" data-aos-delay="100">
                        Comprehensive construction solutions tailored to your needs.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {services.map((service, index) => (
                            <div key={service.name} className="flex flex-col" data-aos="fade-up" data-aos-delay={index * 100 + 200}>
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-stone-gray font-heading uppercase">
                                    <service.icon className="h-8 w-8 flex-none text-safety-amber" aria-hidden="true" />
                                    {service.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <p className="flex-auto">{service.description}</p>
                                    <p className="mt-6">
                                        <Link href={service.href} className="text-sm font-semibold leading-6 text-safety-amber hover:text-amber-600 uppercase tracking-wider">
                                            Learn more <span aria-hidden="true">→</span>
                                        </Link>
                                    </p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
