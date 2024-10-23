import { FormItemProps } from 'antd';

export type TFormFields<K extends string = string> = Record<K, FormItemProps>;
