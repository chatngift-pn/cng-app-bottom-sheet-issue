/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
// import {registerBackgroundMessageHandler} from './src/utils/firebaseConfig';
// import { setPushConfig } from './src/utils/setPushConfig';
// import { setNotifeeListeners } from './src/utils/setNotifeeListeners';
// import { setFirebaseListeners } from './src/utils/setFirebaseListeners';
// import { requestNotificationPermissions } from './src/utils/requestPermissions';
// import App from './demo';
import firebase from '@react-native-firebase/app';

console.log('[App Init] index.js: Entry point of the application.');

console.log('[firebase] Firebase (iOS fallback)...', firebase.apps);

// requestNotificationPermissions();
// setPushConfig();
// setNotifeeListeners();
// setFirebaseListeners();

AppRegistry.registerComponent(appName, () => App);
