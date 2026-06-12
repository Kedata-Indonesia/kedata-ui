import React, { type FC, type ComponentProps } from 'react';

const KiArrowBottomCircleOutline: FC<ComponentProps<'svg'>> = (props) => {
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
        d="M15 13L12 16M12 16L8.99998 13M12 16L12 8M12 21C7.02942 21 2.99998 16.9706 2.99998 12C2.99998 7.02944 7.02942 3 12 3C16.9705 3 21 7.02944 21 12C21 16.9706 16.9705 21 12 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default KiArrowBottomCircleOutline;
