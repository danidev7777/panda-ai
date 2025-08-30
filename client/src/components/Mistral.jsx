import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { chatCreate, chatArchive } from "../redux/chatSlice.js";
import Markdown from "react-markdown";

const Mistral = () => {
  const dispatch = useDispatch();

  const { chats, loading } = useSelector((state) => state.chats);

  const [mistralInput, setMistralInput] = useState("");
  const [mistralResponse, setMistralResponse] = useState([]);
  const [archived, setArchived] = useState([]);


  useEffect(() => {
  
    setMistralResponse(chats.toReversed())
  }, [chats, loading]);
  // console.log("reversed: ", mistralResponse)

  const handleSubmit = async () => {
    console.log("btn clicked");
    console.log(" btn loading", loading);

    const chat = {
      model: "mistral",
      prompt: mistralInput,
    };
    dispatch(chatCreate(chat));
    setMistralInput("");
  };

  const handleArchive = (e, id) => {
    console.log("handleArchive", e.target.checked, id, archived);
    if (e.target.checked === true) {
      setArchived((previous) => [...previous, id]);
    } else {
      console.log("e.target.checked === false bruh");
      console.log(archived.filter((c) => c != id));
      setArchived(archived.filter((c) => c != id));
    }
  };

  const handleUpdate = () => {
    console.log("archived", archived);
    dispatch(chatArchive(archived));
  };
  return (
    <>
      <div className="flex flex-col gap-2 border-2 border-cyan-600 rounded-lg p-1 h-[80vh] w-[80vw] mx-auto tab-bg">
        <div className="min-h-[100%] max-h-[100%] overflow-y-scroll">
          <div className="p-2">
            {mistralResponse.map((chat) =>
              chat.model === "mistral" 
              && chat.isArchived === false 
              ? (
                <div key={chat.id} className="border-b-1 mx-2">
                  <div className="flex justify-between ">
                    <div className="flex font-semibold">
                      <span className="pr-1 text-cyan-600">Q:</span>
                      <Markdown>{chat.question}</Markdown>
                      <span className="pl-1 ">?</span>
                    </div>
                    <div className="flex gap-2">
                      <label>Archive</label>
                      <input
                        value={archived}
                        onClick={(e) => handleArchive(e, chat.id)}
                        type="checkbox"
                        className=" border  text-gray-900 text-xs rounded-lg focus:ring-cyan-500 border-cyan-500 ring-cyan-500 focus:border-cyan-500 block dark:bg-gray-700 dark:placeholder-gray-400 dark:text-white dark:focus:ring-cyan-500 dark:focus:border-cyan-500"
                      />
                    </div>
                  </div>
                  <div className="flex ml-3">
                    <span className="pr-1 text-cyan-600 font-semibold">A:</span>{" "}
                    <div className=" pb-2  w-full">
                      <Markdown>{chat.answer}</Markdown>
                    </div>
                  </div>
                </div>
              ) : null
            )}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="mt-6 flex justify-between max-w-2xl gap-x-4">
            <input
              className="w-[70vw] min-w-0  rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-cyan-600 sm:text-sm/6  dark:focus:ring-cyan-600 box-shadow"
              type="text"
              value={mistralInput}
              onChange={(e) => setMistralInput(e.target.value)}
            />
            {loading ? (
              <div className="flex text-6xl text-white justify-center items-center">
                <button
                  disabled
                  type="button"
                  className="text-white bg-cyan-700 hover:bg-cyan-800 focus:ring-4 focus:outline-none focus:ring-cyan-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800 inline-flex items-centerr"
                >
                  <svg
                    aria-hidden="true"
                    role="status"
                    className="inline w-4 h-4 me-3 text-white animate-spin"
                    viewBox="0 0 100 101"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                      fill="#E5E7EB"
                    />
                    <path
                      d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                      fill="currentColor"
                    />
                  </svg>
                  Loading...
                </button>
              </div>
            ) : (
              <button
                disabled={mistralInput === ""}
                className="flex items-center rounded-md bg-cyan-500 px-3.5 py-2.5 text-md  text-white shadow-xs hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 cursor-pointer"
                onClick={() => handleSubmit()}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="bi bi-send"
                  viewBox="0 0 16 16"
                >
                  <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z" />
                </svg>{" "}
                <p>Ask</p>
              </button>
            )}{" "}
          </div>
          {mistralResponse.length > 0 ? (
            <button
              className="flex items-center rounded-md bg-cyan-500 px-3.5 py-2 text-md  text-white shadow-xs hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 cursor-pointer"
              onClick={() => handleUpdate()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-archive mr-2"
                viewBox="0 0 16 16"
              >
                <path d="M0 2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1v7.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 1 12.5V5a1 1 0 0 1-1-1zm2 3v7.5A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5V5zm13-3H1v2h14zM5 7.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5" />
              </svg>
              <p>Archive</p>
            </button>
          ):null}
        </div>
      </div>
    </>
  );
};

export default Mistral;
