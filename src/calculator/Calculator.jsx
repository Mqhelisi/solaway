import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";
import cx from "clsx";
import StageSystemType from "./StageSystemType";
import StagePresets from "./StagePresets";
import StageIndustrial from "./StageIndustrial";
import RecommendationModal from "./RecommendationModal";
import { api, Quotes } from "../api/client";
import { Calculator as CalcAPI } from "../api/client";

const STAGES = ["systemType", "details"];

export default function Calculator() {
  const navigate = useNavigate();
  const [stage, setStage] = useState("systemType");
  const [systemType, setSystemType] = useState("hybrid");

  // Residential state
  const [loads, setLoads] = useState([]);
  const [backupHours, setBackupHours] = useState(10);
  const [concurrency, setConcurrency] = useState("mixed");

  // Industrial state
  const [siteType, setSiteType] = useState("gold_mine");
  const [totalLoadKw, setTotalLoadKw] = useState(250);
  const [operatingHours, setOperatingHours] = useState(24);
  const [peakFactor, setPeakFactor] = useState(1.3);
  const [industrialBackupHours, setIndustrialBackupHours] = useState(4);
  const [panelWattage, setPanelWattage] = useState(600);

  const [previewing, setPreviewing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [preview, setPreview] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const isIndustrial = systemType === "industrial";
  const stageIdx = STAGES.indexOf(stage);

  const fetchPreview = async () => {
    setPreviewing(true);
    try {
      let res;
      if (isIndustrial) {
        res = await api.post("/api/calculator/preview-industrial", {
          site_type: siteType,
          total_load_kw: parseFloat(totalLoadKw) || 0,
          operating_hours_per_day: operatingHours,
          peak_factor: peakFactor,
          backup_hours: industrialBackupHours,
          panel_wattage: panelWattage,
        });
      } else {
        res = await CalcAPI.preview({
          system_type: systemType,
          backup_hours: backupHours,
          concurrency,
          loads: loads.map((l) => ({
            name: l.device_name,
            watts: l.watts,
            hours_per_day: l.hours_per_day,
            duty_cycle: l.duty_cycle ?? 1.0,
          })),
        });
      }
      setPreview({ ...res, mode: isIndustrial ? "industrial" : "residential" });
      setModalOpen(true);
    } catch (e) {
      toast.error(e.message || "Couldn't size your system. Please try again.");
    } finally {
      setPreviewing(false);
    }
  };

  const handleSubmit = async (customer) => {
    setSubmitting(true);
    try {
      const payload = isIndustrial
        ? {
            source: "industrial",
            site_type: siteType,
            total_load_kw: parseFloat(totalLoadKw) || 0,
            operating_hours_per_day: operatingHours,
            peak_factor: peakFactor,
            backup_hours: industrialBackupHours,
            panel_wattage: panelWattage,
            customer,
          }
        : {
            source: "calculator",
            system_type: systemType,
            backup_hours: backupHours,
            concurrency,
            loads: loads.map((l) => ({
              name: l.device_name,
              watts: l.watts,
              hours_per_day: l.hours_per_day,
              duty_cycle: l.duty_cycle ?? 1.0,
            })),
            customer,
          };
      const res = await Quotes.create(payload);
      toast.success("Quote on its way to your inbox.");
      navigate(`/quote/${res.quote.quote_number}`);
    } catch (e) {
      toast.error(e.message || "Something went wrong. Try again?");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={cx(
        "mx-auto transition-all",
        isIndustrial ? "max-w-5xl" : "max-w-3xl"
      )}
    >
      {/* Stage indicator */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {STAGES.map((s, i) => (
          <span
            key={s}
            className={
              "h-1.5 rounded-full transition-all " +
              (i <= stageIdx ? "w-8 bg-brand-orange" : "w-3 bg-grey-200")
            }
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {stage === "systemType" && (
          <motion.div
            key="system"
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -24, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-display-sm font-extrabold tracking-tightest mb-2">
              What kind of system do you need?
            </h2>
            <p className="text-grey-600 mb-7">
              Don't worry — you can change this later.
            </p>
            <StageSystemType
              value={systemType}
              onChange={setSystemType}
              onNext={() => setStage("details")}
            />
          </motion.div>
        )}
        {stage === "details" && !isIndustrial && (
          <motion.div
            key="residential"
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -24, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <BackButton onClick={() => setStage("systemType")} />
            <h2 className="text-display-sm font-extrabold tracking-tightest mb-2">
              What needs to stay on?
            </h2>
            <p className="text-grey-600 mb-7">
              We'll size the right system based on what you list here.
            </p>
            <StagePresets
              systemType={systemType}
              loads={loads}
              setLoads={setLoads}
              backupHours={backupHours}
              setBackupHours={setBackupHours}
              concurrency={concurrency}
              setConcurrency={setConcurrency}
              onSubmit={fetchPreview}
              submitting={previewing}
            />
          </motion.div>
        )}
        {stage === "details" && isIndustrial && (
          <motion.div
            key="industrial"
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -24, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <BackButton onClick={() => setStage("systemType")} />
            <h2 className="text-display-sm font-extrabold tracking-tightest mb-2">
              Tell us about your site.
            </h2>
            <p className="text-grey-600 mb-7">
              We'll spec a containerised microgrid + solar farm tailored to your
              load profile.
            </p>
            <StageIndustrial
              siteType={siteType}
              setSiteType={setSiteType}
              totalLoadKw={totalLoadKw}
              setTotalLoadKw={setTotalLoadKw}
              operatingHours={operatingHours}
              setOperatingHours={setOperatingHours}
              peakFactor={peakFactor}
              setPeakFactor={setPeakFactor}
              backupHours={industrialBackupHours}
              setBackupHours={setIndustrialBackupHours}
              panelWattage={panelWattage}
              setPanelWattage={setPanelWattage}
              onSubmit={fetchPreview}
              submitting={previewing}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <RecommendationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        preview={preview}
        onSubmit={handleSubmit}
        onEditLoads={() => setModalOpen(false)}
        submitting={submitting}
      />
    </div>
  );
}

function BackButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-sm text-grey-500 hover:text-brand-black inline-flex items-center gap-1 mb-3"
    >
      <ArrowLeft size={14} /> Back
    </button>
  );
}
