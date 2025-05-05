"use client";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";
const AOS = ({children}) => {

    useEffect(() => {
        Aos.init({
          duration: 1000, // Animation duration in ms
          easing: "ease-in-out", // Animation easing
          once: false, // Whether animation happens only once
        });
      }, []);

  return (
    <>{children}</>
  )
}

export default AOS
