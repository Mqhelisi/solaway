import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";
import StageSystemType from "./StageSystemType";
import StagePresets from "./StagePresets";
import RecommendationModal from "./RecommendationModal";
import { Calculator as CalcAPI, Quotes } from "../api/client";
import Button from "../components/Button";

const STAGES = ["systemType", "loads"];

export default function Calculator() {
  const navigate = useNavigate();
  const [stage, setStage] = useState("systemType");
  const [systemType, setSystemType] = useState("hybrid");
  const [loads, setLoads] = useState([]);
  const [backupHours, setBackupHours] = useState(10);
  const [concurrency, setConcurrency] = useState("mixed");

  const [previewing, setPreviewing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [preview, setPreview] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const stageIdx = STAGES.indexOf(stage);

  const fetchPreview = async () => {
    setPreviewing(true);
    try {
      const res = await CalcAPI.preview({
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
      setPreview(res);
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
      const res = await Quotes.create({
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
      });
      toast.success("Quote on its way to your inbox.");
      navigate(`/quote/${res.quote.quote_number}`);
    } catch (e) {
      toast.error(e.message || "Something went wrong. Try again?");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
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

      {/* Stage content */}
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
              onNext={() => setStage("loads")}
            />
          </motion.div>
        )}
        {stage === "loads" && (
          <motion.div
            key="loads"
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -24, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              onClick={() => setStage("systemType")}
              className="text-sm text-grey-500 hover:text-brand-black inline-flex items-center gap-1 mb-3"
            >
              <ArrowLeft size={14} /> Back
            </button>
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
