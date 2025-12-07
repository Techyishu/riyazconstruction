import Link from 'next/link';
import { FaHardHat, FaDraftingCompass, FaClipboardCheck, FaTools, FaCity, FaHome } from 'react-icons/fa';
import ProcessTimeline from '@/components/ProcessTimeline';

const services = [
    {
        name: 'Civil Engineering',
        description: 'Expert structural analysis, foundation design, and site planning. We ensure every project stands on solid ground with precision engineering.',
        icon: FaHardHat,
        id: 'civil-engineering',
    },
    {
        name: 'Interior Design',
        description: 'Transforming spaces into functional works of art. Our interior design team specializes in modern, industrial, and luxury aesthetics.',
        icon: FaDraftingCompass,
        id: 'interior-design',
    },
    {
        name: 'Project Management',
        description: 'End-to-end project oversight. We handle scheduling, budgeting, and quality control to ensure your project is delivered on time and within budget.',
        icon: FaClipboardCheck,
        id: 'project-management',
    },
    {
        name: 'Renovation Services',
        description: 'Breathing new life into existing structures. From historic restorations to modern upgrades, we handle it all with care.',
        icon: FaTools,
        id: 'renovation',
    },
    {
        name: 'Commercial Construction',
        description: 'Building the future of business. Office complexes, retail centers, and industrial facilities designed for efficiency and growth.',
        icon: FaCity,
        id: 'commercial',
    },
    {
        name: 'Residential Construction',
        description: 'Crafting dream homes. Custom builds that reflect your lifestyle and personality, built to last for generations.',
        icon: FaHome,
        id: 'residential',
    },
];

export default function Services() {
    return (
        <div className="bg-white">
            <div className="bg-stone-gray py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-heading uppercase" data-aos="fade-up">Our Services</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-300" data-aos="fade-up" data-aos-delay="100">
                            Comprehensive construction solutions tailored to your unique needs.
                        </p>
                    </div>
                </div>
            </div>

            <ProcessTimeline />

            <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
                <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
                    {services.map((service, index) => (
                        <div key={service.name} className="flex flex-col bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow" id={service.id} data-aos="fade-up" data-aos-delay={index * 100}>
                            <dt className="flex items-center gap-x-3 text-xl font-bold leading-7 text-stone-gray font-heading uppercase">
                                <service.icon className="h-8 w-8 flex-none text-safety-amber" aria-hidden="true" />
                                {service.name}
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                <p className="flex-auto">{service.description}</p>
                                <div className="mt-6">
                                    <Link
                                        href="/contact"
                                        className="rounded-md bg-stone-gray px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-gray uppercase tracking-wider"
                                    >
                                        Get Quote
                                    </Link>
                                </div>
                            </dd>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
