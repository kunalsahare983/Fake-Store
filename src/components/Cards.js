import React, { useContext } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

import Toast from 'react-native-toast-message';

export default function ProductCard({ item, navigation, }) {


  return (
    <View style={styles.card}>
      <Text style={styles.category}>
        {item.category}
      </Text>

      <TouchableOpacity
        onPress={() =>
          navigation.navigate('Details', {
            product: item,
          })
        }
      >
        <Image source={{ uri: item.image }} style={styles.image} />


        <Text numberOfLines={2} style={styles.title}>
          {item.title}
        </Text>
        <Text
          numberOfLines={2}
          style={styles.description}
        >
          {item.description}
        </Text>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate(
              'Details',
              { product: item }
            )
          }
        >

          <Text style={styles.viewDetails}>
            View Details
          </Text>

        </TouchableOpacity>
        <View style={styles.row}>

          <Text style={styles.price}>
            ${item.price}
          </Text>

          <Text style={styles.rating}>
            ⭐ {item.rating.rate}
          </Text>

        </View>
        <View style={styles.buttonRow}>

          <TouchableOpacity
            style={styles.cartButton}
            onPress={() => {

              Toast.show({
                type: 'info',

                text1: 'Item Added Successfully',

                text2: 'View Cart to see More Details!',
              });
              setTimeout(() => {
                navigation.navigate('DrawerRoot');
              }, 1000);

            }}
          >

            <Text style={styles.cartButtonText}>
              Add to Cart
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buyButton}
            onPress={() => {

              Toast.show({
                type: 'error',

                text1: 'Cannot Buy Until payment Method is registered',

                text2: 'Register you payment method to buy directly!',
              });
              setTimeout(() => {
                navigation.navigate('DrawerRoot');
              }, 1000);

            }}
          >

            <Text style={styles.buyButtonText}>
              Buy Now
            </Text>

          </TouchableOpacity>

        </View>

      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',

    margin: 10,

    padding: 15,

    borderRadius: 15,

    elevation: 5,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.1,

    shadowRadius: 4,
  },

  image: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
  },

  title: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: '600',
  },

  price: {
    marginTop: 5,
    fontSize: 18,
    fontWeight: 'bold',
  },
  category: {
    alignSelf: 'flex-start',

    backgroundColor: '#000',

    color: '#fff',

    paddingHorizontal: 10,

    paddingVertical: 4,

    borderRadius: 20,

    fontSize: 12,

    fontWeight: 'bold',

    marginBottom: 10,

    textTransform: 'capitalize',
  },

  description: {
    marginTop: 8,

    color: '#555',

    fontSize: 14,

    lineHeight: 20,
  },

  rating: {
    fontSize: 14,

    fontWeight: '600',

    color: '#444',
  },

  row: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginTop: 10,
  },

  button: {
    marginTop: 15,

    backgroundColor: '#000',

    paddingVertical: 12,

    borderRadius: 8,

    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',

    fontWeight: 'bold',

    fontSize: 15,
  },
  viewDetails: {
    marginTop: 12,

    color: 'red',

    fontSize: 14,

    fontWeight: 'bold',

    textDecorationLine: 'underline',
  },

  buttonRow: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    marginTop: 15,

    gap: 10,
  },

  cartButton: {
    flex: 1,

    borderWidth: 1,

    borderColor: '#000',

    paddingVertical: 12,

    borderRadius: 8,

    alignItems: 'center',
  },

  cartButtonText: {
    color: '#000',

    fontWeight: 'bold',
  },

  buyButton: {
    flex: 1,

    backgroundColor: '#000',

    paddingVertical: 12,

    borderRadius: 8,

    alignItems: 'center',
  },

  buyButtonText: {
    color: '#fff',

    fontWeight: 'bold',
  },
});