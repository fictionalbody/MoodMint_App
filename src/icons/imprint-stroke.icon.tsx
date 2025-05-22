import Icon from "@ant-design/icons";

const ImprintStrokeSvg = () => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 34 30"
    stroke="currentColor"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17 0.5C22.4551 0.5 26.5746 1.49444 29.3223 3.58496C32.0424 5.6546 33.5 8.86324 33.5 13.5C33.5 22.6871 26.2761 28.9999 16.999 29.499C7.25989 28.9993 0.500047 21.492 0.5 13.5C0.5 9.35058 1.7169 6.13618 4.32227 3.94531C6.94458 1.74031 11.0571 0.5 17 0.5Z" />
  </svg>
);

export const ImprintStrokeIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={ImprintStrokeSvg} {...props} />
);
