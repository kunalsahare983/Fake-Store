import React from 'react';

import {
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const TermsConditionScreen = () => {

  return (

    <SafeAreaView style={styles.safeContainer}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* Top Banner */}
        <View style={styles.topSection}>

          <Text style={styles.mainTitle}>
            Terms & Conditions
          </Text>

          <Text style={styles.subTitle}>
            Please read these terms carefully before using the app.
          </Text>

        </View>

        {/* Terms Card */}
        <View style={styles.card}>

          <Text style={styles.heading}>
            1. Acceptance of Terms
          </Text>

          <Text style={styles.description}>
            By accessing and using this application,
            you agree to comply with all terms,
            conditions, and policies mentioned here.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            2. User Responsibilities
          </Text>

          <Text style={styles.description}>
            Users must provide accurate information
            during registration and must not misuse
            the platform for illegal or harmful activities.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            3. Product Information
          </Text>

          <Text style={styles.description}>
            We try to keep all product information
            accurate and updated, but availability,
            pricing, and descriptions may change
            without prior notice.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            4. Privacy Policy
          </Text>

          <Text style={styles.description}>
            Your personal information is protected
            and will never be shared without your
            permission except where legally required.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            5. Order Cancellation
          </Text>

          <Text style={styles.description}>
            Orders may be cancelled within the
            allowed cancellation period. Refunds
            will be processed according to our policy.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.heading}>
            6. Limitation of Liability
          </Text>

          <Text style={styles.description}>
            The application owner is not responsible
            for indirect damages, technical failures,
            or losses caused by third-party services.
          </Text>

        </View>

        {/* Footer */}
        <View style={styles.footer}>

          <Text style={styles.footerText}>
            Last Updated: May 2026
          </Text>

          <Text style={styles.footerText}>
            © 2026 FakeStore.com. All Rights Reserved.
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
};

export default TermsConditionScreen;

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