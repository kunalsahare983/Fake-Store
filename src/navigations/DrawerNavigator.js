import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from '@react-navigation/drawer';

import BottomTabNavigator
from './BottomTabNavigator';

import AboutScreen
from '../screens/AboutScreen';

import OrderScreen
from '../screens/OrderScreen';

import TermsConditionScreen
from '../screens/TermsConditionScreen';

import PrivacySecurityScreen
from '../screens/PrivacySecurityScreen';

import LogoutModal
from '../components/LogoutModal';

const Drawer =
createDrawerNavigator();

function CustomDrawerContent(props) {

  const [logoutVisible,
    setLogoutVisible]
    = useState(false);

  return (

    <View style={{ flex: 1 }}>

      <DrawerContentScrollView
        {...props}
      >

        <TouchableOpacity
          style={styles.drawerItem}

          onPress={() =>
            props.navigation.navigate('Home')
          }
        >
          <Text style={styles.drawerText}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}

          onPress={() =>
            props.navigation.navigate(
              'Order Summary'
            )
          }
        >
          <Text style={styles.drawerText}>
            Order Summary
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}

          onPress={() =>
            props.navigation.navigate('About')
          }
        >
          <Text style={styles.drawerText}>
            About
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}

          onPress={() =>
            props.navigation.navigate(
              'Privacy & Security'
            )
          }
        >
          <Text style={styles.drawerText}>
            Privacy & Security
          </Text>
        </TouchableOpacity>

        {/* LOGOUT */}

        <TouchableOpacity
          style={styles.drawerItem}

          onPress={() =>
            setLogoutVisible(true)
          }
        >
          <Text
            style={[
              styles.drawerText,
              { color: 'red' },
            ]}
          >
            Logout
          </Text>
        </TouchableOpacity>

      </DrawerContentScrollView>

      <LogoutModal
        visible={logoutVisible}
        setVisible={setLogoutVisible}
        navigation={props.navigation}
      />

    </View>
  );
}

export default function DrawerNavigator() {

  return (

    <Drawer.Navigator

      drawerContent={(props) => (
        <CustomDrawerContent
          {...props}
        />
      )}

      screenOptions={{

        headerShown: false,

        drawerStyle: {
          width: 280,
        },
      }}
    >

      <Drawer.Screen
        name="Home"
        component={BottomTabNavigator}
      />

      <Drawer.Screen
        name="Order Summary"
        component={OrderScreen}
      />

      <Drawer.Screen
        name="About"
        component={AboutScreen}
      />

      <Drawer.Screen
        name="Privacy & Security"
        component={PrivacySecurityScreen}
      />

    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({

  drawerItem: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  drawerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },

});