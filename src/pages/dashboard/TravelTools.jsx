
import { useState } from "react";
import { Languages, CloudSun } from "lucide-react";

import Weather from "./Weather";
import Translator from "./Translator";

import "./TravelTools.css";

const TravelTools = () => {
  const [activeTab, setActiveTab] = useState("weather");

  return (
    <div className="travel-tools-page">
      <div className="travel-tools-container">

        <div className="travel-tools-heading">
          <span>FIELD UTILITIES</span>
          <h1>Travel Tools</h1>
          <p>
            Essential utilities designed to help you navigate
            local conversations, weather conditions and your journey.
          </p>
        </div>

        <div className="travel-tools-tabs">
          <button
            type="button"
            className={activeTab === "translator" ? "active" : ""}
            onClick={() => setActiveTab("translator")}
          >
            <Languages size={19} />
            TRANSLATOR
          </button>

          <button
            type="button"
            className={activeTab === "weather" ? "active" : ""}
            onClick={() => setActiveTab("weather")}
          >
            <CloudSun size={19} />
            WEATHER
          </button>
        </div>

        <div className="travel-tools-content">
          {activeTab === "weather" ? <Weather /> : <Translator />}
        </div>

      </div>
    </div>
  );
};

export default TravelTools;
