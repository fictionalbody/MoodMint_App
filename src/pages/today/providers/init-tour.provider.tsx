import { Tour, TourProps } from "antd";
import { createContext, useCallback, useEffect, useState } from "react";

import { createUseStyles } from "react-jss";

type TourStatus = "idle" | "ready" | "finished";
type StepKey = "mood" | "thought";
const initialSteps: Record<StepKey, string | null> = {
  mood: null,
  thought: null,
};

interface IntitTourContextType {
  addStep: (key: StepKey, id: string) => void;
}

export const IntitTourContext = createContext<IntitTourContextType | undefined>(
  undefined
);

export const useStyles = createUseStyles((theme) => ({
  tour: {
    padding: 10,
  },
}));

const LOCAL_STORAGE_KEY = "isCompleatedTour";

export const IntitTourProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const classes = useStyles();
  const [stepsMap, setStepsMap] = useState(initialSteps);
  const [tourStatus, setTourStatus] = useState<TourStatus>("idle");
  const [steps, setSteps] = useState<TourProps["steps"]>([]);

  useEffect(() => {
    const stepsEntries = Object.entries(stepsMap);
    const allReady = stepsEntries.every(([, val]) => val);
    const localFlag = JSON.parse(
      localStorage.getItem(LOCAL_STORAGE_KEY) || "false"
    );
    if (!localFlag && allReady && tourStatus === "idle") {
      setSteps([
        {
          title: "Welcome!",
          description:
            "Glad to have you here 🎉 Let's take a quick tour so you can get the most out of the app.",
        },
        {
          title: "Mood Tracker",
          description:
            "This section lets you track your current mood. Choose how you feel by selecting one of the emoji icons.",
          target: () =>
            document.getElementById(stepsMap.mood as string) as HTMLElement,
        },
        {
          title: "Thoughts",
          description:
            "This section is for capturing your thoughts. You can add a new one by clicking the '+' button below.",
          target: () =>
            document.getElementById(stepsMap.thought as string) as HTMLElement,
          placement: "top",
        },
      ]);
      setTourStatus("ready");
    }
  }, [stepsMap, tourStatus]);

  const addStep = useCallback(
    (key: StepKey, id: string) => {
      setStepsMap((prev) => {
        if (prev[key] === id) return prev;
        return { ...prev, [key]: id };
      });
    },
    [setStepsMap]
  );

  const onCloseTour = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, "true");
    setTourStatus("finished");
  };

  const open = tourStatus === "ready";
  return (
    <IntitTourContext.Provider value={{ addStep }}>
      {children}
      <Tour
        open={open}
        onClose={onCloseTour}
        onFinish={onCloseTour}
        steps={steps}
        prefixCls={classes.tour}
      />
    </IntitTourContext.Provider>
  );
};
