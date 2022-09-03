import React from 'react';
import Svg, { Rect } from 'react-native-svg';

const ModalDragRectangle = (props) => (
  <Svg
    width={66}
    height={6}
    viewBox="0 0 66 6"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Rect width={66} height={6} rx={3} fill="#E0E0E0" />
  </Svg>
);

export default ModalDragRectangle;
