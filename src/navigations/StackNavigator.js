import React from 'react';

import { NavigationContainer }
  from '@react-navigation/native';

import { createNativeStackNavigator }
  from '@react-navigation/native-stack';


import ProductDetailsScreen
  from '../screens/ProductDetailsScreen';

import DifferentProducts
  from '../screens/DifferentProducts';

import AuthScreen
  from '../screens/AuthScreen';

import LoginScreen
  from '../screens/LoginScreen';

import SignupScreen
  from '../screens/SignUpScreen';


  import AboutScreen
  from '../screens/AboutScreen';

    import TermsConditionScreen
  from '../screens/TermsConditionScreen';

    import OrderScreen
  from '../screens/OrderScreen';

    import MyProfileScreen
  from '../screens/MyProfileScreen';

   import FavProductScreen
  from '../screens/FavProductScreen';

   import EditProfileScreen
  from '../screens/EditProfileScreen';

    import PaymentMethodScreen
  from '../screens/PaymentMethodScreen';

import DrawerNavigator
from './DrawerNavigator';
  

const Stack = createNativeStackNavigator();

export default function StackNavigator() {

  return (

    <NavigationContainer>

      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Auth"
          component={AuthScreen}
        />
         <Stack.Screen
          name="About"
          component={AboutScreen}
        />
        <Stack.Screen
          name="Terms&Condition"
          component={TermsConditionScreen}
        />

         <Stack.Screen
          name="Orders"
          component={OrderScreen}
        />

   

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />
        <Stack.Screen
          name="Signup"
          component={SignupScreen}
        />

      
        <Stack.Screen
  name="DrawerRoot"
  component={DrawerNavigator}
/>

        <Stack.Screen
          name="DifferentProducts"
          component={DifferentProducts}
        />

        <Stack.Screen
          name="Details"
          component={ProductDetailsScreen}
        />

          <Stack.Screen
          name="FavProduct"
          component={FavProductScreen}
        />

        
          <Stack.Screen
          name="EditProfile"
          component={EditProfileScreen}
        />

        <Stack.Screen
          name="PaymentMethod"
          component={PaymentMethodScreen}
        />

         <Stack.Screen
          name="MyProfile"
          component={MyProfileScreen}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}
