import { CustomIconComponentProps } from "@ant-design/icons/lib/components/Icon";
import Icon from "@ant-design/icons";

const TickSvg = () => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9.32146 18.6072C9.00003 18.6072 8.78574 18.5001 8.57145 18.2858L3.32143 12.9286C2.89286 12.5 2.89286 11.8572 3.32143 11.4286C3.75 11 4.39286 11 4.82144 11.4286L9.32146 15.9286L19.9286 5.32143C20.3572 4.89286 21.0001 4.89286 21.4287 5.32143C21.8572 5.75 21.8572 6.39286 21.4287 6.82144L10.1786 18.2858C9.96432 18.3929 9.64289 18.6072 9.32146 18.6072Z" />
  </svg>
);

export const TickIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={TickSvg} {...props} />
);
