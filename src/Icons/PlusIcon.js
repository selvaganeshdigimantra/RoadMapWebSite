import * as React from 'react';
import Svg, {
  G,
  Circle,
  Rect,
  Defs,
  RadialGradient,
  Stop,
} from 'react-native-svg';


const PlusIcon = (props) => (
  <Svg
    width={104}
    height={104}
    viewBox="0 0 104 104"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G filter="url(#filter0_d_690_1894)">
      <Circle cx={52} cy={42} r={32} fill="url(#paint0_radial_690_1894)" />
    </G>
    <Rect x={50} y={31} width={4} height={22} rx={2} fill="white" />
    <Rect
      x={63}
      y={40}
      width={4}
      height={22}
      rx={2}
      transform="rotate(90 63 40)"
      fill="white"
    />
    <Defs>
      <RadialGradient
        id="paint0_radial_690_1894"
        cx={0}
        cy={0}
        r={1}
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(52 42) rotate(90) scale(32)"
      >
        <Stop stopColor="#06077E" />
        <Stop offset={1} stopColor="#03045E" />
      </RadialGradient>
    </Defs>
  </Svg>
);

export default PlusIcon;

