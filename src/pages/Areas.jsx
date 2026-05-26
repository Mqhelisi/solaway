import React from "react";
import SectionEyebrow from "../components/SectionEyebrow";
import { MapPin } from "lucide-react";

const SUBURBS = [
  "Hillside", "Khumalo", "Riverside", "Bradfield", "Suburbs", "Burnside",
  "Selborne Park", "Ilanda", "Famona", "Matsheumhlope", "Parklands",
  "Greenhill", "Woodville", "Mahatshula", "Northend", "Trenance",
  "Greystone Park", "Westgate",
];

const REGIONS = ["Esigodini", "Plumtree", "Kezi", "Gwanda", "Inyathi", "Filabusi"];

export default function Areas() {
  return (
    <div className="bg-brand-bone min-h-screen">
      <div className="container-wide py-16 lg:py-24">
        <SectionEyebrow>Where we install</SectionEyebrow>
        <h1 className="mt-3 font-display text-display-md font-extrabold tracking-tightest leading-[1.02]">
          Bulawayo & across Matabeleland.
        </h1>
        <p className="mt-4 text-grey-700 max-w-2xl text-lg leading-relaxed">
          We install across the city and most of the surrounding region.
          Outside this list? Get in touch — we travel for larger systems.
        </p>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-lg font-bold mb-4">Bulawayo suburbs</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SUBURBS.map((s) => (
                <div key={s} className="flex items-center gap-2 text-sm bg-white border border-grey-200 rounded-xl px-3 py-2.5">
                  <MapPin size={14} className="text-brand-orange shrink-0" />
                  {s}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold mb-4">Wider region</h2>
            <div className="grid grid-cols-2 gap-2">
              {REGIONS.map((s) => (
                <div key={s} className="flex items-center gap-2 text-sm bg-white border border-grey-200 rounded-xl px-3 py-2.5">
                  <MapPin size={14} className="text-brand-orange shrink-0" />
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
