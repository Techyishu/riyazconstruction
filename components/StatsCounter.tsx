const stats = [
    { id: 1, name: 'Years Experience', value: '15+' },
    { id: 2, name: 'Projects Completed', value: '200+' },
    { id: 3, name: 'Team Members', value: '50+' },
    { id: 4, name: 'Client Satisfaction', value: '100%' },
];

export default function StatsCounter() {
    return (
        <div className="bg-stone-gray py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <div key={stat.id} className="mx-auto flex max-w-xs flex-col gap-y-4" data-aos="zoom-in" data-aos-delay={index * 100}>
                            <dt className="text-base leading-7 text-gray-300 uppercase tracking-wider">{stat.name}</dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl font-heading text-safety-amber">
                                {stat.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
}
