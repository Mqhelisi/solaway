import React from "react";
import Calculator from "../calculator/Calculator";
import SectionEyebrow from "../components/SectionEyebrow";

export default function Sizing() {
  return (
    <div className="bg-brand-bone min-h-screen">
      <div className="container-wide pt-12 lg:pt-16 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <SectionEyebrow className="justify-center">Sizing tool</SectionEyebrow>
          <h1 className="mt-3 font-display text-display-md font-extrabold tracking-tightest leading-[1.02]">
            Tell us what you want to keep on.
          </h1>
          <p className="mt-4 text-grey-600 text-lg leading-relaxed">
            We'll spec the right inverter, battery bank and array — and email you a branded quote
            you can hold us to.
          </p>
        </div>
        <Calculator />
      </div>
    </div>
  );
}
