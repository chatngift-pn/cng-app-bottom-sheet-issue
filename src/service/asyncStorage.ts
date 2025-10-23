// import * as _AsyncStorage from '@react-native-async-storage/async-storage';
// // import {PersistConfig, Storage} from 'redux-persist';

// const keys = {
//   // userProfile: 'userProfile',
// };

// const CustomAsyncStorage = {
//   keys,
//   // Get the item from CustomAsyncStorage
//   getItem: async (key: string) => {
//     try {
//       const value = await _AsyncStorage.default.getItem(key);
//       // If the value exists, try parsing it as a JSON object, otherwise return null
//       return value !== null ? JSON.parse(value) : null;
//     } catch (error) {
//       console.error('Error reading from CustomAsyncStorage', error);
//       return null;
//     }
//   },

//   // Set the item in CustomAsyncStorage
//   setItem: async (key: string, value: any) => {
//     try {
//       // Ensure the value is an object and stringify it
//       const stringifiedValue = JSON.stringify(value);
//       await _AsyncStorage.default.setItem(key, stringifiedValue);
//     } catch (error) {
//       console.error('Error saving to CustomAsyncStorage', error);
//     }
//   },

//   // Remove the item from CustomAsyncStorage
//   removeItem: async (key: string) => {
//     try {
//       await _AsyncStorage.default.removeItem(key);
//     } catch (error) {
//       console.error('Error removing from CustomAsyncStorage', error);
//     }
//   },
// };

// export default CustomAsyncStorage;
