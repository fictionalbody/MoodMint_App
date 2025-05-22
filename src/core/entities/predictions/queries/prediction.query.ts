import { useEffect, useState } from "react";

import { PredictionTypes } from "..";
import axios from "axios";

const SessionStorageKey = "predictions";

export const usePredictionsQuery = () => {
  const [predictions, setPredictions] = useState<PredictionTypes.Prediction[]>(
    []
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedPredictions = sessionStorage.getItem(SessionStorageKey);

    if (storedPredictions) {
      setPredictions(JSON.parse(storedPredictions));
      setError(null);
    } else {
      const fetchPredictions = async () => {
        try {
          const res = await axios.get("/predictions.json");
          setPredictions(res.data);
          sessionStorage.setItem(SessionStorageKey, JSON.stringify(res.data));
        } catch (err) {
          setError("Failed to fetch predictions. Please try again later.");
          console.error("Error fetching predictions:", err);
        }
      };

      fetchPredictions();
    }
  }, []);

  return { predictions, error };
};
