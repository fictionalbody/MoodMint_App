import { useEffect, useState } from "react";

import { AssessmentTypes } from "@/core/entities/assessments";
import axios from "axios";

const SessionStorageKey = "assessments";

export const useAssessments = () => {
  const [assessments, setAssessments] = useState<AssessmentTypes.Assessment[]>(
    []
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedAssessments = sessionStorage.getItem(SessionStorageKey);

    if (storedAssessments) {
      setAssessments(JSON.parse(storedAssessments));
    } else {
      const fetchAssessments = async () => {
        try {
          const res = await axios.get("/assessments/store.json");
          setAssessments(res.data);
          sessionStorage.setItem(SessionStorageKey, JSON.stringify(res.data));
        } catch (err) {
          setError("Failed to fetch assessments. Please try again later.");
          console.error("Error fetching assessments:", err);
        }
      };

      fetchAssessments();
    }
  }, []);

  return { assessments, error };
};
