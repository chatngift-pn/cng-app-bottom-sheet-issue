/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { CustomSafeAreaView } from '../../../components/lib/CustomSafeAreaView';
import { chatStyles } from '../chatStyles';

// Main Chat List Component
const UserChatList = () => {
  return (
    <CustomSafeAreaView disableBottomSafeArea>
      <View style={chatStyles.mainContainer}>
        <Text>User Chat List Placeholder</Text>
      </View>
    </CustomSafeAreaView>
  );
};

export default UserChatList;
