import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

const SearchIcon = (props) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Circle
      cx={11.7664}
      cy={11.7664}
      r={8.98856}
      stroke="#9292A0"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M18.0181 18.4849L21.5421 21.9997"
      stroke="#9292A0"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default SearchIcon;
