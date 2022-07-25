import React from 'react';
import Svg, { Path } from 'react-native-svg';

const BackArrowIcon = (props) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M4.25 12.2739L19.25 12.2739"
      stroke="#18181B"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10.2998 18.2985L4.2498 12.2745L10.2998 6.24951"
      stroke="#18181B"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default BackArrowIcon;
