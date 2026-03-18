import Image from "next/image";
import {ArrowRight} from "lucide-react";

export function Services() {
    return (
        <section>
            <div className="max-w-7xl mx-4">
                <div id="Services Text Block" className="text-center mb-12.5 md:px-37.5">
                    <h2 className="text-3xl md:text-4xl font-semibold"><span className="text-grey-40">Our</span> Services</h2>
                    <p className="text-sm md:text-lg text-white-50 mt-2.5">
                        Our comprehensive range of services includes web design, mobile app development, SEO, social media marketing, and more. Whether you&#39;re a startup or an established enterprise, our experts will craft solutions that drive results.
                    </p>
                </div>
                <div id="Services Descriptions Block" className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="text-center p-6 pt-12.5 rounded-[20px] bg-[url('/BGDesign.svg')] bg-center bg-cover border border-grey-12">
                        <div className="w-28.5 md:w-34.5 h-28.5 md:h-34.5 mx-auto">
                            <Image src="/TerminalIcon.svg" alt="Terminal Icon" width={138} height={138}/>
                        </div>
                        <div className="my-6 text-center">
                            <p className="text-xl md:text-2xl font-semibold mb-3 md:mt-10 md:mb-5">Web Development</p>
                            <p className="text-sm md:text-lg text-white-55">Unlock Your Online Potential In today&#39;s digital age, a powerful web presence is essential for any business. <span className="text-white md:hidden">Read More...</span><span className="hidden md:inline">At DigitX, our web development services empower you to stand out in the crowded online landscape. We create responsive and dynamic websites tailored to your unique needs, ensuring seamless user experiences across all devices. From e-commerce platforms to interactive web applications, our expert developers bring your vision to life, making your online journey a resounding success.</span></p>
                        </div>
                        <div className="flex justify-center mx-18 md:mx-45 py-3.5 px-5 gap-1.5 border border-grey-15 rounded-[74px] bg-grey-10">
                            <button className="">Learn More</button>
                            <ArrowRight className="w-6 h-6"/>
                        </div>
                    </div>
                    <div className="text-center p-6 pt-12.5 rounded-[20px] bg-[url('/BGDesign.svg')] bg-center bg-cover border border-grey-12">
                        <div className="w-28.5 md:w-34.5 h-28.5 md:h-34.5 mx-auto">
                            <Image src="/PhoneIcon.svg" alt="Terminal Icon" width={138} height={138}/>
                        </div>
                        <div className="my-6 text-center">
                            <p className="text-xl md:text-2xl font-semibold mb-3 md:mt-10 md:mb-5">Mobile App Development</p>
                            <p className="text-sm md:text-lg text-white-55">Embrace Mobility with Confidence Mobile devices have revolutionized the way we interact with the world. <span className="text-white md:hidden">Read More...</span><span className="hidden md:inline">Our mobile app development services enable you to harness this mobility to your advantage. We design and build intuitive and high-performance mobile applications that captivate your audience and boost engagement. Whether it&#39;s iOS, Android, or cross-platform development, we ensure that your app delivers a seamless experience, leaving a lasting impression on your users.</span></p>
                        </div>
                        <div className="flex justify-center mx-18 md:mx-45 py-3.5 px-5 gap-1.5 border border-grey-15 rounded-[74px] bg-grey-10">
                            <button className="">Learn More</button>
                            <ArrowRight className="w-6 h-6"/>
                        </div>
                    </div>
                    <div className="text-center p-6 pt-12.5 rounded-[20px] bg-[url('/BGDesign.svg')] bg-center bg-cover border border-grey-12">
                        <div className="w-28.5 md:w-34.5 h-28.5 md:h-34.5 mx-auto">
                            <Image src="/BigMouseIcon.svg" alt="Terminal Icon" width={138} height={138}/>
                        </div>
                        <div className="my-6 text-center">
                            <p className="text-xl md:text-2xl font-semibold mb-3 md:mt-10 md:mb-5">Web Design</p>
                            <p className="text-sm md:text-lg text-white-55">Elevate Your Brand Aesthetics Your website&#39;s design is a reflection of your brand&#39;s identity and values. <span className="text-white md:hidden">Read More...</span><span className="hidden md:inline">DigitX&#39;s web design services focus on creating visually striking and user-friendly interfaces that leave a lasting impact. Our creative team blends aesthetics with functionality, delivering a captivating user experience that keeps visitors coming back for more. Let us transform your online presence into an immersive journey that showcases your brand&#39;s true essence.</span></p>
                        </div>
                        <div className="flex justify-center mx-18 md:mx-45 py-3.5 px-5 gap-1.5 border border-grey-15 rounded-[74px] bg-grey-10">
                            <button className="">Learn More</button>
                            <ArrowRight className="w-6 h-6"/>
                        </div>
                    </div>
                    <div className="text-center p-6 pt-12.5 rounded-[20px] bg-[url('/BGDesign.svg')] bg-center bg-cover border border-grey-12">
                        <div className="w-28.5 md:w-34.5 h-28.5 md:h-34.5 mx-auto">
                            <Image src="/BigLightIcon.svg" alt="Terminal Icon" width={138} height={138}/>
                        </div>
                        <div className="my-6 text-center">
                            <p className="text-xl md:text-2xl font-semibold mb-3 md:mt-10 md:mb-5">Digital Marketing</p>
                            <p className="text-sm md:text-lg text-white-55">Drive Your Business Forward In the vast digital landscape, standing out from the competition is crucial. <span className="text-white md:hidden">Read More...</span><span className="hidden md:inline">Our digital marketing services help you rise above the noise and connect with your target audience effectively. From search engine optimization (SEO) to social media marketing and pay-per-click (PPC) campaigns, our data-driven strategies ensure that your message reaches the right people at the right time.</span></p>
                        </div>
                        <div className="flex justify-center mx-18 md:mx-45 py-3.5 px-5 gap-1.5 border border-grey-15 rounded-[74px] bg-grey-10 md:mt-13">
                            <button className="">Learn More</button>
                            <ArrowRight className="w-6 h-6"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}