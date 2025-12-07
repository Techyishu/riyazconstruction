import { FaHandshake, FaLightbulb, FaShieldAlt, FaLeaf } from 'react-icons/fa';

const values = [
    {
        name: 'Integrity',
        description: 'We conduct our business with the highest ethical standards, ensuring honesty and transparency in all our dealings.',
        icon: FaHandshake,
    },
    {
        name: 'Innovation',
        description: 'We embrace new technologies and methods to improve efficiency, safety, and the quality of our construction.',
        icon: FaLightbulb,
    },
    {
        name: 'Safety',
        description: 'We are uncompromising in our commitment to the health and safety of our employees, subcontractors, and the public.',
        icon: FaShieldAlt,
    },
    {
        name: 'Sustainability',
        description: 'We strive to minimize our environmental impact through sustainable building practices and responsible resource management.',
        icon: FaLeaf,
    },
];

export default function CoreValues() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-stone-gray sm:text-4xl font-heading uppercase" data-aos="fade-up">Our Core Values</h2>
                    <p className="mt-6 text-lg leading-8 text-gray-600" data-aos="fade-up" data-aos-delay="100">
                        The principles that guide every decision we make.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
                        {values.map((value, index) => (
                            <div key={value.name} className="flex flex-col items-center text-center" data-aos="fade-up" data-aos-delay={index * 100 + 200}>
                                <dt className="flex flex-col items-center gap-y-4 text-base font-semibold leading-7 text-stone-gray font-heading uppercase">
                                    <div className="rounded-full bg-stone-gray/5 p-4 ring-1 ring-stone-gray/10">
                                        <value.icon className="h-8 w-8 text-safety-amber" aria-hidden="true" />
                                    </div>
                                    {value.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <p className="flex-auto">{value.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
