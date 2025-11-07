import React from 'react';
import { TouchableOpacity } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Icon = ({ iconName, size, color, onPress, style }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <MaterialCommunityIcons
        name={iconName}
        size={size}
        color={color}
        style={style}
      />
    </TouchableOpacity>
  );
};

export default Icon;
