import React from 'react';
import {
  Image,
} from 'react-native';

import { createBottomTabNavigator }
  from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';

import DifferentProducts
  from '../screens/DifferentProducts';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {


  return (



    <Tab.Navigator
    screenOptions={({ route }) => ({

  headerShown: false,

  tabBarStyle: {

    backgroundColor: '#111',

    height: 72,

    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,

    position: 'absolute',

    overflow: 'hidden',

    elevation: 12,

    borderTopWidth: 0,
  },

  tabBarActiveTintColor: 'red',

  tabBarInactiveTintColor: '#999',

  tabBarLabelStyle: {
    fontSize: 11,
    fontWeight: '600',

    marginBottom: 6,
  },

  tabBarItemStyle: {
    paddingTop: 6,
  },

})}
    >

      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
         tabBarIcon: ({ focused }) => (

            <Image
              source={require('../assets/icons/home.png')}

           style={{
  width: 24,
  height: 24,

  tintColor: focused ? 'red' : '#999',
}}
            />

          ),
        }}
      />

      <Tab.Screen
        name="Jewellery"
        component={DifferentProducts}


        initialParams={{
          category: 'jewelery',
        }}
        options={{
          tabBarIcon: ({ focused }) => (

            <Image
              source={require('../assets/icons/diamond.png')}

              style={{
                width: 24,
                height: 24,
                tintColor: focused ? 'red' : '#999',
              }}
            />

          ),
        }}


      />

      <Tab.Screen
        name="Electronics"
        component={DifferentProducts}

        initialParams={{
          category: 'electronics',
        }}

        options={{
          tabBarIcon: ({ focused }) => (

            <Image
              source={require('../assets/icons/mobile-phone.png')}

              style={{
                width: 24,
                height: 24,
                 tintColor: focused ? 'red' : '#999',
              }}
            />

          ),
        }}
      />

      <Tab.Screen
        name="Mens"
        component={DifferentProducts}

        initialParams={{
          category: "men's clothing",
        }}

        options={{
          tabBarIcon: ({ focused }) => (

            <Image
              source={require('../assets/icons/man.png')}

              style={{
                width: 24,
                height: 24,
                 tintColor: focused ? 'red' : '#999',
              }}
            />

          ),
        }}
      />

      <Tab.Screen
        name="Womens"
        component={DifferentProducts}

        initialParams={{
          category: "women's clothing",
        }}

        options={{
          tabBarIcon: ({ focused }) => (

            <Image
              source={require('../assets/icons/woman.png')}

              style={{
                width: 24,
                height: 24,
                 tintColor: focused ? 'red' : '#999',
              }}
            />

          ),
        }}
      />

    </Tab.Navigator>
  );
}