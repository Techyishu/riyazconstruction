import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
    {
        body: 'Riyaz Construction transformed our vision into a reality that exceeded our expectations. Their attention to detail and commitment to safety was impressive.',
        author: {
            name: 'Leslie Alexander',
            handle: 'CEO, TechCorp',
            imageUrl:
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
    },
    {
        body: 'We have worked with many construction firms, but none compare to the professionalism and expertise of the Riyaz team. Highly recommended for high-rise projects.',
        author: {
            name: 'Michael Foster',
            handle: 'Director, Skyline Developers',
            imageUrl:
                'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
    },
    {
        body: 'From the initial consultation to the final handover, the process was seamless. They truly understand the meaning of industrial elegance.',
        author: {
            name: 'Dries Vincent',
            handle: 'Owner, Vincent Villas',
            imageUrl:
                'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
    },
];

export default function Testimonials() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-xl text-center">
                    <h2 className="text-lg font-semibold leading-8 tracking-tight text-safety-amber uppercase">Testimonials</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-stone-gray sm:text-4xl font-heading uppercase">
                        Trusted by Industry Leaders
                    </p>
                </div>
                <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
                    <div className="-mt-8 sm:-mx-4 sm:columns-2 sm:text-[0] lg:columns-3">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.author.handle} className="pt-8 sm:inline-block sm:w-full sm:px-4">
                                <figure className="rounded-2xl bg-gray-50 p-8 text-sm leading-6 shadow-sm ring-1 ring-gray-900/5" data-aos="fade-up">
                                    <FaQuoteLeft className="h-8 w-8 text-gray-300 mb-4" />
                                    <blockquote className="text-gray-900">
                                        <p>{`"${testimonial.body}"`}</p>
                                    </blockquote>
                                    <figcaption className="mt-6 flex items-center gap-x-4">
                                        <img className="h-10 w-10 rounded-full bg-gray-50" src={testimonial.author.imageUrl} alt="" />
                                        <div>
                                            <div className="font-semibold text-stone-gray font-heading uppercase">{testimonial.author.name}</div>
                                            <div className="text-gray-600">{`@${testimonial.author.handle}`}</div>
                                        </div>
                                    </figcaption>
                                </figure>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
