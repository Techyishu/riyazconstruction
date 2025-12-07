import { FaCheckCircle } from 'react-icons/fa';

const features = [
    {
        name: 'Safety First Culture',
        description: 'We prioritize the safety of our workforce and clients above all else, adhering to strict international safety protocols.',
    },
    {
        name: 'On-Time Delivery',
        description: 'We understand the value of time. Our project management systems ensure that we deliver projects on schedule, every time.',
    },
    {
        name: 'Quality Assurance',
        description: 'Our rigorous quality control processes guarantee that every material and method used meets the highest standards.',
    },
    {
        name: 'Sustainable Practices',
        description: 'We are committed to eco-friendly construction methods, minimizing waste and maximizing energy efficiency.',
    },
    {
        name: 'Transparent Pricing',
        description: 'No hidden costs. We provide detailed, transparent quotes so you know exactly where your investment is going.',
    },
    {
        name: 'Experienced Team',
        description: 'With over 15 years of experience, our team of engineers and architects brings unmatched expertise to every project.',
    },
];

export default function WhyChooseUs() {
    return (
        <div className="bg-stone-gray py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-safety-amber uppercase tracking-wide">Why Choose Us</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl font-heading uppercase">
                        The Riyaz Difference
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-300">
                        We don't just build structures; we build relationships based on trust, quality, and reliability.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3">
                        {features.map((feature, index) => (
                            <div key={feature.name} className="relative pl-16" data-aos="fade-up" data-aos-delay={index * 100}>
                                <dt className="text-base font-semibold leading-7 text-white font-heading uppercase">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-safety-amber">
                                        <FaCheckCircle className="h-6 w-6 text-stone-gray" aria-hidden="true" />
                                    </div>
                                    {feature.name}
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-gray-300">{feature.description}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
