import PageVisit from "../models/PageVisit.js";

const COUNTER_ID = "66bee10bd36baf103aa92a0e";
const COUNTER_SORT = { _id: /** @type {const} */ (1) };

/** @param {import("mongoose").UpdateQuery<{pageVisit: number}>} update */
async function updateVisitCounter(update) {
  const counter = await PageVisit.findOneAndUpdate({}, update, {
    new: true,
    sort: COUNTER_SORT,
  });
  if (counter) return { counter, created: false };

  // Use the unique _id if the collection is empty, including concurrent first visits.
  const result = await PageVisit.findByIdAndUpdate(COUNTER_ID, update, {
    new: true,
    upsert: true,
    includeResultMetadata: true,
  });
  return { counter: result.value, created: !result.lastErrorObject?.updatedExisting };
}

const pageVisitController = {
  addPageVisit: async (req, res) => {
    const { pageVisit } = req.body;

    if (!pageVisit)
      return res
        .status(400)
        .json({ success: false, message: "Missing this pageVisit" });

    try {
      const { counter, created } = await updateVisitCounter({ $set: { pageVisit } });
      return res.status(created ? 201 : 200).json({
        message: created ? "Created successfully" : "Updated successfully",
        data: counter,
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({ message: "Error!" });
    }
  },

  incrementPageVisit: async (req, res) => {
    try {
      const { counter } = await updateVisitCounter({ $inc: { pageVisit: 1 } });
      return res.status(200).json(counter.pageVisit);
    } catch (error) {
      console.error("Error incrementing page visits:", error);
      return res.status(500).json({ message: "Error!" });
    }
  },

  getPageVisit: async (req, res) => {
    try {
      const counter = await PageVisit.findOne().sort(COUNTER_SORT);
      res.status(200).json(counter?.pageVisit ?? 0);
    } catch (error) {
      res.status(500).json(error);
    }
  },
};

export default pageVisitController;
