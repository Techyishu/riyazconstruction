const steps = [
    {
        id: '01',
        name: 'Consultation',
        description: 'We meet to discuss your vision, requirements, and budget. We provide expert advice and initial feasibility assessments.',
    },
    {
        id: '02',
        name: 'Design & Planning',
        description: 'Our architects and engineers create detailed blueprints and 3D models. We handle all necessary permits and approvals.',
    },
    {
        id: '03',
        name: 'Construction',
        description: 'Our skilled team brings the design to life, adhering to strict safety and quality standards. Regular updates keep you informed.',
    },
    {
        id: '04',
        name: 'Handover',
        description: 'We conduct a final walkthrough to ensure everything meets your expectations before handing over the keys to your new space.',
    },
];

export default function ProcessTimeline() {
    return (
        <div className="bg-stone-gray py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-safety-amber uppercase tracking-wide">Our Process</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl font-heading uppercase">
                        From Concept to Completion
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-300">
                        A streamlined workflow designed to deliver excellence at every stage.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <div key={step.name} className="flex flex-col" data-aos="fade-up" data-aos-delay={index * 100}>
                                <dt className="text-base font-semibold leading-7 text-white font-heading uppercase">
                                    <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-safety-amber text-2xl font-bold text-stone-gray">
                                        {step.id}
                                    </span>
                                    {step.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-300">
                                    <p className="flex-auto">{step.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
