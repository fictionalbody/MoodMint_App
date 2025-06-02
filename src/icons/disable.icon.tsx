import { CustomIconComponentProps } from "@ant-design/icons/lib/components/Icon";
import Icon from "@ant-design/icons";

const DisableSvg = () => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 22C17.5137 22 22 17.5141 22 12C22 9.32666 20.9604 6.81506 19.0725 4.92745C17.1845 3.03963 14.6733 2 12 2C6.48588 2 2 6.48588 2 12C2 14.6733 3.03963 17.1849 4.92745 19.0725C6.81506 20.9604 9.32666 22 12 22ZM12 20.3333C10.0526 20.3333 8.20829 19.6713 6.72412 18.4543L18.4543 6.72412C19.6713 8.20829 20.3333 10.0526 20.3333 12C20.3333 16.5949 16.5949 20.3333 12 20.3333ZM12 3.66667C13.947 3.66667 15.7917 4.32869 17.2755 5.54574L5.54574 17.2759C4.32869 15.7917 3.66667 13.9474 3.66667 12C3.66667 7.40507 7.40507 3.66667 12 3.66667Z" />
  </svg>
);

export const DisableIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={DisableSvg} {...props} />
);
