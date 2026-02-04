import { NavLink } from "react-router-dom";
import { FaLongArrowAltRight } from "react-icons/fa";
import "../../assets/css/pages/visitor/visitorhome.modules.css";
import FeatureCard from "../../components/FeatureCard";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { features_list , stream_list} from "../../utils/visitor_text_data";

export default function VisitorHome() {

    const [headingRef, isHeadingVisible] = useScrollAnimation({threshold: 1});
    const [headingRef0, isHeadingVisible0] = useScrollAnimation({threshold: 1});
    

  return (
    <>
        {/*explore */}
        <section className="relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-900 to-black">
            <div className="relative z-10 mx-auto max-w-5xl min-h-[85vh] flex items-center justify-center px-6">
                <div className="w-full text-center rounded-2xl bg-gray-800/50 backdrop-blur-xl border border-white/10 shadow-2xl px-6 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20">

                    {/* Title */}
                    <h1 className="mb-6 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.25)] opacity-0 animate-fadeSlideUp">
                        LinguaSTREAM
                    </h1>

                    {/* Subtitle */}
                    <p className="mb-8 text-xl sm:text-xl md:text-2xl font-semibold text-white/90 leading-snug opacity-0 animate-fadeSlideUp05">
                        Where Languages STREAM into Understanding
                    </p>

                    {/* Body */}
                    <div className="mx-auto max-w-3xl text-base sm:text-lg md:text-xl leading-relaxed text-gray-200/90 space-y-3">
                        <p className="opacity-0 animate-fadeSlideUp15">Take a step in, enrich yourself with <span className="text-amber-300 font-semibold">STREAM</span>.</p>
                        <p className="opacity-0 animate-fadeSlideUp25">Never get lost in the forest of languages.</p>
                        <p className="opacity-0 animate-fadeSlideUp35">Learn the culture, Learn the people.</p>
                        <p className="opacity-0 animate-fadeSlideUp45">Let it <span className="text-amber-300 font-semibold">STREAM</span> as you learn.</p>
                    </div>

                    {/* CTA */}
                    <div className="mt-10 opacity-0 animate-fadeSlideUp60 ">
                        <NavLink
                            to="/explore"
                            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-white text-base sm:text-lg font-semibold shadow-lg shadow-amber-500/20 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all"
                        >
                            Start Exploring
                            <FaLongArrowAltRight className="transition-transform duration-200 group-hover:translate-x-1" />
                        </NavLink>
                    </div>
                </div>
            </div>
        </section>
        <div className="pt-16 pb-6 relative bg-black">
            <h2 ref = {headingRef} className={`text-4xl sm:text-6xl text-center md:text-8xl font-extrabold tracking-tight text-stone-50 relative ${isHeadingVisible ? 'animate-fadeSlideUp-stone': 'opacity-0'}`}> TASTE THE FEATURES </h2>
        </div>
        {/* features */}
        <section className="relative overflow-hidden bg-gradient-to-b from-black via-gray-900 to-gray-700">
            <div className="relative z-10 mx-auto py-24 px-12 sm:px-18">
            {/* Grid layout for sections */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-18 ">
                {/* First Section */}
                    {features_list.map((feature, index)=>(
                    <FeatureCard    
                        key={index}
                        title = {feature.title}
                        subtitle={feature.subtitle}
                        description={feature.description}
                        link={feature.link}
                    />
                    ))}
                </div>
            </div>
        </section>
        <div className="pt-16 pb-6 relative bg-gray-700">
            <h2 ref = {headingRef0} className={`text-4xl sm:text-6xl text-center md:text-8xl font-extrabold tracking-tight text-emerald-100 relative ${isHeadingVisible0 ? 'animate-fadeSlideUp-teal': 'opacity-0'}`}> ENHANCED WITH STREAM </h2>
        </div>
        {/* STREAM */}
        <section className="relative overflow-hidden bg-gradient-to-b from-gray-700 from-5% via-gray-700/85 via-sky-300/40 to-sky-500/50">
            <div className="relative z-10 mx-auto py-24 px-12 sm:px-18">
            {/* Grid layout for sections */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-18 ">
                {/* First Section */}
                    {stream_list.map((letter, index)=>(
                    <FeatureCard    
                        key={index}
                        title = {letter.title}
                        subtitle={letter.subtitle}
                        description={letter.description}
                        link={letter.link}
                    />
                    ))}
                </div>
            </div>
        </section>

    </>
  );
}
