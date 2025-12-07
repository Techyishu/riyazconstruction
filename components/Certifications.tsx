import { FaAward, FaCertificate, FaShieldAlt } from 'react-icons/fa';

const certifications = [
    {
        name: 'ISO 9001:2015',
        description: 'Quality Management System Certification',
        icon: FaCertificate,
    },
    {
        name: 'OHSAS 18001',
        description: 'Occupational Health and Safety Assessment Series',
        icon: FaShieldAlt,
    },
    {
        name: 'Green Building Council',
        description: 'Certified Green Building Developer',
        icon: FaAward,
    },
];

export default function Certifications() {
    return (
        <div className="bg-stone-gray py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-heading uppercase" data-aos="fade-up">Certifications & Standards</h2>
                    <p className="mt-6 text-lg leading-8 text-gray-300" data-aos="fade-up" data-aos-delay="100">
                        We adhere to the highest international standards of quality and safety.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {certifications.map((cert, index) => (
                            <div key={cert.name} className="flex flex-col items-center text-center" data-aos="zoom-in" data-aos-delay={index * 100 + 200}>
                                <dt className="flex flex-col items-center gap-y-4 text-base font-semibold leading-7 text-white font-heading uppercase">
                                    <div className="rounded-full bg-white/10 p-4 ring-1 ring-white/20">
                                        <cert.icon className="h-10 w-10 text-safety-amber" aria-hidden="true" />
                                    </div>
                                    {cert.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-300">
                                    <p className="flex-auto">{cert.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
