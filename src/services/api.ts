import axios from "axios";
import type { PrayerTimes } from "../types";

export const getPrayerTimes = async (city: string): Promise<PrayerTimes> => {
  try {
    const res = await axios.get(
      `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Iran&method=8`
    );
    return res.data.data.timings;
  } catch {
    return {};
  }
};