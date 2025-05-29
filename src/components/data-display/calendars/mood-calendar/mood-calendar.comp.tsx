import { Calendar, CalendarProps, Flex, Typography, message } from "antd";
import { ImprintIcon, ImprintStrokeIcon } from "@/icons";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import dayjs, { Dayjs } from "dayjs";
import { useMemo, useState } from "react";

import { MOOD_LOOPBACK_CONFIG } from "@/configs";
import { MoodCalendarSkeleton } from "./mood-calendar-skeleton.comp";
import { MoodDto } from "@/generated-base-api/data-contracts";
import { TMoodAliases } from "@/core/entities/mood/types";
import { generalStores } from "@/core/shared/general";
import { moodsQueries } from "@/core/entities/mood";
import { useStyles } from "./mood-calendar.comp.styles";

const { Title } = Typography;
const CalendarHeader: CalendarProps<Dayjs>["headerRender"] = ({
  value,
  onChange,
}) => {
  const classes = useStyles();
  const current = value.clone();

  const prevMonth = () => {
    const newValue = current.subtract(1, "month");
    onChange(newValue);
  };

  const nextMonth = () => {
    const newValue = current.add(1, "month");
    onChange(newValue);
  };

  const formattedDate = value.format("MMMM YYYY");
  const capitalized =
    formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <Flex
      className={classes.calendarHeader}
      justify="center"
      align="center"
      gap="small"
    >
      <LeftOutlined
        className={classes.calendarHeaderArrow}
        onClick={prevMonth}
      />
      <Title className={classes.calendarHeaderTitle} level={5}>
        {capitalized}
      </Title>
      <RightOutlined
        className={classes.calendarHeaderArrow}
        onClick={nextMonth}
      />
    </Flex>
  );
};
const { MAX_DATE, MAX_ITEMS } = MOOD_LOOPBACK_CONFIG();
const moodParams = {
  from: MAX_DATE,
  pageSize: MAX_ITEMS,
};
const mapMoodClass: Record<number, TMoodAliases> = {
  1: "mood1",
  2: "mood2",
  3: "mood3",
  4: "mood4",
  5: "mood5",
} as const;

export const MoodCalendar: React.FC = () => {
  const classes = useStyles();
  const { setDate } = generalStores.useEstimationManageStore();
  const [selectedDate, setSelectedDate] = useState(() => dayjs());

  const { data: moods, isLoading: isLoadingMood } =
    moodsQueries.useMoodsQuery(moodParams);

  const mappedMoods = useMemo(() => {
    if (!moods) return null;

    return moods.moods.reduce((acc, mood) => {
      const date = dayjs(mood.createdAt).format("YYYY-MM-DD");
      acc[date] = mood;
      return acc;
    }, {} as Record<string, MoodDto>);
  }, [moods]);
  const onSelect: CalendarProps<Dayjs>["onSelect"] = (date, { source }) => {
    const today = dayjs().startOf("day");
    const selected = date.startOf("day");

    if (selected.isAfter(today)) {
      message.info({
        content: "The future waits. But now matters. Let’s feel it fully.",
        duration: 3,
      });
    } else {
      source === "date" && setDate(date.toISOString());
    }

    setSelectedDate(date);
  };

  if (isLoadingMood) return <MoodCalendarSkeleton />;

  return (
    <Calendar
      className={classes.calendar}
      fullscreen={false}
      onSelect={onSelect}
      headerRender={CalendarHeader}
      cellRender={(date) => {
        const existMood = mappedMoods?.[date.format("YYYY-MM-DD")];
        const mappedClassName = existMood && mapMoodClass[existMood.rating];
        return (
          <>
            {existMood && mappedClassName && (
              <ImprintIcon
                className={`${classes.moodIcon} ${mappedClassName}`}
              />
            )}
            <ImprintStrokeIcon className={classes.moodIconFocus} />
          </>
        );
      }}
      value={selectedDate}
      disabledDate={(current) => !current.isAfter(dayjs(MAX_DATE))}
    />
  );
};
