import React from 'react';
import Account from './src/components/Account';
import { StatusBar, View } from 'react-native';
import template from './src/json/account.json';

const App = () => {
  const onIconPress = () => {
    console.log('Right Icon pressed....');
  };

  const functions = {
    onIconPress,
  };

  return (
    <>
      {/* <StatusBar barStyle="dark-content" /> */}
      <View style={template?.style}>
        <Account data={template.content} functions={functions} />
      </View>
    </>
  );
};

export default App;
