import React, {
  useEffect,
  useState,
} from 'react';

import {
  FlatList,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '../components/Cards';

import {
  getCategoryProducts,
} from '../services/api';



export default function DifferentProducts({
  route,
  navigation,
}) {

  const { category } = route.params;

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing,
    setRefreshing]
    = useState(false);

  useEffect(() => {

    fetchCategoryProducts();

  }, []);

  const fetchCategoryProducts = async () => {

    const data =
      await getCategoryProducts(category);

    setProducts(data);

    setLoading(false);
  };
  const onRefresh = () => {

    setRefreshing(true);

    setTimeout(() => {

      setRefreshing(false);

    }, 2000);

  };

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>

      <FlatList
        data={products}

        keyExtractor={(item) =>
          item.id.toString()
        }

        renderItem={({ item }) => (
          <ProductCard
            item={item}
            navigation={navigation}
          />
        )}
        refreshing={refreshing}

        onRefresh={onRefresh}


         contentContainerStyle={{
    paddingBottom: 80,
  }}
      />

    </SafeAreaView>
  );
}