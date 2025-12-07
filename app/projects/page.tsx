import ProjectGallery from "@/components/ProjectGallery";

export default function Projects() {
    return (
        <div className="bg-white">
            <div className="bg-stone-gray py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-heading uppercase" data-aos="fade-up">Our Projects</h2>
                        <p className="mt-6 text-lg leading-8 text-gray-300" data-aos="fade-up" data-aos-delay="100">
                            A showcase of our finest work across residential, commercial, and industrial sectors.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ProjectGallery />
            </div>
        </div>
    );
}
