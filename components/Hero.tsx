import Image from "next/image";

export function Hero() {
    return (
        <section>
            <div className="max-w-7xl md:flex">
                <div id="Hero Image Block" className="relative pt-7.5 md:pt-22 px-20 md:order-2">
                    <div className="w-57.5 h-63 md:w-120 md:h-113">
                        <Image src="/HeroImage.png" alt="Hero Image" priority width={477} height={450} className="object-cover"/>
                        <div className="absolute bottom-0 left-0 right-0 h-1/2 backdrop-blur-lg"></div>
                    </div>
                </div>
                <div id="Hero Container" className="h-full bg-[url('/BGDesign.svg')] bg-cover bg-center flex flex-col md:order-1">
                    <div id="Hero Description Block" className="mx-4 md:mx-0 md:mr-10 mt-18.5 md:mt-42 text-center md:text-left">
                        <h1 className="text-4xl md:text-5xl font-semibold leading-[1.3]">Digital Solutions <span className="text-grey-40">That Drive Success</span></h1>
                        <p className="text-sm md:text-lg text-white-50 mt-3 md:mt-4">At DigitX, we believe in the transformative power of digital solutions. Our team of experts is dedicated to helping businesses like yours thrive in the fast-paced digital landscape. From captivating web design to data-driven marketing strategies, we are committed to delivering results that exceed expectations.</p>
                    </div>
                    <div id="Hero CTA Block" className="mt-12.5 md:mt-15 mb-8.5">
                        <div>
                            <p className="text-sm md:text-lg text-center md:text-left">Unlock Your Digital Potential Today</p>
                        </div>
                        <div className="flex flex-row mt-3 md:mt-5 justify-center md:justify-start gap-2">
                            <button className="text-black bg-white py-3.5 px-5 rounded-[56px] whitespace-nowrap">Get Started</button>
                            <button className="bg-grey-10 border border-grey-15 py-3.5 px-5 rounded-[74px] whitespace-nowrap">Free Consultation</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}