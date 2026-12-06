import { useState } from "react";

import "react-chat-elements/dist/main.css"
import { Button, Input, MessageList } from "react-chat-elements";

// @chatscope/chat-ui-kit-react - reading another doc...

import SendIcon from '@mui/icons-material/Send';

import { Dot } from "../DotAnimation";
import { ChatBotWidgetStyle } from "@components/styles";

import requestChatReply from "@hooks/useChatBot";

import classNames from "classnames/bind";
const cx = classNames.bind(ChatBotWidgetStyle);

/**
 * @param {number} id
 * @param {"left" | "right"} position
 * @param {string} text
 * @returns {Extract<import("react-chat-elements").MessageType, { type: "text" }>}
 */
function createMessage(id, position, text) {
  return {
    id,
    position,
    text,
    type: "text",
    title: "",
    titleColor: "",
    // The library renders these only when supplied. This chat has no timestamps or delivery status.
    date: undefined,
    status: undefined,
    focus: false,
    forwarded: false,
    replyButton: false,
    removeButton: false,
    notch: true,
    retracted: false,
  };
}

export default function ChatBot() {
  const [isReplying, setIsReplying] = useState(false)

  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState(() => [
    createMessage(0, "left", "Hi 👋 How can I assist you?"),
  ]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsReplying(true);
    const question = inputValue;
    setMessages((current) => [...current, createMessage(current.length, "right", question)]);
    setInputValue('');

    try {
      const reply = await requestChatReply(question);
      if (reply !== undefined) {
        setMessages((current) => [...current, createMessage(current.length, "left", reply)]);
      }
    } finally {
      setIsReplying(false);
    }
  }

  return (
    <div className={cx(["chatBotFrame", "ml-auto w-[88%] bg-white rounded-xl"])}>
      <div className={cx(["eveBotTitle", "flex items-center justify-center p-3 rounded-ss-xl rounded-se-xl bg-black text-xl text-cyan-300 font-semibold border border-solid border-cyan-300 border-b-0"])}>EveBot</div>
      <MessageList
        className={cx(['msgList', 'message-list pl-1 pr-1 h-72 rounded-xl overflow-y-auto'])}
        referance={null}
        lockable={false}
        toBottomHeight={'100%'}
        dataSource={messages}
      />
      {isReplying ? (
        <div className="p-1 pl-2 flex gap-1 items-end text-[darkcyan]">
          <p className="text-[1.2rem]">Eve is replying</p>
          <Dot className="text-4xl">.</Dot>
          <Dot className="text-4xl">.</Dot>
          <Dot className="text-4xl">.</Dot>
        </div>
      ) : (
        <form
          className="flex gap-1 p-1 border-t border-t-gray-300 border-solid rounded-es-xl rounded-ee-xl"
          onSubmit={handleSubmit}
        >
          <div className="w-full">
            <Input
              inputStyle={{ height: '2.55rem' }}
              maxHeight={200}
              placeholder="Type here..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </div>
          <Button
            className="rounded-xl !bg-white"
            title="Send"
            icon={{
              component: <SendIcon fontSize="small" sx={{ color: 'black', '&:hover': { color: 'darkcyan' } }} />
            }}
            type="submit"
          />
        </form>

      )}
    </div>
  )
}
