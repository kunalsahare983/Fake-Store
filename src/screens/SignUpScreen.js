import React, { useState } from 'react';

import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { Calendar } from 'react-native-calendars';
import Toast from 'react-native-toast-message';

export default function SignupScreen({ navigation }) {
    const [firstName, setFirstName] = useState('');
    const [firstNameError, setFirstNameError] = useState('');
    const [lastName, setLastName] = useState('');
    const [lastNameError, setLastNameError] = useState('');
    const [Email, setEmail] = useState('');
    const [EmailError, setEmailError] = useState('');
    const [mobile, setMobile] = useState('');
    const [mobileError, setMobileError] = useState('');
    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [country, setCountry] = useState('');
    const [countryError, setCountryError] = useState('');
    const [gender, setGender] = useState('');
    const [genderError, setGenderError] = useState('');
    const [dob, setDob] = useState(null);
    const [dobError, setDobError] = useState('');
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const countryData = [
        { label: 'India', value: 'India' },
        { label: 'America', value: 'America' },
        { label: 'Australia', value: 'Australia' },
        { label: 'England', value: 'England' },
    ];

    const currentYear = new Date().getFullYear();
    const yearData = Array.from({ length: 100 }, (_, index) => {
        const year = currentYear - index;
        return { label: year.toString(), value: year.toString() };
    });

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <StatusBar backgroundColor="#111" barStyle="light-content" />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* TOP BRANDING */}
                <View style={styles.topSection}>
                    <View style={styles.logoCircle}>
                        <Text style={styles.logoText}>!</Text>
                    </View>
                    <Text style={styles.brandTitle}>Create Account</Text>
                    <Text style={styles.brandSubtitle}>Sign up to get started</Text>
                </View>

                {/* FORM CARD */}
                <View style={styles.card}>

                    {/* PERSONAL INFO SECTION */}
                    <Text style={styles.sectionTitle}>Personal Info</Text>

                    {/* FIRST NAME */}
                    <Text style={styles.label}>First Name</Text>
                    <TextInput
                        placeholder="Enter first name"
                        placeholderTextColor="#555"
                        style={styles.input}
                        value={firstName}
                        onChangeText={(text) => {
                            setFirstName(text);
                            const onlyNumbers = /^[0-9]+$/;
                            if (text.trim() === '') {
                                setFirstNameError('First name is required');
                            } else if (onlyNumbers.test(text)) {
                                setFirstNameError('Only alphabets are allowed');
                            } else {
                                setFirstNameError('');
                            }
                        }}
                    />
                    {firstNameError ? <Text style={styles.errorText}>⚠ {firstNameError}</Text> : null}

                    {/* LAST NAME */}
                    <Text style={styles.label}>Last Name</Text>
                    <TextInput
                        placeholder="Enter last name"
                        placeholderTextColor="#555"
                        style={styles.input}
                        value={lastName}
                        onChangeText={(text) => {
                            setLastName(text);
                            const onlyNumbers = /^[0-9]+$/;
                            if (text.trim() === '') {
                                setLastNameError('Last name is required');
                            } else if (onlyNumbers.test(text)) {
                                setLastNameError('Only alphabets are allowed');
                            } else {
                                setLastNameError('');
                            }
                        }}
                    />
                    {lastNameError ? <Text style={styles.errorText}>⚠ {lastNameError}</Text> : null}

                    {/* EMAIL */}
                    <Text style={styles.label}>Email Address</Text>
                    <TextInput
                        placeholder="Enter email address"
                        placeholderTextColor="#555"
                        style={styles.input}
                        value={Email}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        onChangeText={(text) => {
                            setEmail(text);
                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                            if (text.trim() === '') {
                                setEmailError('Email is required');
                            } else if (!emailRegex.test(text)) {
                                setEmailError('Enter valid email address');
                            } else {
                                setEmailError('');
                            }
                        }}
                    />
                    {EmailError ? <Text style={styles.errorText}>⚠ {EmailError}</Text> : null}

                    {/* MOBILE */}
                    <Text style={styles.label}>Mobile Number</Text>
                    <View style={styles.inputRow}>
                        <Text style={styles.inputPrefix}>+91</Text>
                        <View style={styles.inputSeparator} />
                        <TextInput
                            placeholder="Enter mobile number"
                            placeholderTextColor="#555"
                            style={styles.inputFlex}
                            value={mobile}
                            keyboardType="numeric"
                            maxLength={10}
                            onChangeText={(text) => {
                                const mobileRegex = /^[0-9]*$/;
                                if (text.trim() === '') {
                                    setMobile(text);
                                    setMobileError('Mobile number is required');
                                } else if (mobileRegex.test(text)) {
                                    setMobile(text);
                                    if (text.length < 10) {
                                        setMobileError('Mobile number must be 10 digits');
                                    } else {
                                        setMobileError('');
                                    }
                                } else {
                                    setMobileError('Only numbers are allowed');
                                }
                            }}
                        />
                    </View>
                    {mobileError ? <Text style={styles.errorText}>⚠ {mobileError}</Text> : null}

                    {/* DIVIDER */}
                    <View style={styles.divider} />
                    <Text style={styles.sectionTitle}>Additional Details</Text>

                    {/* COUNTRY */}
                    <Text style={styles.label}>Country</Text>
                    <Dropdown
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        containerStyle={styles.dropdownContainer}
                        itemTextStyle={styles.dropdownItemText}
                        data={countryData}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Country"
                        value={country}
                        onChange={(item) => {
                            setCountry(item.value);
                            setCountryError('');
                        }}
                    />
                    {countryError ? <Text style={styles.errorText}>⚠ {countryError}</Text> : null}

                    {/* DATE OF BIRTH */}
                    <Text style={styles.label}>Date of Birth</Text>
                    <TouchableOpacity
                        style={styles.input}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Text style={{ color: dob ? '#fff' : '#555', fontSize: 14 }}>
                            {dob ? dob : 'Select Date of Birth'}
                        </Text>
                    </TouchableOpacity>
                    {dobError ? <Text style={styles.errorText}>⚠ {dobError}</Text> : null}

                    {showDatePicker && (
                        <View style={styles.calendarContainer}>
                            <Dropdown
                                style={styles.dropdown}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                containerStyle={styles.dropdownContainer}
                                itemTextStyle={styles.dropdownItemText}
                                data={yearData}
                                labelField="label"
                                valueField="value"
                                placeholder="Select Year"
                                value={selectedYear}
                                onChange={(item) => setSelectedYear(item.value)}
                            />
                            <Calendar
                                key={selectedYear}
                                current={`${selectedYear}-01-01`}
                                onDayPress={(day) => {
                                    setDob(day.dateString);
                                    setShowDatePicker(false);
                                    setDobError('');
                                }}
                                markedDates={{
                                    [dob]: {
                                        selected: true,
                                        selectedColor: 'red',
                                    },
                                }}
                                maxDate={new Date().toISOString().split('T')[0]}
                                theme={{
                                    backgroundColor: '#1a1a1a',
                                    calendarBackground: '#1a1a1a',
                                    textSectionTitleColor: '#888',
                                    selectedDayBackgroundColor: 'red',
                                    selectedDayTextColor: '#fff',
                                    todayTextColor: 'red',
                                    dayTextColor: '#fff',
                                    monthTextColor: '#fff',
                                    arrowColor: 'red',
                                    textDisabledColor: '#444',
                                }}
                            />
                        </View>
                    )}

                    {/* GENDER */}
                    <Text style={styles.label}>Gender</Text>
                    <View style={styles.radioGroup}>
                        {['Male', 'Female', 'Other'].map((option) => (
                            <TouchableOpacity
                                key={option}
                                style={styles.radioOption}
                                onPress={() => { setGender(option); setGenderError(''); }}
                            >
                                <View style={[styles.radioCircle, gender === option && styles.radioCircleActive]}>
                                    {gender === option && <View style={styles.radioDot} />}
                                </View>
                                <Text style={styles.radioText}>{option}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    {genderError ? <Text style={styles.errorText}>⚠ {genderError}</Text> : null}

                    {/* DIVIDER */}
                    <View style={styles.divider} />
                    <Text style={styles.sectionTitle}>Security</Text>

                    {/* PASSWORD */}
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputRow}>
                        <TextInput
                            placeholder="Enter password"
                            placeholderTextColor="#555"
                            secureTextEntry={!showPassword}
                            style={styles.inputFlex}
                            value={password}
                            maxLength={12}
                            onChangeText={(text) => {
                                setPassword(text);
                                const onlyNumbers = /^[0-9]+$/;
                                const onlyAlphabets = /^[A-Za-z]+$/;
                                if (onlyNumbers.test(text)) {
                                    setPasswordError('Only numbers are not allowed');
                                } else if (onlyAlphabets.test(text)) {
                                    setPasswordError('Only alphabets are not allowed');
                                } else if (text.length > 0 && text.length < 12) {
                                    setPasswordError('Password should be 12 digits');
                                } else {
                                    setPasswordError('');
                                }
                            }}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁️'}</Text>
                        </TouchableOpacity>
                    </View>
                    {passwordError ? <Text style={styles.errorText}>⚠ {passwordError}</Text> : null}

                    {/* CONFIRM PASSWORD */}
                    <Text style={styles.label}>Confirm Password</Text>
                    <View style={styles.inputRow}>
                        <TextInput
                            placeholder="Confirm password"
                            placeholderTextColor="#555"
                            secureTextEntry={!showConfirmPassword}
                            style={styles.inputFlex}
                            value={confirmPassword}
                            maxLength={12}
                            onChangeText={(text) => {
                                setConfirmPassword(text);
                                if (text !== password) {
                                    setConfirmPasswordError('Passwords do not match');
                                } else {
                                    setConfirmPasswordError('');
                                }
                            }}
                        />
                        <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                            <Text style={styles.eyeText}>{showConfirmPassword ? '🙈' : '👁️'}</Text>
                        </TouchableOpacity>
                    </View>
                    {confirmPasswordError ? <Text style={styles.errorText}>⚠ {confirmPasswordError}</Text> : null}

                    {/* SUBMIT BUTTON */}
                    <TouchableOpacity
                        style={styles.submitButton}
                        activeOpacity={0.85}
                        onPress={() => {
                            let isValid = true;
                            if (firstName.trim() === '') { setFirstNameError('First name is required'); isValid = false; }
                            if (lastName.trim() === '') { setLastNameError('Last name is required'); isValid = false; }
                            if (Email.trim() === '') { setEmailError('Email is required'); isValid = false; }
                            if (mobile.trim() === '') { setMobileError('Mobile is required'); isValid = false; }
                            if (country === '') { setCountryError('Country is required'); isValid = false; }
                            if (gender === '') { setGenderError('Gender is required'); isValid = false; }
                            if (!dob) { setDobError('Date of Birth is required'); isValid = false; }
                            if (password.trim() === '') { setPasswordError('Password is required'); isValid = false; }
                            if (confirmPassword.trim() === '') { setConfirmPasswordError('Confirm Password is required'); isValid = false; }
                            if (isValid) {
                                Toast.show({
                                    type: 'success',
                                    text1: 'Signup Successful',
                                    text2: 'Account Created Successfully',
                                });
                                setTimeout(() => {
                                    navigation.navigate('Auth');
                                }, 1000);
                            }
                        }}
                    >
                        <Text style={styles.submitText}>Create Account</Text>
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

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({

    scrollView: {
        flex: 1,
        backgroundColor: '#111',
    },

    container: {
        paddingHorizontal: 25,
        paddingVertical: 60,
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

    sectionTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: 'red',
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        marginBottom: 16,
    },

    divider: {
        height: 1,
        backgroundColor: '#2a2a2a',
        marginVertical: 20,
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
    input: {
        borderWidth: 1.5,
        borderColor: '#2a2a2a',
        borderRadius: 14,
        backgroundColor: '#222',
        height: 50,
        paddingHorizontal: 14,
        marginBottom: 16,
        color: '#fff',
        fontSize: 14,
        justifyContent: 'center',
    },

    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: '#2a2a2a',
        borderRadius: 14,
        backgroundColor: '#222',
        height: 50,
        paddingHorizontal: 14,
        marginBottom: 16,
    },

    inputFlex: {
        flex: 1,
        color: '#fff',
        fontSize: 14,
        paddingVertical: 0,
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

    eyeText: {
        fontSize: 16,
        paddingLeft: 8,
    },

    errorText: {
        color: 'red',
        fontSize: 12,
        marginTop: -10,
        marginBottom: 12,
        fontWeight: '500',
    },

    // DROPDOWN
    dropdown: {
        height: 50,
        borderWidth: 1.5,
        borderColor: '#2a2a2a',
        borderRadius: 14,
        paddingHorizontal: 14,
        marginBottom: 16,
        backgroundColor: '#222',
    },

    dropdownContainer: {
        backgroundColor: '#222',
        borderColor: '#333',
        borderRadius: 14,
    },

    placeholderStyle: {
        color: '#555',
        fontSize: 14,
    },

    selectedTextStyle: {
        color: '#fff',
        fontSize: 14,
    },

    dropdownItemText: {
        color: '#fff',
        fontSize: 14,
    },

    // CALENDAR
    calendarContainer: {
        borderRadius: 14,
        overflow: 'hidden',
        marginBottom: 16,
        borderWidth: 1.5,
        borderColor: '#2a2a2a',
    },

    // GENDER
    radioGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },

    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    radioCircle: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: '#555',
        alignItems: 'center',
        justifyContent: 'center',
    },

    radioCircleActive: {
        borderColor: 'red',
    },

    radioDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: 'red',
    },

    radioText: {
        fontSize: 14,
        color: '#fff',
    },

    // BUTTONS
    submitButton: {
        backgroundColor: 'red',
        marginTop: 24,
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