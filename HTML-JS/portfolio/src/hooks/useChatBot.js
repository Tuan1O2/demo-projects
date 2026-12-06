import { fetchGeminiMsg } from "@services/apiRequests";

/** @param {string} question */
export default async function requestChatReply(question) {
  const response = await fetchGeminiMsg({ prompt: question });
  if (typeof response?.data === "string") {
    return response.data;
  }
}
