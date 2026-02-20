import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const articles = [
    {
        title: "URA 2024 Tax Amendments: What your business needs to know",
        date: "Feb 10, 2026",
        category: "Tax Policy"
    },
    {
        title: "Optimizing Payroll for Kampala-based SMEs",
        date: "Jan 25, 2026",
        category: "Business Strategy"
    },
    {
        title: "The role of internal audit in scaling E.A startups",
        date: "Jan 12, 2026",
        category: "Auditing"
    }
];

export default function Insights() {
    return (
        <section id="insights" className="section-padding bg-white">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-[1px] bg-brand-dark" />
                            <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">Insights & News</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl text-brand-dark leading-tight max-w-xl">
                            Stay ahead of the Ugandan financial landscape
                        </h2>
                    </div>
                    <button className="text-brand-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
                        View all articles <ArrowUpRight className="w-5 h-5" />
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {articles.map((article, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-2xl bg-brand-bg hover:bg-white hover:shadow-xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-brand-primary/10"
                        >
                            <div className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-4">
                                {article.category}
                            </div>
                            <h4 className="text-2xl font-bold text-brand-dark mb-6 group-hover:text-brand-primary transition-colors">
                                {article.title}
                            </h4>
                            <div className="text-gray-400 text-sm">{article.date}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
