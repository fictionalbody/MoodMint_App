import { useEffect, useState } from "react";

import { AssessmentTypes } from "@/core/entities/assessments";
import { useAssessments } from "./assessments.hook";

export const useAssessmentById = (id: string) => {
  const { assessments, error: assessmentsError } = useAssessments();
  const [assessment, setAssessment] =
    useState<AssessmentTypes.Assessment | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (assessmentsError) {
      setError(assessmentsError);
      return;
    }

    const foundAssessment = assessments.find((item) => item.id === id);

    if (foundAssessment) {
      setAssessment(foundAssessment);
    } else if (assessments.length > 0) {
      setError("Assessment not found.");
    }
  }, [assessments, assessmentsError, id]);

  return { assessment, error };
};
