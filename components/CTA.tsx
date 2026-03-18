import Image from "next/image";

export function CTA() {
    return (
        <section>
            <div className="max-w-7xl mx-4 md:mx-auto my-20 md:my-30 text-center pt-12.5 px-6 rounded-3xl bg-[url('/BGDesign.svg')] bg-cover border border-grey-15 relative">
                <div>
                    <h2 className="text-2xl md:text-4xl font-semibold mb-2.5">Ready to Transform Your Digital Presence?</h2>
                    <p className="text-sm md:text-lg text-white-50"><span className="md:hidden">Take the first step towards digital success with DigitX by your side.</span><span className="hidden md:inline">Take the first step towards digital success with DigitX by your side. Our team of experts is eager to craft tailored solutions that drive growth for your business. Whether you need a stunning website, a powerful mobile app, or a data-driven marketing campaign, we&#39;ve got you covered. Let&#39;s embark on this transformative journey together.</span></p>
                </div>
                <div className="mt-12.5">
                    <p className="text-sm md:text-lg mb-2.5">Unlock Your Digital Potential Today</p>
                    <div className="flex gap-2 justify-center">
                        <button className="rounded-[56px] py-3.5 px-5 bg-white text-grey-10 text-sm whitespace-nowrap">Get Started</button>
                        <button className="rounded-[74px] py-3.5 px-5 bg-grey-10 border-grey-15 text-white whitespace-nowrap">Free Consultation</button>
                    </div>
                </div>
                <div className="mt-10.75">
                    <div className="w-74.5 h-42.75 md:w-145 md:h-74 relative mx-auto">
                        <Image src="/CTAImage.png" alt="CTA Image" width={580} height={290}  />
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 mt-auto h-24 md:h-34 backdrop-blur-lg rounded-3xl"></div>
            </div>
        </section>
    )
}