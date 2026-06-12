import React, { type FC, type ComponentProps } from 'react';

const KiInfoSolid: FC<ComponentProps<'svg'>> = (props) => {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.6 12C21.6 17.3019 17.302 21.6 12 21.6C6.69809 21.6 2.40002 17.3019 2.40002 12C2.40002 6.69806 6.69809 2.39999 12 2.39999C17.302 2.39999 21.6 6.69806 21.6 12ZM13.2 7.19999C13.2 7.86274 12.6628 8.39999 12 8.39999C11.3373 8.39999 10.8 7.86274 10.8 7.19999C10.8 6.53725 11.3373 5.99999 12 5.99999C12.6628 5.99999 13.2 6.53725 13.2 7.19999ZM10.8 10.8C10.1373 10.8 9.60002 11.3373 9.60002 12C9.60002 12.6627 10.1373 13.2 10.8 13.2V16.8C10.8 17.4627 11.3373 18 12 18H13.2C13.8628 18 14.4 17.4627 14.4 16.8C14.4 16.1373 13.8628 15.6 13.2 15.6V12C13.2 11.3373 12.6628 10.8 12 10.8H10.8Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default KiInfoSolid;
