export default function ContactForm() {
    return (
        <form action="#" method="POST" className="mx-auto mt-16 max-w-xl sm:mt-20">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div>
                    <label htmlFor="first-name" className="block text-sm font-semibold leading-6 text-stone-gray uppercase tracking-wide">
                        First name
                    </label>
                    <div className="mt-2.5">
                        <input
                            type="text"
                            name="first-name"
                            id="first-name"
                            autoComplete="given-name"
                            className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-safety-amber sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="last-name" className="block text-sm font-semibold leading-6 text-stone-gray uppercase tracking-wide">
                        Last name
                    </label>
                    <div className="mt-2.5">
                        <input
                            type="text"
                            name="last-name"
                            id="last-name"
                            autoComplete="family-name"
                            className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-safety-amber sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-sm font-semibold leading-6 text-stone-gray uppercase tracking-wide">
                        Email
                    </label>
                    <div className="mt-2.5">
                        <input
                            type="email"
                            name="email"
                            id="email"
                            autoComplete="email"
                            className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-safety-amber sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="project-type" className="block text-sm font-semibold leading-6 text-stone-gray uppercase tracking-wide">
                        Project Type
                    </label>
                    <div className="mt-2.5">
                        <select
                            id="project-type"
                            name="project-type"
                            className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-safety-amber sm:max-w-xs sm:text-sm sm:leading-6"
                        >
                            <option>Residential</option>
                            <option>Commercial</option>
                            <option>Renovation</option>
                            <option>Industrial</option>
                            <option>Other</option>
                        </select>
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="budget" className="block text-sm font-semibold leading-6 text-stone-gray uppercase tracking-wide">
                        Budget Range
                    </label>
                    <div className="mt-2.5">
                        <select
                            id="budget"
                            name="budget"
                            className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-safety-amber sm:max-w-xs sm:text-sm sm:leading-6"
                        >
                            <option>$50k - $100k</option>
                            <option>$100k - $500k</option>
                            <option>$500k - $1M</option>
                            <option>$1M+</option>
                        </select>
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="timeline" className="block text-sm font-semibold leading-6 text-stone-gray uppercase tracking-wide">
                        Desired Timeline
                    </label>
                    <div className="mt-2.5">
                        <input
                            type="text"
                            name="timeline"
                            id="timeline"
                            placeholder="e.g. Start in 3 months"
                            className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-safety-amber sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm font-semibold leading-6 text-stone-gray uppercase tracking-wide">
                        Message
                    </label>
                    <div className="mt-2.5">
                        <textarea
                            name="message"
                            id="message"
                            rows={4}
                            className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-safety-amber sm:text-sm sm:leading-6"
                            defaultValue={''}
                        />
                    </div>
                </div>
            </div>
            <div className="mt-10">
                <button
                    type="submit"
                    className="block w-full rounded-md bg-safety-amber px-3.5 py-2.5 text-center text-sm font-semibold text-stone-gray shadow-sm hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-amber uppercase tracking-wider"
                >
                    Send Inquiry
                </button>
            </div>
        </form>
    );
}
