import React, { useState } from "react";
import Counter from "./Counter";
import Toggletheme from "./Toggletheme";
import Displaylist from "./Displaylist";
import FormPage from "./FormPage";
import Parent from "./components/Parent";
import Child from "./components/Child";
import ConditionalDisableButton from "./ConditionalDisableButton";
import UseEffectHools from "./UseEffectHools";
import CleanUpinUseEffect from "./CleanUpinUseEffect";
import Timer from "./Timer";
import SearchFilter from "./SearchFilter";
import Pagination from "./Pagination";
import Modal from "./Modal";
import Todo from "./Todo";
import LoginUI from "./LoginUI";
import Crud from "./Crud";
import RoleBasedUI from "./RoleBasedUI";

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`min-h-screen p-6 transition-all
        ${
          isDarkMode
            ? "bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b] text-white"
            : "bg-gradient-to-br from-[#e0f2fe] via-[#f8fafc] to-[#eef2ff] text-black"
        }`}
    >
      {/* Glass Container */}
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div className="rounded-3xl bg-white/20 backdrop-blur-xl 
                        border border-white/30 shadow-xl p-6">
          <h1 className="text-3xl font-semibold tracking-wide">
            ⚡ React Practice Dashboard
          </h1>
          <p className="text-sm opacity-70 mt-1">
            Liquid Glass UI Components
          </p>
        </div>

        {/* Glass Sections */}
        <Section><Counter isDarkMode={isDarkMode} /></Section>
        <Section><Toggletheme isDarkMode={isDarkMode} toggleTheme={() => setIsDarkMode(!isDarkMode)} /></Section>
        <Section><Displaylist /></Section>
        <Section><FormPage /></Section>
        <Section><Parent /></Section>
        <Section><Child /></Section>
        <Section><ConditionalDisableButton /></Section>
        <Section><UseEffectHools /></Section>
        <Section><CleanUpinUseEffect /></Section>
        <Section><Timer /></Section>
        <Section><SearchFilter /></Section>
        <Section><Pagination /></Section>

        {/* Modal Trigger */}
        <div className="flex justify-center">
          <button
            onClick={() => setOpen(true)}
            className="px-6 py-3 rounded-xl 
                       bg-white/20 backdrop-blur-md 
                       border border-white/30 
                       text-white hover:bg-white/30 
                       transition"
          >
            Open Modal
          </button>
        </div>

        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Reusable Modal"
        >
          <p>This modal can be reused anywhere.</p>
        </Modal>

        <Section><Todo /></Section>
        <Section><LoginUI /></Section>
        <Section><Crud /></Section>
        <Section><RoleBasedUI /></Section>

      </div>
    </div>
  );
};

/* Reusable Glass Section Wrapper */
const Section = ({ children }) => (
  <div className="rounded-3xl bg-white/15 backdrop-blur-xl 
                  border border-white/20 shadow-xl p-6">
    {children}
  </div>
);

export default App;
