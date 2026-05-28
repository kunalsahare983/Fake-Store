import React, {
  useState,
} from 'react';

import {
  ScrollView,
  RefreshControl,
  Text,
  Image,
  StyleSheet,
  View,
  TouchableOpacity,
} from 'react-native';

import Toast from 'react-native-toast-message';

export default function ProductDetailsScreen({
  route,
  navigation
}) {

  const { product } = route.params;

  const [refreshing,
    setRefreshing]
    = useState(false);

  const onRefresh = () => {

    setRefreshing(true);

    setTimeout(() => {

      setRefreshing(false);

    }, 2000);

  };

  return (

    <ScrollView
      contentContainerStyle={
        styles.container
      }

      refreshControl={

        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#000']}
          tintColor="#000"
        />

      }
    >

      <Text style={styles.category}>
        {product.category}
      </Text>

      <Image
        source={{
          uri: product.image
        }}

        style={styles.image}
      />

      <Text style={styles.title}>
        {product.title}
      </Text>

      <View style={styles.row}>

        <Text style={styles.price}>
          $ {product.price}
        </Text>

        <Text style={styles.rating}>
          ⭐ {product.rating.rate}
          ({product.rating.count})
        </Text>

      </View>

      <Text style={styles.description}>
        {product.description}
      </Text>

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

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,

    padding: 20,

    backgroundColor: '#fff',
  },

  category: {
    alignSelf: 'flex-start',

    backgroundColor: '#000',

    color: '#fff',

    paddingHorizontal: 12,

    paddingVertical: 5,

    borderRadius: 20,

    fontSize: 12,

    fontWeight: 'bold',

    marginBottom: 20,

    textTransform: 'capitalize',
  },

  image: {
    width: '100%',

    height: 300,

    resizeMode: 'contain',
  },

  title: {
    fontSize: 24,

    fontWeight: 'bold',

    marginTop: 25,

    color: '#000',
  },

  row: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginTop: 15,
  },

  price: {
    fontSize: 26,

    fontWeight: 'bold',

    color: '#000',
  },

  rating: {
    fontSize: 16,

    fontWeight: '600',

    color: '#444',
  },

  description: {
    marginTop: 25,

    fontSize: 16,

    lineHeight: 26,

    color: '#555',
  },

  buttonRow: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    marginTop: 30,

    gap: 12,
  },

  cartButton: {
    flex: 1,

    borderWidth: 1,

    borderColor: '#000',

    paddingVertical: 14,

    borderRadius: 10,

    alignItems: 'center',
  },

  cartButtonText: {
    color: '#000',

    fontWeight: 'bold',

    fontSize: 15,
  },

  buyButton: {
    flex: 1,

    backgroundColor: '#000',

    paddingVertical: 14,

    borderRadius: 10,

    alignItems: 'center',
  },

  buyButtonText: {
    color: '#fff',

    fontWeight: 'bold',

    fontSize: 15,
  },

});