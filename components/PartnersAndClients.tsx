import Image from "next/image";

const cardInfo = [
    {
        src: "/ABCTechIcon.svg",
        title: "ABC Tech Solutions",
        description: "A leading technology firm that trusted DigitX to develop their responsive website, showcasing their cutting-edge products and services."
    },
    {
        src: "/GreenEarthIcon.svg",
        title: "GreenEarth Eco Store",
        description: "DigitX collaborated with GreenEarth Eco Store to create an engaging e-commerce platform that promotes sustainable living and eco-friendly products."
    },
    {
        src: "/HealthTechIcon.svg",
        title: "HealthTech Innovations",
        description: "DigitX developed a user-centric mobile app for HealthTech Innovations, helping them revolutionize the way people track and manage their health."
    },
    {
        src: "/GlobalTechIcon.svg",
        title: "GlobalTech Solutions",
        description: "GlobalTech Solutions partnered with DigitX for a website redesign, resulting in a modern interface that elevates their online presence."
    },
    {
        src: "/TechGuruIcon.svg",
        title: "TechGuru Inc.",
        description: "DigitX's digital marketing strategies boosted TechGuru Inc.'s online visibility and customer engagement, driving significant business growth."
    },
    {
        src: "/ArtScapeIcon.svg",
        title: "ArtScape Gallery",
        description: "DigitX brought ArtScape Gallery's artistic vision to life with a visually stunning website, showcasing the work of talented artists."
    },

];

function ClientCard({item} : {item: typeof cardInfo[number]}) {
    return (
        <div className="rounded-[20px] border border-grey-12 bg-[url('/BGDesign.svg')] bg-cover bg-center p-6 pt-12.5">
            <div className="mb-6">
                <Image src={item.src} alt={item.title + " Icon"} width={278} height={110} className="mx-auto"/>
            </div>
            <div className="text-center">
                <p className="text-lg md:text-xl font-semibold mb-2.5">{item.title}</p>
                <p className="text-white-55 text-sm md:text-lg">{item.description}</p>
            </div>
        </div>
    )
}

export function PartnersAndClients() {
    return (
        <section>
            <div className="max-w-7xl mx-4 md:mx-auto mt-20 md:mt-30">
                <div className="text-center">
                    <h2 className="font-semibold text-3xl md:text-4xl mb-2.5 md:mb-4"><span className="text-grey-40">Our</span> Partners and Clients</h2>
                    <p className="text-sm md:text-lg text-white-50">We are grateful for the opportunity to work with esteemed partners and clients. Our strong relationships are a testament to our dedication and expertise in the digital realm.</p>
                </div>
                <div className="grid grid-cols-1 mt-15 gap-5 md:grid-cols-3">
                    {cardInfo.map((item, index) => (
                        <ClientCard item={item} key={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}