import React, { useEffect, useState } from 'react';

import {
  FlatList,
  ActivityIndicator,
    TextInput,
  View,
  Text,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { getProducts } from '../services/api';

import ProductCard from '../components/Cards';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function HomeScreen({ navigation }) {
  const [searchText,
  setSearchText]
  = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing,
    setRefreshing]
    = useState(false);


  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
    setLoading(false);
  };


  const onRefresh = () => {

    setRefreshing(true);

    setTimeout(() => {

      setRefreshing(false);

    }, 2000);

  };

 const filteredProducts = products.filter((item) => {
  const query = searchText.toLowerCase().trim();

  if (!query) return true; // show all if empty

  const matchesName = item.title
    .toLowerCase()
    .includes(query);

  const matchesCategory = item.category
    .toLowerCase()
    .includes(query);

  const matchesPrice = item.price
    .toString()
    .includes(query);

  return matchesName || matchesCategory || matchesPrice;
});

  if (loading) {
    return <ActivityIndicator size="large" />;
  }



  return (
    <SafeAreaView>
      <Header navigation={navigation} />

      <View style={styles.searchContainer}>

  <TextInput
    placeholder="Search by name, category or price..."

      placeholderTextColor="#888"


    value={searchText}

    onChangeText={(text) =>
      setSearchText(text)
    }

    style={styles.searchInput}
  />

</View>


      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            navigation={navigation}
          />
        )}
        refreshing={refreshing}

        onRefresh={onRefresh}
        ListFooterComponent={<Footer />}

          contentContainerStyle={{
    paddingBottom: 30,
  }}
      />

    


    </SafeAreaView>
  );
}

const styles = {

  searchContainer: {
    paddingHorizontal: 15,
    marginVertical: 10,
  },

  searchInput: {
    backgroundColor: '#fff',

    borderRadius: 12,

    paddingHorizontal: 15,

    height: 50,

    borderWidth: 1,

    borderColor: '#ddd',

    fontSize: 16,
  },
};