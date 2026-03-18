import Image from "next/image";

export function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="max-w-7xl mx-4 md:mx-auto">
            <div className="flex justify-between pb-5 items-center border-b border-grey-12">
                <div className="w-15.5 md:w-18.75 h-11 md:h-13.5">
                    <Image src="/Logo.svg" alt="Site Logo" width={77} height={55} />
                </div>
                <div className="flex flex-col md:flex-row gap-2.5">
                    <div className="md:flex md:items-center"><p>Follow Us On Social Media</p></div>
                    <div>
                        <Image src="/SocialMediaIcons.svg" alt="Social Media Icons" width={220} height={64} />
                    </div>
                </div>
            </div>
            <div>
                <div className="text-center flex flex-col md:flex-row md:justify-between gap-5 my-5">
                    <p className="text-sm font-light leading-[0.24] text-grey-40">@{currentYear} Digitax. All Rights Reserved.</p>
                    <p className="text-sm font-light leading-[0.24] text-grey-40">Version 1.0</p>
                </div>
            </div>
        </footer>
    )
}