"use client";

import { useRef } from "react";

export default function Home() {
  const inputRef = useRef<HTMLInputElement>(null);
  const chatWindowRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = () => {
    const input = inputRef.current;
    const chatWindow = chatWindowRef.current;

    if (!input || !chatWindow || !input.value.trim()) return;

    // Create new user message div
    const userMsgDiv = document.createElement("div");
    userMsgDiv.className =
      "user-msg m-2 px-4 py-2 bg-neutral-600 max-w-fit rounded-xl ml-auto";
    userMsgDiv.textContent = input.value;

    // Append to chat window
    chatWindow.appendChild(userMsgDiv);

    // Clear input
    input.value = "";

    // Scroll to bottom
    chatWindow.scrollTop = chatWindow.scrollHeight;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="bg-neutral-900 h-screen w-screen flex justify-center">
      <div className=" h-screen w-4xl p-6">
        {/* //chat-section */}
        <div
          ref={chatWindowRef}
          className="chat-window h-[90%] mb-2 overflow-y-auto"
        >
          {/* <div className="user-msg m-2 px-4 py-2 bg-neutral-600 max-w-fit rounded-xl ml-auto">
            How are you?
          </div> */}

          {/* <div className="assistant-msg m-2 px-4 py-2 text-lg max-w-fit">
            I'm fine what about you?
          </div> */}
        </div>

        {/* // prompt section */}
        <div className="bg-neutral-600 h-[10%] flex justify-between items-center p-1 rounded-full">
          <input
            ref={inputRef}
            type="text"
            onKeyDown={handleKeyDown}
            className="w-full h-full p-2 text-xl outline-0 bg-transparent text-white"
          />
          <button
            onClick={handleSendMessage}
            className="bg-white text-black px-6 py-2 m-4 rounded-full hover:bg-gray-200"
          >
            Ask
          </button>
        </div>
      </div>
    </div>
  );
}
