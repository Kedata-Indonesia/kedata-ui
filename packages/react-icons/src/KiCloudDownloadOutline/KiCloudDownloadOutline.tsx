import React, { type FC, type ComponentProps } from 'react';

const KiCloudDownloadOutline: FC<ComponentProps<'svg'>> = (props) => {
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
        d="M7 16C4.79086 16 3 14.2092 3 12C3 10.093 4.33457 8.49762 6.12071 8.09697C6.04169 7.74396 6 7.37686 6 7.00002C6 4.23859 8.23858 2.00002 11 2.00002C13.4193 2.00002 15.4373 3.71827 15.9002 6.00099C15.9334 6.00034 15.9666 6.00002 16 6.00002C18.7614 6.00002 21 8.23859 21 11C21 13.419 19.2822 15.4367 17 15.9M9 19L12 22M12 22L15 19M12 22V10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default KiCloudDownloadOutline;
