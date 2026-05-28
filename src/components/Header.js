import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';



export default function Header({ navigation }) {



  return (
    <View>
      {/* Header Bar */}
     <View style={styles.container}>

  {/* LEFT SECTION */}
  <View style={styles.leftSection}>

  <TouchableOpacity
  onPress={() =>
    navigation.openDrawer()
  }
>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logoIcon}
      />
    </TouchableOpacity>

  </View>

  {/* RIGHT SECTION */}
  <View style={styles.rightSection}>

    
    <TouchableOpacity
      onPress={() => navigation.navigate('Orders')}
    >
      <Image
        source={require('../assets/icons/shopping-cart.png')}
        style={styles.cartIcon}
      />
    </TouchableOpacity>

      <TouchableOpacity
      onPress={() => navigation.navigate('FavProduct')}
    >
      <Image
        source={require('../assets/icons/heart.png')}
        style={styles.cartIcon}
      />
    </TouchableOpacity>


    <TouchableOpacity
      onPress={() => navigation.navigate('MyProfile')}
    >
      <View style={styles.avatarContainer}>

  <Text style={styles.avatarText}>
    KS
  </Text>

</View>
    </TouchableOpacity>

  </View>

</View>
      
     

    </View>
  );
}

const styles = StyleSheet.create({
 container: {
  backgroundColor: '#000',
  paddingHorizontal: 18,
  paddingVertical: 14,

  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',

  elevation: 5,
},
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
avatarContainer: {
  width: 38,

  height: 38,

  borderRadius: 19,

  backgroundColor: '#fff',

  justifyContent: 'center',

  alignItems: 'center',
},

avatarText: {
  color: '#000',

  fontSize: 16,

  fontWeight: 'bold',
},
 logoIcon: {
  width: 42,
  height: 42,
  borderRadius: 21,
  borderWidth: 2,
  borderColor: 'red',
},
 menus: {
  color: '#fff',
  fontSize: 15,
  fontWeight: '600',
  letterSpacing: 0.5,
},
  dropdown: {
    position: 'absolute',
    top: 60,        // sits just below the header
    right: 10,
    zIndex: 999,
    gap: 8,
  },
  menuButton: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  menuText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },
  leftSection: {
  flexDirection: 'row',
  alignItems: 'center',
},

rightSection: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 20,
},
cartIcon: {
  width: 28,
  height: 28,
  resizeMode: 'contain',
},
});