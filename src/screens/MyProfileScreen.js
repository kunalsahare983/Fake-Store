import React, { useState } from 'react';

import {
  Modal,
  View,
  Text,
  Alert,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import Toast from 'react-native-toast-message';
import RNFS
  from 'react-native-fs';
import RNHTMLtoPDF
  from 'react-native-html-to-pdf';
import { PermissionsAndroid } from 'react-native';
import { launchImageLibrary }
  from 'react-native-image-picker';
import LogoutModal
  from '../components/LogoutModal';

const MyProfileScreen = ({ navigation }) => {

  const [logoutVisible,
    setLogoutVisible]
    = useState(false);

    const [imageModalVisible, setImageModalVisible] = useState(false);

  const [downloadModalVisible,
    setDownloadModalVisible]
    = useState(false);

  const [profileImage, setProfileImage]
    = useState(null);

  const downloadImage = async () => {

    if (!profileImage) {

      Toast.show({
        type: 'error',
        text1: 'No Image',
        text2: 'Please upload image first',
      });

      return;
    }

    try {

      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
      );

      const fileName =
        `profile_${Date.now()}.jpg`;

      const destinationPath =
        `${RNFS.DownloadDirectoryPath}/${fileName}`;

      const sourcePath =
        profileImage.replace('file://', '');

      await RNFS.copyFile(
        sourcePath,
        destinationPath
      );

      Toast.show({
        type: 'success',
        text1: 'Download Complete',
        text2: `Saved as ${fileName}`,
      });

      console.log(
        'Saved To:',
        destinationPath
      );

    } catch (error) {

      console.log('DOWNLOAD ERROR:', error);

      Toast.show({
        type: 'error',
        text1: 'Download Failed',
        text2: error.message,
      });

    }
  };
 const pickImage = () => {
  setImageModalVisible(true);
};

 const openGallery = () => {
  setImageModalVisible(false);

  launchImageLibrary(
    { mediaType: 'photo', quality: 1 },
    (response) => {
      if (response.didCancel) return;
      if (response.errorCode) {
        Toast.show({
          type: 'error',
          text1: 'Image Picker Error',
          text2: response.errorMessage,
        });
        return;
      }
      const uri = response.assets?.[0]?.uri;
      setProfileImage(uri);
      Toast.show({
        type: 'success',
        text1: 'Profile Updated',
        text2: 'Your profile image uploaded successfully',
      });
    }
  );
};


  const downloadPDF = async () => {
    try {
      const timestamp = Date.now();
      const path = `${RNFS.DownloadDirectoryPath}/profile_${timestamp}.html`;

      const htmlContent = `
      <html>
        <head>
          <style>
            body { font-family: sans-serif; padding: 30px; }
            h1 { color: #000; }
            p { font-size: 16px; margin: 10px 0; }
          </style>
        </head>
        <body>
          <h1>Profile Details</h1>
          <p><strong>Name:</strong> Kunal Sahare</p>
          <p><strong>Email:</strong> kunal@gmail.com</p>
          <p><strong>Phone:</strong> +91 9834908661</p>
        </body>
      </html>
    `;

      await RNFS.writeFile(path, htmlContent, 'utf8');

      Toast.show({
        type: 'success',
        text1: 'Downloaded',
        text2: 'Saved to Downloads Folder',
      });

    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Download Failed',
        text2: error.message,
      });
    }
  };
  const downloadCSV = async () => {

    try {

      const csvData =
        `Name,Email,Phone
Kunal Sahare,kunal@gmail.com,+919834908661`;

      const fileName =
        `profile_${Date.now()}.csv`;

      const path =
        `${RNFS.DownloadDirectoryPath}/${fileName}`;

      await RNFS.writeFile(
        path,
        csvData,
        'utf8'
      );

      Toast.show({
        type: 'success',
        text1: 'CSV Downloaded',
        text2: 'Saved to Downloads',
      });

      console.log(path);

    } catch (error) {

      console.log(error);

      Toast.show({
        type: 'error',
        text1: 'CSV Download Failed',
      });

    }
  };

  return (

    <ScrollView style={styles.container}>

      {/* TOP PROFILE SECTION */}

      <View style={styles.profileSection}>

        <TouchableOpacity
          style={styles.avatarContainer}
          onPress={pickImage}
        >

          {
            profileImage ? (

              <Image
                source={{ uri: profileImage }}
                style={styles.profileImage}
              />

            ) : (

              <Text style={styles.avatarText}>
                KS
              </Text>

            )
          }


        </TouchableOpacity>

        <Text style={styles.name}>
          Kunal Sahare
        </Text>

        <Text style={styles.mobile}>
          +91 9834908661
        </Text>

        <Text style={styles.email}>
          kunalsahare983@gmail.com
        </Text>

      </View>


      {/* ACCOUNT OPTIONS */}

      <View style={styles.card}>

        <TouchableOpacity style={styles.optionRow}
          onPress={() =>
            navigation.navigate('EditProfile')
          }>
          <Text style={styles.optionText}>
            Edit Profile
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() =>
            navigation.navigate('Orders')
          }
        >
          <Text style={styles.optionText}>
            My Orders
          </Text>
        </TouchableOpacity>



        <TouchableOpacity style={styles.optionRow}
          onPress={() =>
            navigation.navigate('PaymentMethod')
          }>
          <Text style={styles.optionText}>
            Payment Methods
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionRow}
          onPress={() =>
            setDownloadModalVisible(true)
          }>
          <Text style={styles.optionText}>
            Downloads
          </Text>
        </TouchableOpacity>

      </View>

      {/* LOGOUT BUTTON */}

      <TouchableOpacity

        style={styles.logoutButton}

        onPress={() =>
          setLogoutVisible(true)
        }
      >

        <Text style={styles.logoutText}>
          Logout
        </Text>

      </TouchableOpacity>

      {/* CUSTOM IMAGE UPLOAD MODAL */}
