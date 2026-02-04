import { NavLink } from "react-router-dom";
import { FaLongArrowAltRight } from "react-icons/fa";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import "../assets/css/components/featurecard.modules.css"

interface fc_props {
    title: string;
    subtitle: string;
    description: string[];
    link: string;


}




export default function FeatureCard({title, subtitle, description, link}: fc_props){

    const [featuresRef, isFeaturesVisible] = useScrollAnimation({threshold: 0.5});


    return(
        <>
            <div ref={featuresRef} className={`w-full text-center rounded-2xl bg-gray-800/50 backdrop-blur-xl border border-white/10 shadow-2xl px-6 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20 ${isFeaturesVisible ? 'animate-fadeSlideUp-stone-card': 'opacity-0'}`}>
                <h1 className={`mb-4 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-sky-400 drop-shadow-[0_2px_8px_oklch(68.5% 0.169 237.323)] opacity-0 ${isFeaturesVisible ? 'animate-fadeSlideUp1-stone': 'opacity-0'}`}>
                    {title}
                </h1>
                <p className={`mb-8 text-xl sm:text-xl md:text-2xl font-semibold text-white/90 leading-snug opacity-0 ${isFeaturesVisible ? 'animate-fadeSlideUp05-stone': 'opacity-0'}`}>
                    {subtitle}
                </p>
                <div className="mx-auto max-w-3xl text-base sm:text-lg md:text-xl leading-relaxed text-gray-200/90 space-y-3">
                    {description.map((line, index)=>
                        <p className={`opacity-0 ${isFeaturesVisible ? `animate-fadeSlideUp${index+1}5` : 'opacity-0'}-stone`} key={index}>{line}</p>
                    )}
                </div>
                <div className={`mt-10 opacity-0 ${isFeaturesVisible ? 'animate-fadeSlideUp60-stone': 'opacity-0'}`}>
                    <NavLink
                        to={link}
                        className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-6 py-3 text-white text-base sm:text-lg font-semibold shadow-lg shadow-stone-50/20 hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300 transition-all"
                    >
                        Taste More
                        <FaLongArrowAltRight className="transition-transform duration-200 group-hover:translate-x-1" />
                    </NavLink>
                </div>
            </div>
        
        </>
    );




};