import React from 'react';

import {
   Modal,
   View,
   Text,
   StyleSheet,
   TouchableOpacity,
} from 'react-native';

import Toast from 'react-native-toast-message';

export default function LogoutModal({
   visible,
   setVisible,
   navigation,
}) {

   return (

      <Modal
         visible={visible}
         transparent={true}
         animationType="slide"
      >

         <View style={styles.overlay}>

            <View style={styles.modalContainer}>

               <Text style={styles.title}>
                  Logout
               </Text>

               <Text style={styles.message}>
                  Are you sure you want to logout?
               </Text>

               <View style={styles.buttonRow}>

                  <TouchableOpacity
                     style={styles.noButton}

                     onPress={() =>
                        setVisible(false)
                     }
                  >

                     <Text style={styles.buttonText}>
                        No
                     </Text>

                  </TouchableOpacity>

                  <TouchableOpacity
                     style={styles.yesButton}

                     onPress={() => {

                        setVisible(false);
                        Toast.show({
                           type: 'success',

                           text1: 'Logout Successful',

                           text2: 'See you again!',
                        });
                        setTimeout(() => {

                          navigation.reset({

  index: 0,

  routes: [
    { name: 'Auth' },
  ],
});

                        }, 1000);

                     }}
                  >

                     <Text style={styles.buttonText}>
                        Yes
                     </Text>

                  </TouchableOpacity>

               </View>

            </View>

         </View>

      </Modal>

   );

}

const styles = StyleSheet.create({

   overlay: {
      flex: 1,

      justifyContent: 'center',

      alignItems: 'center',

      backgroundColor:
         'rgba(0,0,0,0.5)',
   },

   modalContainer: {
      backgroundColor: '#fff',

      width: '80%',

      padding: 20,

      borderRadius: 10,
   },

   title: {
      fontSize: 22,

      fontWeight: 'bold',

      marginBottom: 15,

      textAlign: 'center',
   },

   message: {
      fontSize: 16,

      textAlign: 'center',

      marginBottom: 25,
   },

   buttonRow: {
      flexDirection: 'row',

      justifyContent: 'space-between',
   },

   noButton: {
      backgroundColor: '#000',

      padding: 12,

      borderRadius: 8,

      width: '45%',

      alignItems: 'center',
   },

   yesButton: {
      backgroundColor: '#000',

      padding: 12,

      borderRadius: 8,

      width: '45%',

      alignItems: 'center',
   },

   buttonText: {
      color: '#fff',

      fontWeight: 'bold',
   },

});