<Modal
  transparent
  visible={imageModalVisible}
  animationType="fade"
>
  <View style={styles.imageModalOverlay}>
    <View style={styles.imageModalBox}>

      {/* ICON */}
      <View style={styles.imageModalIcon}>
        <Text style={styles.imageModalIconText}>
          🖼️
        </Text>
      </View>

      {/* TITLE */}
      <Text style={styles.imageModalTitle}>
        Upload Profile Photo
      </Text>

      {/* SUBTITLE */}
      <Text style={styles.imageModalSubtitle}>
        Choose a photo from your device gallery to update your profile picture
      </Text>

      {/* UPLOAD BUTTON */}
      <TouchableOpacity
        style={styles.imageModalUploadButton}
        onPress={openGallery}
      >
        <Text style={styles.imageModalUploadText}>
          Open Gallery
        </Text>
      </TouchableOpacity>

      {/* CANCEL BUTTON */}
      <TouchableOpacity
        style={styles.imageModalCancelButton}
        onPress={() => setImageModalVisible(false)}
      >
        <Text style={styles.imageModalCancelText}>
          Cancel
        </Text>
      </TouchableOpacity>

    </View>
  </View>
</Modal>

      <LogoutModal
        visible={logoutVisible}
        setVisible={setLogoutVisible}
        navigation={navigation}
      />

      <Modal
        transparent
        visible={downloadModalVisible}
        animationType="slide"
      >

        <View style={styles.modalOverlay}>

          <View style={styles.downloadModal}>

            <Text style={styles.modalTitle}>
              Download Options
            </Text>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {

                setDownloadModalVisible(false);

                downloadImage();

              }}
            >
              <Text style={styles.modalButtonText}>
                Download Image
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {

                setDownloadModalVisible(false);

                downloadPDF();

              }}
            >
              <Text style={styles.modalButtonText}>
                Download PDF
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {

                setDownloadModalVisible(false);

                downloadCSV();

              }}
            >
              <Text style={styles.modalButtonText}>
                Download CSV
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() =>
                setDownloadModalVisible(false)
              }
            >
              <Text style={styles.cancelButtonText}>
                Cancel
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </Modal>

    </ScrollView>
  );
};

export default MyProfileScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },

  profileSection: {
    backgroundColor: '#000',

    alignItems: 'center',

    paddingVertical: 40,

    borderBottomLeftRadius: 30,

    borderBottomRightRadius: 30,
  },

  profileImage: {
    width: 100,
    height: 100,

    borderRadius: 50,

    backgroundColor: '#fff',

    overflow: 'hidden',
  },

  name: {
    color: '#fff',

    fontSize: 24,

    fontWeight: 'bold',

    marginTop: 15,
  },

  mobile: {
    color: '#ddd',

    marginTop: 5,

    fontSize: 15,
  },

  email: {
    color: '#ddd',

    marginTop: 5,

    fontSize: 15,
  },

  card: {
    backgroundColor: '#fff',

    margin: 20,

    borderRadius: 18,

    paddingVertical: 10,

    elevation: 4,
  },

  optionRow: {
    paddingVertical: 18,

    paddingHorizontal: 20,

    borderBottomWidth: 1,

    borderBottomColor: '#eee',
  },

  optionText: {
    fontSize: 16,

    fontWeight: '600',

    color: '#111',
  },

  logoutButton: {
    backgroundColor: '#000',

    marginHorizontal: 20,

    paddingVertical: 16,

    borderRadius: 14,

    alignItems: 'center',

    marginTop: 20,
  },

  logoutText: {
    color: '#fff',

    fontSize: 17,

    fontWeight: 'bold',
  },
  avatarContainer: {
    width: 100,
    height: 100,

    borderRadius: 50,

    backgroundColor: '#fff',

    justifyContent: 'center',

    alignItems: 'center',
  },

  avatarText: {
    color: '#000',

    fontSize: 45,

    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },

  downloadModal: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#000',
  },

  modalButton: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  modalButtonText: {
    fontSize: 16,
    color: '#111',
    textAlign: 'center',
    fontWeight: '600',
  },

  cancelButton: {
    marginTop: 15,
    backgroundColor: '#000',
    paddingVertical: 15,
    borderRadius: 12,
  },

  cancelButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  imageModalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.6)',
  justifyContent: 'center',
  alignItems: 'center',
  paddingHorizontal: 30,
},

imageModalBox: {
  backgroundColor: '#fff',
  borderRadius: 24,
  padding: 28,
  width: '100%',
  alignItems: 'center',
  elevation: 10,
},

imageModalIcon: {
  width: 80,
  height: 80,
  borderRadius: 40,
  backgroundColor: '#f3f4f6',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 18,
},

imageModalIconText: {
  fontSize: 36,
},

imageModalTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#000',
  marginBottom: 10,
  textAlign: 'center',
},

imageModalSubtitle: {
  fontSize: 14,
  color: '#666',
  textAlign: 'center',
  lineHeight: 21,
  marginBottom: 24,
},

imageModalUploadButton: {
  backgroundColor: '#000',
  width: '100%',
  paddingVertical: 15,
  borderRadius: 14,
  alignItems: 'center',
  marginBottom: 12,
},

imageModalUploadText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
},

imageModalCancelButton: {
  width: '100%',
  paddingVertical: 14,
  borderRadius: 14,
  alignItems: 'center',
  borderWidth: 1.5,
  borderColor: '#000',
},

imageModalCancelText: {
  color: '#000',
  fontSize: 15,
  fontWeight: '600',
},
});