import React, {
    useEffect,
    useState,
} from 'react';

import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    ActivityIndicator,
    TouchableOpacity,
} from 'react-native';

import {
    SafeAreaView,
} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import Header from '../components/Header';

import {
    getProducts,
} from '../services/api';

export default function FavProductScreen({
    navigation,
}) {

    const [favorites,
        setFavorites]
        = useState([]);

    const [loading,
        setLoading]
        = useState(true);

    useEffect(() => {

        fetchFavorites();

    }, []);

    const fetchFavorites =
        async () => {

            const data =
                await getProducts();

            // TEMPORARY FAVORITES

            setFavorites(
                data.slice(0, 5)
            );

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

        <SafeAreaView
            style={styles.container}
        >

            <Header navigation={navigation} />

            {/* TOP SECTION */}

            <View style={styles.topSection}>

                <Text style={styles.heading}>
                    Favorite Products
                </Text>

                <Text style={styles.subHeading}>
                    Your Wishlist Collection
                </Text>

            </View>

            {/* FAVORITE PRODUCTS */}

            <FlatList

                data={favorites}

                keyExtractor={(item) =>
                    item.id.toString()
                }

                showsVerticalScrollIndicator={false}

                contentContainerStyle={{
                    paddingBottom: 30,
                }}

                renderItem={({ item }) => (

                    <View style={styles.favoriteCard}>

                        {/* IMAGE */}

                        <Image
                            source={{
                                uri: item.image,
                            }}

                            style={styles.image}
                        />

                        {/* DETAILS */}

                        <View
                            style={styles.detailsSection}
                        >

                            <Text
                                numberOfLines={2}
                                style={styles.title}
                            >
                                {item.title}
                            </Text>

                            <Text
                                style={styles.category}
                            >
                                {item.category}
                            </Text>

                            <Text style={styles.price}>
                                ${item.price}
                            </Text>

                            {/* BUTTONS */}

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

                                    <Text
                                        style={styles.buttonText}
                                    >
                                        Add To Cart
                                    </Text>

                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.removeButton}

                                    onPress={() => {

                                        Toast.show({
                                            type: 'error',

                                            text1: 'Item Removed Successfully',

                                            text2: 'View Cart to see More Details!',
                                        });
                                        setTimeout(() => {
                                            navigation.navigate('DrawerRoot');
                                        }, 1000);

                                    }}
                                >

                                    <Text
                                        style={styles.buttonText}
                                    >
                                        Remove
                                    </Text>

                                </TouchableOpacity>

                            </View>

                        </View>

                    </View>

                )}
            />

        </SafeAreaView>
    );
}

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

    favoriteCard: {
        backgroundColor: '#fff',

        marginHorizontal: 15,
        marginTop: 18,

        borderRadius: 20,

        padding: 15,

        flexDirection: 'row',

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

        justifyContent: 'space-between',
    },

    title: {
        fontSize: 15,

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

    buttonRow: {
        flexDirection: 'row',

        gap: 10,

        marginTop: 14,
    },

    cartButton: {
        flex: 1,

        backgroundColor: '#000',

        paddingVertical: 10,

        borderRadius: 10,

        alignItems: 'center',
    },

    removeButton: {
        flex: 1,

        backgroundColor: 'red',

        paddingVertical: 10,

        borderRadius: 10,

        alignItems: 'center',
    },

    buttonText: {
        color: '#fff',

        fontWeight: 'bold',

        fontSize: 13,
    },
});