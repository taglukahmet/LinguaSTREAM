import { useEffect, useState, useRef } from "react";

export function useScrollAnimation(options?: IntersectionObserverInit){

    const elementRef = useRef<HTMLDivElement>(null);

    const [isVisible, setIsVisible] = useState(false);

    useEffect(()=>{
        const observer = new IntersectionObserver((entries)=>{
            const [entry] = entries;
            if (entry.isIntersecting){
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        }, options);

        if(elementRef.current){
            observer.observe(elementRef.current);
        }

        return() => {
            if (elementRef.current){
                observer.unobserve(elementRef.current);
            }
        };
    }, [options]);

    return[elementRef, isVisible] as const;


}








