import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function Footer() {

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Fake Store
      </Text>

      <Text style={styles.text}>
        Terms & Conditions
      </Text>

      <Text style={styles.text}>
        Privacy Policy
      </Text>

      <Text style={styles.text}>
        Compliance & Security
      </Text>

      <Text style={styles.copyright}>
        © 2026 Fake Store API
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    backgroundColor: '#111',
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginTop: 10,
    alignItems: 'center',
  },

  heading: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  text: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 8,
  },

  copyright: {
    color: '#777',
    fontSize: 12,
    marginTop: 15,
  },

});