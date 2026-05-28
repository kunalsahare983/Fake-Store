import React from 'react';

import {
  TouchableOpacity,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen({ navigation }) {
  return (

    <SafeAreaView style={styles.safeContainer}>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Top Section */}
        <View style={styles.topSection}>

          <Image
            source={require('../assets/logo.png')}
            style={styles.logo}
          />

          <Text style={styles.appName}>
            Fake Store
          </Text>

          <Text style={styles.tagline}>
            Smart Shopping Experience
          </Text>

        </View>

        {/* About Card */}
        <View style={styles.card}>

          <Text style={styles.heading}>
            About Us
          </Text>

          <Text style={styles.description}>
           Fake Store is a modern e-commerce mobile application
            designed to provide users with a smooth and secure
            shopping experience.
          </Text>

          <Text style={styles.description}>
            Users can browse products, explore categories,
            view product details, and manage their shopping
            journey with a clean and user-friendly interface.
          </Text>

        </View>

        {/* Features */}
        <View style={styles.card}>

          <Text style={styles.heading}>
            Features
          </Text>
             <TouchableOpacity  onPress={() =>
                        navigation.navigate(
                          'Tabs',
                          
                        )
                      }>
          <Text style={styles.feature}>
            • Browse Products
          </Text>
          </TouchableOpacity>

          <Text style={styles.feature}>
            • Product Details
          </Text>

          <Text style={styles.feature}>
            • Secure Login System
          </Text>

          <Text style={styles.feature}>
            • Responsive UI
          </Text>

          <Text style={styles.feature}>
            • Fast Navigation
          </Text>

        </View>

        {/* Developer Section */}
        <View style={styles.card}>

          <Text style={styles.heading}>
            Developer
          </Text>

          <Text style={styles.developerName}>
            Kunal Sahare
          </Text>

          <Text style={styles.description}>
            MERN Stack & React Native Developer
          </Text>

        </View>
          <View style={styles.card}>
              <TouchableOpacity  onPress={() =>
                        navigation.navigate(
                          'Terms&Condition',
                          
                        )
                      }>

          <Text style={styles.heading}>
            Terms And Condition
          </Text>
          </TouchableOpacity>

        </View>



        {/* Footer */}
        <View style={styles.footer}>

          <Text style={styles.footerText}>
            © 2026 FakeStore.com. All Rights Reserved.
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  topSection: {
    backgroundColor: '#000',
    alignItems: 'center',
    paddingVertical: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  logo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: 'red',
    marginBottom: 15,
  },

  appName: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },

  tagline: {
    color: '#bbb',
    fontSize: 14,
    marginTop: 5,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 18,
    marginTop: 20,
    borderRadius: 18,
    padding: 20,
    elevation: 4,
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },

  description: {
    fontSize: 15,
    color: '#444',
    lineHeight: 24,
    marginBottom: 12,
  },

  feature: {
    fontSize: 16,
    color: '#222',
    marginBottom: 12,
    fontWeight: '600',
  },

  developerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 10,
  },

  footer: {
    alignItems: 'center',
    marginVertical: 30,
  },

  footerText: {
    color: '#777',
    fontSize: 13,
  },

});