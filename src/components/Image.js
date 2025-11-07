import React from 'react';
import { Image } from 'react-native';

const CustomImage = ({ style, source }) => {
  return <Image style={style} source={source} />;
};

export default CustomImage;
