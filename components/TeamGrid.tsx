import Image from 'next/image';

const team = [
    {
        name: 'Riyaz Ahmed',
        role: 'Founder & CEO',
        imageUrl: '/images/team-1.png',
    },
    {
        name: 'Sarah Johnson',
        role: 'Lead Architect',
        imageUrl: '/images/team-1.png',
    },
    {
        name: 'Michael Chen',
        role: 'Project Manager',
        imageUrl: '/images/team-1.png',
    },
];

export default function TeamGrid() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-stone-gray sm:text-4xl font-heading uppercase" data-aos="fade-up">Our Team</h2>
                    <p className="mt-6 text-lg leading-8 text-gray-600" data-aos="fade-up" data-aos-delay="100">
                        Meet the experts behind our success. Dedicated professionals committed to excellence.
                    </p>
                </div>
                <ul role="list" className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {team.map((person, index) => (
                        <li key={person.name} data-aos="fade-up" data-aos-delay={index * 100 + 200}>
                            <div className="relative h-64 w-full overflow-hidden rounded-2xl">
                                <Image className="object-cover" src={person.imageUrl} alt={person.name} fill />
                            </div>
                            <h3 className="mt-6 text-lg font-semibold leading-8 tracking-tight text-stone-gray font-heading uppercase">{person.name}</h3>
                            <p className="text-base leading-7 text-gray-600">{person.role}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
