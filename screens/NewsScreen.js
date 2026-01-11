import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Modal, TextInput, Alert, ScrollView, Animated, Easing
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

export default function NewsScreen() {
  const [newsData, setNewsData] = useState([
    {
      id: '1',
      title: 'Massive Ocean Cleanup Success!',
      description: 'Over 50,000 kg of plastic removed from the Pacific Ocean.',
      image: require('../assets/images/news1.jpg'),
    },
    {
      id: '2',
      title: 'Marine Life Rescue Mission',
      description: 'Volunteers rescued over 200 marine animals affected by pollution.',
      image: require('../assets/images/news2.jpg'),
    },
    {
      id: '3',
      title: 'New Technology for Ocean Cleanup',
      description: 'A startup develops AI-powered robots to clean plastic waste.',
      image: require('../assets/images/news3.jpg'),
    },
    {
      id: '4',
      title: 'Beach Cleanup in California',
      description: 'Over 10,000 volunteers participated in a large-scale cleanup event.',
      image: require('../assets/images/news4.jpg'),
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const fadeAnim = useState(new Animated.Value(0))[0];

  // Function to pick an image
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // Function to add news
  const addNews = () => {
    if (!title || !description || !image) {
      Alert.alert('Missing Fields', 'All fields including an image are required.');
      return;
    }

    const newNews = {
      id: Math.random().toString(),
      title,
      description,
      image: { uri: image },
    };

    setNewsData([...newsData, newNews]);
    setModalVisible(false);
    setTitle('');
    setDescription('');
    setImage(null);
  };

  // Function to delete news
  const deleteNews = (id) => {
    Alert.alert('Delete News', 'Are you sure you want to delete this news?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', onPress: () => setNewsData(newsData.filter((news) => news.id !== id)) },
    ]);
  };

  // Animation for modal
  const animateModal = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={newsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Animated.View style={[styles.newsItem, { opacity: fadeAnim }]}>
            <Image source={item.image} style={styles.newsImage} />
            <View style={styles.textContainer}>
              <Text style={styles.newsTitle}>{item.title}</Text>
              <Text style={styles.newsDescription}>{item.description}</Text>
            </View>
            <TouchableOpacity style={styles.deleteButton} onPress={() => deleteNews(item.id)}>
              <Ionicons name="trash-outline" size={24} color="white" />
            </TouchableOpacity>
          </Animated.View>
        )}
      />

      {/* Add News Button */}
      <TouchableOpacity style={styles.addButton} onPress={() => { setModalVisible(true); animateModal(); }}>
        <Ionicons name="add-circle" size={50} color="#278EA5" />
      </TouchableOpacity>

      {/* Add News Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <ScrollView contentContainerStyle={styles.modalContent}>
            <Text style={styles.modalTitle}>Add News</Text>

            <TextInput
              style={styles.input}
              placeholder="Title"
              placeholderTextColor="#999"
              value={title}
              onChangeText={setTitle}
            />
            <TextInput
              style={styles.input}
              placeholder="Description"
              placeholderTextColor="#999"
              value={description}
              onChangeText={setDescription}
              multiline
            />

            <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
              <Text style={styles.imagePickerText}>Pick an Image</Text>
            </TouchableOpacity>
            {image && <Image source={{ uri: image }} style={styles.previewImage} />}

            <TouchableOpacity style={styles.submitButton} onPress={addNews}>
              <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Cancel</Text>
            </TouchableOpacity>
          </ScrollView>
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
  newsItem: {
    backgroundColor: '#fff',
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  newsImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  textContainer: {
    padding: 20,
  },
  newsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#071E3D',
    marginBottom: 10,
  },
  newsDescription: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  deleteButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#E63946',
    padding: 10,
    borderRadius: 20,
    elevation: 3,
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#fff',
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 15,
    width: '90%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#071E3D',
    textAlign: 'center',
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    marginBottom: 20,
    fontSize: 16,
    padding: 10,
    color: '#333',
  },
  imagePicker: {
    backgroundColor: '#278EA5',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 10,
    elevation: 3,
  },
  imagePickerText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  previewImage: {
    width: '100%',
    height: 150,
    marginTop: 10,
    borderRadius: 10,
  },
  submitButton: {
    backgroundColor: '#278EA5',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    elevation: 3,
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  closeButton: {
    backgroundColor: '#E63946',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
});