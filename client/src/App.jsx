import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { chatAll } from "./redux/chatSlice.js";
import Mistral from "./components/Mistral";
import Deepseek from "./components/Deepseek";
import Gemma from "./components/Gemma";
import Home from "./components/Home.jsx";
import logo from "../public/vite.svg";
import Logo from "./components/Logo.jsx";

function App() {
  const dispatch = useDispatch();
  const { chats, loading } = useSelector((state) => state.chats);
  const [model, setModel] = useState(sessionStorage.getItem("model"));
  const [showHome, setShowHome] = useState(true);
  const [showMistralTab, setShowMistralTab] = useState(
    model === "mistral" ? true : false
  );
  const [showDeepseekTab, setShowDeepseekTab] = useState(
    model === "deepseek-r1" ? true : false
  );
  const [showGemmaTab, setShowGemmaTab] = useState(
    model === "gemma2" ? true : false
  );

  useEffect(() => {
    dispatch(chatAll());

    console.log("showHome", showHome)
  }, []);

  return (
    <div className="bg-zinc-950 h-screen text-white">

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }} // Starting state
        animate={{ opacity: 1, scale: 1 }} // Animated state
        transition={{
          duration: 2, // Overall animation length
          ease: "easeOut", // Smooth deceleration at the end
          delay: 0.3, // Short pause before starting
          type: "spring",
          stiffness: 80,
          damping: 30, // Make the bounce a bit more controlled
        }}
        className=" pt-4 pl-4"
      >
        <Logo />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }} // Starting state
        animate={{ opacity: 1, scale: 1 }} // Animated state
        transition={{
          duration: 1, // Overall animation length
          ease: "easeIn", // Smooth deceleration at the end
          delay: 0.2, // Short pause before starting
          type: "spring",
          stiffness: 80,
          damping: 30, // Make the bounce a bit more controlled
        }}
        className=" pt-4 pl-4"
      >
        {" "}
        <img
          src={logo}
          className={`absolute w-30 ml-4 mt-2 mb-2  ${
            loading ? "animate-bounce " : null
          }`}
        />
      </motion.div>

      <div className=" w-[80vw] flex mx-auto mb-2 bg-zinc-950">
        <ul className="flex flex-wrap text-sm font-medium text-center Ubuntu">
          <li className="me-2">
            <button
              disabled={loading}
              onClick={() => {
                setShowMistralTab(!showMistralTab);
                setShowDeepseekTab(false);
                setShowGemmaTab(false);
                setShowHome(false)
                sessionStorage.setItem("model", "mistral");
              }}
              className={`${
                showMistralTab
                  ? "text-cyan-600"
                  : "text-gray-500 dark:text-gray-500"
              } hover:text-[#646cff] inline-block text-lg p-4 border-b-2 rounded-t-lg tracking-widest`}
            >
              Mistral
            </button>
          </li>
          <li className="me-2" role="presentation">
            <button
              disabled={loading}
              onClick={() => {
                setShowMistralTab(false);
                setShowDeepseekTab(!showDeepseekTab);
                setShowGemmaTab(false);
                setShowHome(false)
                sessionStorage.setItem("model", "deepseek-r1");
              }}
              className={`${
                showDeepseekTab
                  ? "text-cyan-600"
                  : "text-gray-500 dark:text-gray-500"
              } hover:text-[#646cff] inline-block text-lg p-4 border-b-2 rounded-t-lg tracking-widest`}
            >
              Deepseek
            </button>
          </li>
          <li className="me-2" role="presentation">
            <button
              disabled={loading}
              onClick={() => {
                setShowMistralTab(false);
                setShowDeepseekTab(false);
                setShowGemmaTab(!showGemmaTab);
                setShowHome(false)
                sessionStorage.setItem("model", "gemma2");
              }}
              className={`${
                showGemmaTab
                  ? "text-cyan-600"
                  : "text-gray-500 dark:text-gray-500"
              } hover:text-[#646cff] inline-block text-lg p-4 border-b-2 rounded-t-lg tracking-widest`}
            >
              Gemma
            </button>
          </li>
        </ul>
      </div>
      {/* <div> */}
      
      {showHome && <Home />}
      {showMistralTab && <Mistral />}
      {showDeepseekTab && <Deepseek />}
      {showGemmaTab && <Gemma />}
      {/* </div> */}
    </div>
  );
}

export default App;
