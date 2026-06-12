import React, { type FC, type ComponentProps } from 'react';

const KiFolderDownloadOutline: FC<ComponentProps<'svg'>> = (props) => {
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
        d="M12.0001 10V16M12.0001 16L9.00006 13M12.0001 16L15.0001 13M3.00006 17V7C3.00006 5.89543 3.89549 5 5.00006 5H11.0001L13.0001 7H19.0001C20.1046 7 21.0001 7.89543 21.0001 9V17C21.0001 18.1046 20.1046 19 19.0001 19H5.00006C3.89549 19 3.00006 18.1046 3.00006 17Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default KiFolderDownloadOutline;
