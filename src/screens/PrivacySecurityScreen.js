import React from 'react';

import {
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

const PrivacySecurityScreen = () => {

  return (

    <SafeAreaView style={styles.safeContainer}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* TOP SECTION */}

        <View style={styles.topSection}>

          <Text style={styles.mainTitle}>
            Privacy & Security
          </Text>

          <Text style={styles.subTitle}>
            Your security and data privacy are our top priorities.
          </Text>

        </View>

        {/* PRIVACY CARDS */}

        <View style={styles.card}>

          <Text style={styles.heading}>
            1. Personal Data Protection
          </Text>

          <Text style={styles.description}>
            We securely store your personal
            information and use encryption
            technologies to keep your data safe
            from unauthorized access.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            2. Secure Payments
          </Text>

          <Text style={styles.description}>
            All payment transactions are processed
            through trusted and secure payment
            gateways with advanced protection layers.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            3. Account Security
          </Text>

          <Text style={styles.description}>
            Users are responsible for maintaining
            the confidentiality of their account
            credentials and login information.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            4. Data Collection
          </Text>

          <Text style={styles.description}>
            We only collect necessary information
            required to improve your shopping
            experience and deliver better services.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            5. Third-Party Services
          </Text>

          <Text style={styles.description}>
            Some services inside the application
            may use trusted third-party providers
            for analytics, payments, or notifications.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            6. Security Updates
          </Text>

          <Text style={styles.description}>
            We continuously improve our systems
            and security practices to ensure
            protection against modern threats
            and vulnerabilities.
          </Text>

        </View>

        {/* FOOTER */}

        <View style={styles.footer}>

          <Text style={styles.footerText}>
            Last Updated: May 2026
          </Text>

          <Text style={styles.footerText}>
            © 2026 ShopEase Security Center
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
};

export default PrivacySecurityScreen;

const styles = StyleSheet.create({

  safeContainer: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },

  topSection: {
    backgroundColor: '#000',

    paddingVertical: 35,

    paddingHorizontal: 20,

    borderBottomLeftRadius: 25,

    borderBottomRightRadius: 25,
  },

  mainTitle: {
    color: '#fff',

    fontSize: 30,

    fontWeight: 'bold',

    marginBottom: 10,
  },

  subTitle: {
    color: '#ccc',

    fontSize: 15,

    lineHeight: 22,
  },

  card: {
    backgroundColor: '#fff',

    marginHorizontal: 18,

    marginTop: 18,

    borderRadius: 18,

    padding: 20,

    elevation: 4,
  },

  heading: {
    fontSize: 20,

    fontWeight: 'bold',

    color: '#000',

    marginBottom: 12,
  },

  description: {
    fontSize: 15,

    color: '#444',

    lineHeight: 24,
  },

  footer: {
    alignItems: 'center',

    marginVertical: 30,

    paddingBottom: 20,
  },

  footerText: {
    fontSize: 13,

    color: '#777',

    marginBottom: 5,
  },

});