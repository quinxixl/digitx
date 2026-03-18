import Image from "next/image";
import {ArrowRight} from "lucide-react";

export function Reasons() {
    return (
        <section>
            <div className="max-w-7xl mx-4 md:mx-auto my-20 md:my-30">
                <div id="Reasons Text Block" className="md:px-30">
                    <h2 className="text-center text-3xl md:text-4xl font-semibold mb-2.5 md:mb-4">Reasons to Choose DigitX for <span className="text-grey-40 block">Your Digital Journey</span></h2>
                    <p className="text-sm md:text-lg text-white-50 text-center">Partnering with DigitX offers a multitude of advantages. Experience increased brand visibility, improved customer engagement, and higher ROI. Our tailored solutions are designed to meet your unique business needs, ensuring lasting success.</p>
                </div>

                <div id="Reasons First Description Block" className="mt-12.5 md:mt-20 grid grid-cols-1 md:grid-cols-3">
                    <div className="items-center text-center mb-10">
                        <div className="w-16.5 h-16.5 mx-auto">
                            <Image src="/StarsIcon.svg" alt="Stars Icon" width={66} height={66} />
                        </div>
                        <div className="mx-5">
                            <p className="mt-7.5 mb-2.5 text-lg font-semibold">Expertise That Drives Results</p>
                            <p className="text-sm text-white-55 mb-7.5">Our team of seasoned professionals brings years of experience and expertise to the table.</p>
                        </div>
                        <div className="flex border border-grey-12 rounded-[100] mx-17 md:mx-25 p-2.5 pl-5 gap-10 cursor-pointer">
                            <button >Learn More</button>
                            <div className="w-13 h-9 text-center rounded-[135] bg-grey-10 flex justify-center items-center">
                                <ArrowRight className="w-6 h-6"/>
                            </div>
                        </div>
                    </div>
                    <div className="items-center text-center mb-10 border-t border-b border-grey-12 py-10 md:py-0 md:border-r md:border-l md:border-t-0 md:border-b-0">
                        <div className="w-16.5 h-16.5 mx-auto">
                            <Image src="/BulbIcon.svg" alt="Stars Icon" width={66} height={66} />
                        </div>
                        <div className="mx-5">
                            <p className="mt-7.5 mb-2.5 text-lg font-semibold">Tailored Business Solutions </p>
                            <p className="text-sm text-white-55 mb-7.5">We understand that every business is unique. That&#39;s why our solutions are customized.</p>
                        </div>
                        <div className="flex border border-grey-12 rounded-[100] mx-17 md:mx-25 p-2.5 pl-5 gap-10 cursor-pointer">
                            <button>Learn More</button>
                            <div className="w-13 h-9 text-center rounded-[135] bg-grey-10 flex justify-center items-center">
                                <ArrowRight className="w-6 h-6"/>
                            </div>
                        </div>
                    </div>
                    <div className="items-center text-center">
                        <div className="w-16.5 h-16.5 mx-auto">
                            <Image src="/MouseIcon.svg" alt="Stars Icon" width={66} height={66} />
                        </div>
                        <div className="mx-5">
                            <p className="mt-7.5 mb-2.5 text-lg font-semibold">Cutting-Edge Web Design</p>
                            <p className="text-sm text-white-55 mb-7.5">Leave a lasting impression on your audience with our top-notch web design services.</p>
                        </div>
                        <div className="flex border border-grey-12 rounded-[100] mx-17 md:mx-25 p-2.5 pl-5 gap-10 cursor-pointer">
                            <button >Learn More</button>
                            <div className="w-13 h-9 text-center rounded-[135] bg-grey-10 flex justify-center items-center">
                                <ArrowRight className="w-6 h-6"/>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="Reasons Second Description Block" className="hidden md:grid md:grid-cols-3 md:border-t md:border-grey-12 md:pt-10">
                    <div className="items-center text-center mb-10">
                        <div className="w-16.5 h-16.5 mx-auto">
                            <Image src="/StarsIcon.svg" alt="Stars Icon" width={66} height={66} />
                        </div>
                        <div className="mx-5">
                            <p className="mt-7.5 mb-2.5 text-lg font-semibold">Expertise That Drives Results</p>
                            <p className="text-sm text-white-55 mb-7.5">Our team of seasoned professionals brings years of experience and expertise to the table.</p>
                        </div>
                        <div className="flex border border-grey-12 rounded-[100] mx-17 md:mx-25 p-2.5 pl-5 gap-10 cursor-pointer">
                            <button >Learn More</button>
                            <div className="w-13 h-9 text-center rounded-[135] bg-grey-10 flex justify-center items-center">
                                <ArrowRight className="w-6 h-6"/>
                            </div>
                        </div>
                    </div>
                    <div className="items-center text-center mb-10 border-t border-b border-grey-12 py-10 md:py-0 md:border-r md:border-l md:border-t-0 md:border-b-0">
                        <div className="w-16.5 h-16.5 mx-auto">
                            <Image src="/BulbIcon.svg" alt="Stars Icon" width={66} height={66} />
                        </div>
                        <div className="mx-5">
                            <p className="mt-7.5 mb-2.5 text-lg font-semibold">Tailored Business Solutions </p>
                            <p className="text-sm text-white-55 mb-7.5">We understand that every business is unique. That&#39;s why our solutions are customized.</p>
                        </div>
                        <div className="flex border border-grey-12 rounded-[100] mx-17 md:mx-25 p-2.5 pl-5 gap-10 cursor-pointer">
                            <button >Learn More</button>
                            <div className="w-13 h-9 text-center rounded-[135] bg-grey-10 flex justify-center items-center">
                                <ArrowRight className="w-6 h-6"/>
                            </div>
                        </div>
                    </div>
                    <div className="items-center text-center">
                        <div className="w-16.5 h-16.5 mx-auto">
                            <Image src="/MouseIcon.svg" alt="Stars Icon" width={66} height={66} />
                        </div>
                        <div className="mx-5">
                            <p className="mt-7.5 mb-2.5 text-lg font-semibold">Cutting-Edge Web Design</p>
                            <p className="text-sm text-white-55 mb-7.5">Leave a lasting impression on your audience with our top-notch web design services.</p>
                        </div>
                        <div className="flex border border-grey-12 rounded-[100] mx-17 md:mx-25 p-2.5 pl-5 gap-10 cursor-pointer">
                            <button >Learn More</button>
                            <div className="w-13 h-9 text-center rounded-[135] bg-grey-10 flex justify-center items-center">
                                <ArrowRight className="w-6 h-6"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}