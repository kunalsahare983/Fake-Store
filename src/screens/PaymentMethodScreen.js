import React, { useState } from 'react';

import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import Toast from 'react-native-toast-message';

const PaymentMethodScreen = ({
  navigation,
}) => {

  const [selectedMethod, setSelectedMethod] = useState('card');

  const handleSave = () => {

    Toast.show({
      type: 'success',
      text1: 'Payment Method Updated',
      text2: 'Your payment preference has been saved',
    });

    navigation.goBack();
  };

  const PaymentCard = ({
    id,
    title,
    subtitle,
    icon,
  }) => {

    const active = selectedMethod === id;

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        style={[
          styles.paymentCard,
          active && styles.activePaymentCard,
        ]}
        onPress={() => setSelectedMethod(id)}
      >

        <View style={styles.leftSection}>

          <View
            style={[
              styles.iconContainer,
              active && styles.activeIconContainer,
            ]}
          >
            <Text
              style={[
                styles.iconText,
                active && styles.activeIconText,
              ]}
            >
              {icon}
            </Text>
          </View>

          <View style={styles.textContainer}>
            <Text
              style={[
                styles.paymentTitle,
                active && styles.activePaymentTitle,
              ]}
               numberOfLines={1}
            >
              {title}
            </Text>

            <Text style={styles.paymentSubtitle}
             numberOfLines={1} >
              {subtitle}
            </Text>
          </View>

        </View>

        <View
          style={[
            styles.radioOuter,
            active && styles.activeRadioOuter,
          ]}
        >
          {
            active &&
            <View style={styles.radioInner} />
          }
        </View>

      </TouchableOpacity>
    );
  };

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HEADER */}
      <View style={styles.header}>

       

        <Text style={styles.headerTitle}>
          Payment Methods
        </Text>

       

      </View>

      {/* TOP SECTION */}
      <View style={styles.topSection}>

        <View style={styles.walletCircle}>
          <Text style={styles.walletIcon}>
            💳
          </Text>
        </View>

        <Text style={styles.topTitle}>
          Manage Payment Options
        </Text>

        <Text style={styles.topSubtitle}>
          Select your preferred payment method
        </Text>

      </View>

      {/* PAYMENT CARD */}
      <View style={styles.card}>

        <Text style={styles.sectionLabel}>
          PAYMENT METHODS
        </Text>

        <PaymentCard
          id="card"
          icon="💳"
          title="Credit / Debit Card"
          subtitle="Visa, Mastercard, RuPay supported"
        />

        <View style={styles.divider} />

        <PaymentCard
          id="upi"
          icon="📱"
          title="UPI Payment"
          subtitle="Pay using any UPI application"
        />

        <View style={styles.divider} />

        <PaymentCard
          id="wallet"
          icon="👛"
          title="Digital Wallet"
          subtitle="PhonePe, Paytm & more"
        />

        <View style={styles.divider} />

        <PaymentCard
          id="cod"
          icon="💵"
          title="Cash On Delivery"
          subtitle="Pay when your order arrives"
        />

      </View>

      {/* SAVE BUTTON */}
      <TouchableOpacity
        style={styles.saveButton}
        activeOpacity={0.85}
        onPress={handleSave}
      >
        <Text style={styles.saveButtonText}>
          Save Payment Method
        </Text>
      </TouchableOpacity>

      {/* CANCEL BUTTON */}
      <TouchableOpacity
        style={styles.cancelButton}
        activeOpacity={0.7}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.cancelButtonText}>
          Cancel
        </Text>
      </TouchableOpacity>

      <View style={styles.bottomSpacing} />

    </ScrollView>
  );
};

export default PaymentMethodScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },

  // HEADER
  header: {
    backgroundColor: '#000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },

  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  backArrow: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  headerSpacer: {
    width: 36,
  },

  // TOP SECTION
  topSection: {
    backgroundColor: '#000',
    alignItems: 'center',
    paddingBottom: 35,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  walletCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.4)',
  },

  walletIcon: {
    fontSize: 42,
  },

  topTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 18,
  },

  topSubtitle: {
    color: '#ddd',
    fontSize: 14,
    marginTop: 6,
  },

  // CARD
  card: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 20,
    elevation: 4,
  },

  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#888',
    letterSpacing: 1,
    textTransform: 'uppercase',
    paddingTop: 14,
    paddingBottom: 10,
  },

  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
  },

  activePaymentCard: {
    transform: [{ scale: 1.01 }],
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
     flex: 1,
      marginRight: 10,
  },
  textContainer: {
  flex: 1,            
},

  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 15,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  activeIconContainer: {
    backgroundColor: '#000',
  },

  iconText: {
    fontSize: 24,
  },

  activeIconText: {
    color: '#fff',
  },

  paymentTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
  },

  activePaymentTitle: {
    color: '#000',
  },

  paymentSubtitle: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor: '#eee',
  },

  // RADIO BUTTON
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,  
  },

  activeRadioOuter: {
    borderColor: '#000',
  },

  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#000',
  },

  // BUTTONS
  saveButton: {
    backgroundColor: '#000',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 3,
  },

  saveButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  cancelButton: {
    marginHorizontal: 20,
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#000',
  },

  cancelButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },

  bottomSpacing: {
    height: 40,
  },

});