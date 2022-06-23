import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const SideBarMenuIcon = (props) => (
  <Svg
    width={25}
    height={24}
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M1 4L13.5 4M1 12L23.5 12M1 20L23.5 20"
      stroke="#18181B"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </Svg>
);

export default SideBarMenuIcon;
