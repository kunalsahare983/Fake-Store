import React, { useState } from 'react';

import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from 'react-native';

import Toast from 'react-native-toast-message';

export default function LoginScreen({ navigation }) {
  const [mobile, setMobile] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [mobileFocused, setMobileFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar backgroundColor="#111" barStyle="light-content" />

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>

          {/* TOP BRANDING */}
          <View style={styles.topSection}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>!</Text>
            </View>
            <Text style={styles.brandTitle}>Welcome Back</Text>
            <Text style={styles.brandSubtitle}>
              Sign in to your account
            </Text>
          </View>

          {/* FORM CARD */}
          <View style={styles.card}>

            {/* MOBILE INPUT */}
            <Text style={styles.label}>Mobile Number</Text>
            <View style={[
              styles.inputWrapper,
              mobileFocused && styles.inputWrapperFocused,
              mobileError && styles.inputWrapperError,
            ]}>
              <Text style={styles.inputPrefix}>+91</Text>
              <View style={styles.inputSeparator} />
              <TextInput
                placeholder="Enter mobile number"
                placeholderTextColor="#555"
                style={styles.input}
                value={mobile}
                onFocus={() => setMobileFocused(true)}
                onBlur={() => setMobileFocused(false)}
                onChangeText={(text) => {
                  const mobileRegex = /^[0-9]*$/;
                  if (mobileRegex.test(text)) {
                    setMobile(text);
                    setMobileError('');
                  } else {
                    setMobileError('Only numbers are allowed');
                  }
                }}
                maxLength={10}
                keyboardType="numeric"
              />
            </View>
            {mobileError ? (
              <Text style={styles.errorText}>⚠ {mobileError}</Text>
            ) : null}

            {/* PASSWORD INPUT */}
            <Text style={[styles.label, { marginTop: 20 }]}>Password</Text>
            <View style={[
              styles.inputWrapper,
              passwordFocused && styles.inputWrapperFocused,
              passwordError && styles.inputWrapperError,
            ]}>
              <Text style={styles.inputPrefix}>🔒</Text>
              <View style={styles.inputSeparator} />
              <TextInput
                placeholder="Enter password"
                placeholderTextColor="#555"
                secureTextEntry={!showPassword}
                style={styles.input}
                value={password}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                onChangeText={(text) => {
                  setPassword(text);
                  const onlyNumbers = /^[0-9]+$/;
                  const onlyAlphabets = /^[A-Za-z]+$/;
                  if (onlyNumbers.test(text)) {
                    setPasswordError('Only numbers are not allowed');
                  } else if (onlyAlphabets.test(text)) {
                    setPasswordError('Only alphabets are not allowed');
                  } else {
                    setPasswordError('');
                  }
                }}
                maxLength={12}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Text style={styles.eyeText}>
                  {showPassword ? '🙈' : '👁️'}
                </Text>
              </TouchableOpacity>
            </View>
            {passwordError ? (
              <Text style={styles.errorText}>⚠ {passwordError}</Text>
            ) : null}

            {/* SUBMIT BUTTON */}
            <TouchableOpacity
              style={styles.submitButton}
              activeOpacity={0.85}
              onPress={() => {
                if (
                  mobile === '9834908661' &&
                  password === 'kunal@123'
                ) {
                  Toast.show({
                    type: 'success',
                    text1: 'Login Successful',
                    text2: 'Welcome Back!',
                  });
                  setTimeout(() => {
                    navigation.navigate('DrawerRoot');
                  }, 1000);
                } else {
                  Toast.show({
                    type: 'error',
                    text1: 'Login Failed',
                    text2: 'Invalid Credentials',
                  });
                }
              }}
            >
              <Text style={styles.submitText}>Login</Text>
            </TouchableOpacity>

            {/* CANCEL BUTTON */}
            <TouchableOpacity
              style={styles.cancelButton}
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

          </View>

          {/* FOOTER */}
          <Text style={styles.footer}>
            Shop Smarter • Faster • Better
          </Text>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#111',
    paddingHorizontal: 25,
    paddingVertical: 60,
    justifyContent: 'space-between',
  },

  // TOP BRANDING
  topSection: {
    alignItems: 'center',
    marginBottom: 30,
  },

  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 8,
    shadowColor: 'red',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },

  logoText: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  brandTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 0.5,
  },

  brandSubtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 6,
    letterSpacing: 1,
  },

  // CARD
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    elevation: 10,
  },

  // LABELS
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },

  // INPUTS
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#2a2a2a',
    borderRadius: 14,
    backgroundColor: '#222',
    height: 54,
    paddingHorizontal: 14,
  },

  inputWrapperFocused: {
    borderColor: 'red',
  },

  inputWrapperError: {
    borderColor: '#ff4444',
  },

  inputPrefix: {
    fontSize: 14,
    color: '#888',
    fontWeight: '600',
    marginRight: 4,
  },

  inputSeparator: {
    width: 1,
    height: 22,
    backgroundColor: '#333',
    marginHorizontal: 10,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: '#fff',
    paddingVertical: 0,
  },

  eyeButton: {
    padding: 4,
  },

  eyeText: {
    fontSize: 16,
  },

  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },

  // BUTTONS
  submitButton: {
    backgroundColor: 'red',
    marginTop: 28,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 4,
    shadowColor: 'red',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },

  submitText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },

  cancelButton: {
    marginTop: 12,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },

  cancelText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // FOOTER
  footer: {
    textAlign: 'center',
    color: '#555',
    fontSize: 13,
    letterSpacing: 1,
    marginTop: 30,
  },

});
