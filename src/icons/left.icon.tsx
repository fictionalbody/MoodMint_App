import { CustomIconComponentProps } from "@ant-design/icons/lib/components/Icon";
import Icon from "@ant-design/icons";

const LeftSvg = () => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M15.8526 2.5561L6.76165 11.3306C6.48478 11.6063 6.46849 12.0432 6.71279 12.3378L6.76165 12.3913L15.8522 21.4417C15.8897 21.479 15.9404 21.5 15.9933 21.5H17.5567C17.6671 21.5 17.7567 21.4105 17.7567 21.3C17.7567 21.2468 17.7355 21.1958 17.6978 21.1583L8.38992 11.8908L17.6882 2.84334C17.7673 2.76631 17.7691 2.63969 17.692 2.56052C17.6544 2.52183 17.6027 2.5 17.5487 2.5H15.9915C15.9397 2.5 15.8899 2.52011 15.8526 2.5561Z" />
  </svg>
);

export const LeftIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={LeftSvg} {...props} />
);
