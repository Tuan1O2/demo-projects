import axios from "axios";
import { API_URL } from "@constants/url";

const visitUrl = `${API_URL}/api/pageVisit`;
// Render may have to start the server before it can respond to the first visit.
const visitRequestOptions = { timeout: 75_000 };

function validateVisitCount(count) {
  if (!Number.isSafeInteger(count) || count < 0) {
    throw new Error("Invalid page visit count");
  }
  return count;
}

export const recordPageVisit = async () => {
  try {
    const { data } = await axios.post(`${visitUrl}/increment`, undefined, visitRequestOptions);
    return validateVisitCount(data);
  } catch (error) {
    // Only fall back when the deployed server does not have the new endpoint.
    if (!axios.isAxiosError(error) || error.response?.status !== 404) throw error;

    const { data: count } = await axios.get(`${visitUrl}/getPageVisit`, visitRequestOptions);
    const pageVisit = validateVisitCount(count) + 1;
    const { data } = await axios.post(`${visitUrl}/addPageVisit`, { pageVisit }, visitRequestOptions);
    return validateVisitCount(data?.data?.pageVisit);
  }
};

export const fetchGeminiMsg = async (prompt) => {
  try {
    const res = await axios.post(`${API_URL}/api/chatBot/Gemini2.0Flash`, prompt);
    return res.data;
  } catch (error) {
    console.error("Error fetching Gemini 2.0 Flash", error);
  }
}
