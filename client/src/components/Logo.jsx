import { useSprings, animated } from '@react-spring/web';
import { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from "react-redux";

import { chatCreate, chatArchive } from "../redux/chatSlice.js";


const Logo = () => {
  const { chats, loading } = useSelector((state) => state.chats);
  return (
    <div className={`absolute -ml-34 mt-96 text-shadow-md shadow-cyan-400 dark:text-shadow-md dark:shadow-cyan-400 text-8xl font-bold tracking-widest t-shad ${loading?"animate-pulse t-shad-blur":null} Ubuntu rotate-272`}>PandaAI</div>
  )
}

export default Logo