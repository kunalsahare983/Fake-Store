
import React, { useEffect } from 'react';

import messaging from '@react-native-firebase/messaging';

import notifee from '@notifee/react-native';

import StackNavigator from './src/navigations/StackNavigator';

import Toast from 'react-native-toast-message';

import RNBootSplash from 'react-native-bootsplash';

export default function App() {

  useEffect(() => {

    const init = async () => {

      await new Promise(resolve =>
        setTimeout(resolve, 300)
      );

      // Create Android notification channel
      await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
      });

      RNBootSplash.hide({
        fade: true,
      });

    };

    init();

  }, []);

  const requestUserPermission = async () => {

    const authStatus =
      await messaging().requestPermission();

    console.log(
      'AUTH STATUS:',
      authStatus
    );
  };

  const getFCMToken = async () => {

    const token =
      await messaging().getToken();

    console.log(
      'FCM TOKEN:',
      token
    );
  };

  useEffect(() => {

    const initFirebase = async () => {

      await requestUserPermission();

      await getFCMToken();

    };

    initFirebase();

  }, []);

  useEffect(() => {

    const unsubscribe =
      messaging().onMessage(
        async remoteMessage => {

          await notifee.displayNotification({
            title:
              remoteMessage.notification?.title,
            body:
              remoteMessage.notification?.body,

            android: {
              channelId: 'default',
              pressAction: {
                id: 'default',
              },
            },
          });

        }
      );

    return unsubscribe;

  }, []);

  return (
    <>
      <StackNavigator />
      <Toast />
    </>
  );
}