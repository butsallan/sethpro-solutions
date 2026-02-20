import { motion } from "motion/react";

const partners = [
    { name: "URA", logo: "https://upload.wikimedia.org/wikipedia/en/2/23/Uganda_Revenue_Authority_Logo.png" },
    { name: "ICPAU", logo: "https://www.icpau.co.ug/sites/default/files/ICPAU-Logo_0.png" },
    { name: "NSSF", logo: "https://nssfug.org/wp-content/uploads/2021/08/NSSF-LOGO-FOR-SITE.png" },
    { name: "CMA", logo: "https://cma.go.ug/templates/cma/images/logo.png" }
];

export default function TrustBar() {
    return (
        <section className="bg-white py-12 border-b border-gray-100">
            <div className="container-custom px-6">
                <p className="text-center text-gray-400 text-sm font-bold uppercase tracking-widest mb-10">
                    Our Regulatory Partners & Trusted By
                </p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {partners.map((partner) => (
                        <div key={partner.name} className="h-10 md:h-12 flex items-center justify-center">
                            <span className="text-xl font-bold text-gray-600">{partner.name} Authorized</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
