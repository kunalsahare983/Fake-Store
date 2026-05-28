import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
} from 'react-native';

export default function AuthScreen({
  navigation,
}) {

  return (

    <View style={styles.container}>

      <StatusBar
        backgroundColor="#000"
        barStyle="light-content"
      />

      {/* TOP SECTION */}
      <View style={styles.topSection}>

        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
        />

        <Text style={styles.title}>
          Fake Store
        </Text>

        <Text style={styles.subtitle}>
          Smart Shopping Experience
        </Text>

      </View>

      {/* BUTTONS */}
      <View style={styles.bottomSection}>

        <TouchableOpacity
          style={styles.loginButton}

          onPress={() =>
            navigation.navigate('Login')
          }
        >

          <Text style={styles.loginText}>
            Login
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signupButton}

          onPress={() =>
            navigation.navigate('Signup')
          }
        >

          <Text style={styles.signupText}>
            Sign Up
          </Text>

        </TouchableOpacity>

      </View>

      {/* FOOTER */}
      <Text style={styles.footer}>
        Shop Smarter • Faster • Better
      </Text>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#111',

    justifyContent: 'space-between',

    paddingVertical: 70,
    paddingHorizontal: 25,
  },

  topSection: {
    alignItems: 'center',
    marginTop: 40,
  },

  logo: {
    width: 120,
    height: 120,

    borderRadius: 60,

    borderWidth: 3,
    borderColor: 'red',

    marginBottom: 25,
  },

  title: {
    fontSize: 38,
    fontWeight: 'bold',

    color: '#fff',
  },

  subtitle: {
    fontSize: 16,

    color: '#bbb',

    marginTop: 10,

    letterSpacing: 1,
  },

  bottomSection: {
    width: '100%',
  },

  loginButton: {
    backgroundColor: 'red',

    paddingVertical: 16,

    borderRadius: 14,

    alignItems: 'center',

    marginBottom: 18,
  },

  loginText: {
    color: '#fff',

    fontSize: 18,
    fontWeight: 'bold',
  },

  signupButton: {
    backgroundColor: 'transparent',

    paddingVertical: 16,

    borderRadius: 14,

    alignItems: 'center',

    borderWidth: 2,
    borderColor: '#fff',
  },

  signupText: {
    color: '#fff',

    fontSize: 18,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',

    color: '#777',

    fontSize: 14,

    letterSpacing: 1,
  },

});