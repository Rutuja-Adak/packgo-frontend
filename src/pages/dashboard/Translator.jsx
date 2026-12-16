
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import {
  Languages,
  ArrowLeftRight,
  Copy,
  Trash2,
  Volume2,
  MessageSquareText,
} from "lucide-react";
import "./Translator.css";

const API = "http://localhost:5000/api";

const Translator = () => {
  const { token } = useAuth();

  const [languages, setLanguages] = useState([]);
  const [sourceLanguage, setSourceLanguage] = useState("en");
  const [targetLanguage, setTargetLanguage] = useState("hi");
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await axios.get(`${API}/translator/languages`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setLanguages(response.data.languages || []);
      } catch (err) {
        setError("Unable to load languages. Please refresh the page.");
      }
    };

    if (token) fetchLanguages();
  }, [token]);

  const handleSwapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setInputText(translatedText);
    setTranslatedText(inputText);
    setError("");
  };

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      setError("Please enter some text to translate.");
      return;
    }

    if (sourceLanguage === targetLanguage) {
      setError("Please select two different languages.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setTranslatedText("");

      const response = await axios.post(
        `${API}/translator/translate`,
        {
          text: inputText,
          sourceLanguage,
          targetLanguage,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTranslatedText(response.data.translatedText || "");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Translation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(translatedText);
    } catch {
      setError("Unable to copy text. Please copy it manually.");
    }
  };

  const handleClear = () => {
    setInputText("");
    setTranslatedText("");
    setError("");
  };

  
const handleSpeak = (text, language) => {
  if (!text.trim()) return;

  if (!("speechSynthesis" in window)) {
    setError("Your browser does not support text-to-speech.");
    return;
  }

  window.speechSynthesis.cancel();

  const languageLocales = {
    en: "en-IN",
    hi: "hi-IN",
    mr: "mr-IN",
    gu: "gu-IN",
    bn: "bn-IN",
    ta: "ta-IN",
    te: "te-IN",
    kn: "kn-IN",
    ml: "ml-IN",
    fr: "fr-FR",
    es: "es-ES",
    de: "de-DE",
    it: "it-IT",
    ja: "ja-JP",
    ko: "ko-KR",
    zh: "zh-CN",
    ar: "ar-SA",
    pt: "pt-PT",
    ru: "ru-RU",
  };

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.lang = languageLocales[language] || language;
  utterance.rate = 0.85;
  utterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices();

  const matchingVoice = voices.find(
    (voice) =>
      voice.lang.toLowerCase() === utterance.lang.toLowerCase()
  ) || voices.find(
    (voice) =>
      voice.lang.toLowerCase().startsWith(language.toLowerCase())
  );

  if (matchingVoice) {
    utterance.voice = matchingVoice;
  }

  utterance.onerror = (event) => {
    console.error("Speech error:", event.error);
    setError("Unable to play this language. Check your installed browser voices.");
  };

  window.speechSynthesis.speak(utterance);
};

  return (
    <div className="translator-page">
      <div className="translator-container">
        <div className="translator-heading">
          <div className="translator-heading-icon">
            <Languages size={28} />
          </div>

          <div>
            <h1>Travel Translator</h1>
            <p>
              Break language barriers and communicate confidently
              wherever your journey takes you.
            </p>
          </div>
        </div>

        <div className="translator-card">
          <div className="translator-language-bar">
            <div className="language-select-group">
              <label>Translate from</label>
              <select
                value={sourceLanguage}
                onChange={(e) => setSourceLanguage(e.target.value)}
              >
                {languages.map((language) => (
                  <option key={language.code} value={language.code}>
                    {language.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              className="swap-language-button"
              type="button"
              onClick={handleSwapLanguages}
              title="Swap languages"
            >
              <ArrowLeftRight size={20} />
            </button>

            <div className="language-select-group">
              <label>Translate to</label>
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
              >
                {languages.map((language) => (
                  <option key={language.code} value={language.code}>
                    {language.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="translator-text-grid">
            <div className="translator-text-box">
              <div className="translator-text-header">
                <span>Your text</span>
                <span>{inputText.length} characters</span>
              </div>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter text here..."
                maxLength={5000}
              />

              <div className="translator-text-actions">
                <button
                  type="button"
                  onClick={() => handleSpeak(inputText, sourceLanguage)}
                  disabled={!inputText.trim()}
                  title="Listen"
                >
                  <Volume2 size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  title="Clear text"
                >
                  <Trash2 size={18} />
                  Clear
                </button>
              </div>
            </div>

            <div className="translator-text-box translated-box">
              <div className="translator-text-header">
                <span>Translation</span>
                <span>
                  {translatedText.length} characters
                </span>
              </div>

              <textarea
                value={translatedText}
                readOnly
                placeholder="Your translated text will appear here..."
              />

              <div className="translator-text-actions">
                <button
                  type="button"
                  onClick={() =>
                    handleSpeak(translatedText, targetLanguage)
                  }
                  disabled={!translatedText}
                  title="Listen"
                >
                  <Volume2 size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!translatedText}
                  title="Copy translation"
                >
                  <Copy size={18} />
                  Copy
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="translator-error">
              {error}
            </div>
          )}

          <button
            className="translate-button"
            type="button"
            onClick={handleTranslate}
            disabled={loading || !inputText.trim()}
          >
            <MessageSquareText size={19} />
            {loading ? "Translating..." : "Translate Text"}
          </button>
        </div>

        <div className="translator-tip">
          <Languages size={22} />
          <p>
            <strong>Travel tip:</strong> Translate useful phrases
            before visiting a new destination to communicate more
            comfortably with local people.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Translator;
