import React, {
  useEffect,
  useState,
} from 'react';

import {
    TouchableOpacity,
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  ActivityIndicator,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Header from '../components/Header';

import {
  getProducts,
} from '../services/api';

const OrderScreen = ({
  navigation,
}) => {

  const [orders, setOrders] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    fetchOrders();

  }, []);

  const fetchOrders = async () => {

    const data =
      await getProducts();

    // Taking first 6 products as orders
    setOrders(data.slice(0, 6));

    setLoading(false);

  };

  if (loading) {

    return (
      <ActivityIndicator
        size="large"
        color="black"
        style={{
          flex: 1,
        }}
      />
    );
  }

  return (

    <SafeAreaView style={styles.container}>

      <Header navigation={navigation} />

      {/* TOP HEADING */}

      <View style={styles.topSection}>

        <Text style={styles.heading}>
          Order Summary
        </Text>

        <Text style={styles.subHeading}>
          Your Recent Orders
        </Text>

      </View>

      {/* ORDER LIST */}

      <FlatList

        data={orders}

        showsVerticalScrollIndicator={false}

        keyExtractor={(item) =>
          item.id.toString()
        }

        contentContainerStyle={{
          paddingBottom: 30,
        }}

        renderItem={({ item }) => (

          <View style={styles.orderCard}>

            {/* IMAGE */}

            <Image
              source={{
                uri: item.image,
              }}

              style={styles.image}
            />

            {/* DETAILS */}

            <View style={styles.detailsSection}>

              <Text
                numberOfLines={2}
                style={styles.title}
              >
                {item.title}
              </Text>

              <Text style={styles.category}>
                {item.category}
              </Text>

              <Text style={styles.price}>
                ${item.price}
              </Text>

              {/* STATUS */}

              <View style={styles.statusRow}>

                <View style={styles.statusDot} />

                <Text style={styles.statusText}>
                  Delivered Successfully
                </Text>

              </View>

              <Text style={styles.date}>
                Delivery Date:
                15 Sept 2026
              </Text>

            </View>
           

          </View>
          

        )}
        

      />
        <TouchableOpacity
                      style={styles.loginButton}
            
                     onPress={() =>
  navigation.navigate('DrawerRoot', {
    screen: 'Home',
  })
}
                    >
            
                      <Text style={styles.loginText}>
                        Continue Shopping
                      </Text>
            
                    </TouchableOpacity>

    </SafeAreaView>

  );
};

export default OrderScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },

  topSection: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
  },

  subHeading: {
    color: '#666',
    marginTop: 5,
    fontSize: 15,
  },

  orderCard: {
    backgroundColor: '#fff',

    marginHorizontal: 15,
    marginTop: 18,

    borderRadius: 20,

    flexDirection: 'row',

    padding: 15,

    elevation: 4,

    shadowColor: '#000',

    shadowOpacity: 0.08,

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowRadius: 5,
  },

  image: {
    width: 110,
    height: 110,

    resizeMode: 'contain',

    borderRadius: 12,

    backgroundColor: '#f5f5f5',
  },

  detailsSection: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
  },

  category: {
    marginTop: 6,

    fontSize: 13,

    color: '#777',

    textTransform: 'capitalize',
  },

  price: {
    marginTop: 10,

    fontSize: 22,

    fontWeight: 'bold',

    color: 'red',
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 10,
  },

  statusDot: {
    width: 10,
    height: 10,

    borderRadius: 5,

    backgroundColor: 'green',

    marginRight: 8,
  },

  statusText: {
    color: 'green',
    fontWeight: '600',
    fontSize: 14,
  },

  date: {
    marginTop: 8,

    color: '#555',

    fontSize: 13,
  },
 loginButton: {
   backgroundColor: 'transparent',

   width: '95%',

   alignSelf: 'center',

   paddingVertical: 16,

   borderRadius: 14,

   alignItems: 'center',

   borderWidth: 2,

   borderColor: 'black',

   marginBottom: 5,
},

  loginText: {
    color:'black',

    fontSize: 18,
    fontWeight: 'bold',
  },

});