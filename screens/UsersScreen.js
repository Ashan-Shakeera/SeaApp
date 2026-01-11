import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  Modal 
} from 'react-native';

// Importing local images
import user1 from '../assets/users/user1.jpg';
import user2 from '../assets/users/user2.jpg';
import user3 from '../assets/users/user3.jpg';
import user4 from '../assets/users/user4.jpg';
import user5 from '../assets/users/user5.jpg';

export default function UsersScreen() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const users = [
    { id: '1', name: 'Samantha Peries', profileImage: user1, description: 'Passionate about technology and innovation.' },
    { id: '2', name: 'Samadi Gunadasa', profileImage: user2, description: 'UX Designer and digital artist.' },
    { id: '3', name: 'Nethu Saluna', profileImage: user3, description: 'Software engineer with a love for AI.' },
    { id: '4', name: 'Uththra Kithmini', profileImage: user4, description: 'Mobile app developer & fitness enthusiast.' },
    { id: '5', name: 'Saduni Rashmi', profileImage: user5, description: 'Full-stack developer & music lover.' },
  ];

  // Handle image click to show modal
  const handleImageClick = (image) => {
    setSelectedImage(image);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Logged-in Users</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            {/* Clickable Profile Image */}
            <TouchableOpacity onPress={() => handleImageClick(item.profileImage)}>
              <Image source={item.profileImage} style={styles.profileImage} />
            </TouchableOpacity>

            <View style={styles.userInfo}>
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.userDescription}>{item.description}</Text>
            </View>
          </View>
        )}
      />

      {/* Zoomed Image Modal */}
      <Modal visible={modalVisible} transparent={true} animationType="fade">
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.modalBackground} onPress={() => setModalVisible(false)}>
            <Image source={selectedImage} style={styles.modalImage} />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071E3D',
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#A8DADC',
    textAlign: 'center',
    marginBottom: 20,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#278EA5',
  },
  userInfo: {
    marginLeft: 15,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#071E3D',
  },
  userDescription: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    width: 300,
    height: 300,
    borderRadius: 10,
  },
});
