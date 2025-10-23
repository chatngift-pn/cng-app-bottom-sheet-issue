import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { CameraScreen } from '../components/Camra/CameraScreen';
import { RootNavigatorParamList } from './types';
import MainNavigator from './MainNavigator';
import { InnerAuthNavigator } from './InnerNavigators';
// import {OtpProvider} from '../screens/AuthentificationScreens/signUp/OtpProvider';
import { useAppSelector } from '../redux/redux/store';
import { selectProfileData } from '../redux/redux/reducers/profile.slice';

const Stack = createStackNavigator<RootNavigatorParamList>();

const RootNavigator = ({ isFirstLaunch }: { isFirstLaunch: boolean }) => {
  const AppStack = () => (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Home" component={MainNavigator} />
      <Stack.Screen name="CameraCaptureScreen" component={CameraScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
  const { isSignedIn = false } = useAppSelector(selectProfileData);
  console.log('[RootNavigator]: isSignedIn ', isSignedIn);
  console.log('[app1] in isSignedIn: ', isSignedIn);
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {isSignedIn ? (
        <Stack.Screen name="AppStack" component={AppStack} />
      ) : (
        <Stack.Screen name="AuthStack" component={InnerAuthNavigator} initialParams={{ isFirstLaunch }} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
