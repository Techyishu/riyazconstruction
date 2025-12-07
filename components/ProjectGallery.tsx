'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';

const categories = ['All', 'Interior', 'Exterior', 'High-Rise'];

const projects = [
    {
        id: 1,
        title: 'Skyline Tower',
        category: 'High-Rise',
        location: 'Financial District',
        imageUrl: '/images/featured-project.png',
    },
    {
        id: 2,
        title: 'Luxury Villa',
        category: 'Exterior',
        location: 'Beverly Hills',
        imageUrl: '/images/exterior-1.png',
    },
    {
        id: 3,
        title: 'Modern Loft',
        category: 'Interior',
        location: 'Downtown',
        imageUrl: '/images/interior-1.png',
    },
    {
        id: 4,
        title: 'Corporate HQ',
        category: 'Exterior',
        location: 'Tech Park',
        imageUrl: '/images/hero-bg.png',
    },
    {
        id: 5,
        title: 'Penthouse Suite',
        category: 'Interior',
        location: 'Skyline Tower',
        imageUrl: '/images/interior-1.png',
    },
    {
        id: 6,
        title: 'City Center Mall',
        category: 'High-Rise',
        location: 'City Center',
        imageUrl: '/images/featured-project.png',
    },
];

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ');
}

export default function ProjectGallery() {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const filteredProjects = selectedIndex === 0
        ? projects
        : projects.filter((project) => project.category === categories[selectedIndex]);

    return (
        <div className="w-full px-2 py-16 sm:px-0">
            <TabGroup selectedIndex={selectedIndex} onChange={setSelectedIndex}>
                <TabList className="flex space-x-1 rounded-xl bg-stone-gray/10 p-1 max-w-md mx-auto mb-12">
                    {categories.map((category) => (
                        <Tab
                            key={category}
                            className={({ selected }) =>
                                classNames(
                                    'w-full rounded-lg py-2.5 text-sm font-medium leading-5 uppercase tracking-wider',
                                    'ring-white/60 ring-offset-2 ring-offset-stone-gray focus:outline-none focus:ring-2',
                                    selected
                                        ? 'bg-safety-amber text-stone-gray shadow'
                                        : 'text-stone-gray hover:bg-white/[0.12] hover:text-safety-amber'
                                )
                            }
                        >
                            {category}
                        </Tab>
                    ))}
                </TabList>
                <TabPanels className="mt-2">
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                        {filteredProjects.map((project) => (
                            <div key={project.id} className="group relative" data-aos="fade-up">
                                <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80 relative">
                                    <Image
                                        src={project.imageUrl}
                                        alt={project.title}
                                        fill
                                        className="h-full w-full object-cover object-center lg:h-full lg:w-full transition-transform duration-300 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <h3 className="text-lg font-bold text-white font-heading uppercase">{project.title}</h3>
                                        <p className="text-sm text-safety-amber">{project.location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </TabPanels>
            </TabGroup>
        </div>
    );
}
