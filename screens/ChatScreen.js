import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker'; // Import expo-image-picker

export default function ChatScreen() {
  const [receiverId, setReceiverId] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  // Function to handle sending a text message
  const handleSendText = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message,
        sender: 'You',
        timestamp: new Date().toLocaleTimeString(),
        type: 'text',
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  // Function to handle sending an image
  const handleSendImage = async () => {
    // Request permission to access the media library
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    // Launch the image picker
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const newImageUri = result.assets[0].uri; // Get the selected image URI

      const newMessage = {
        id: messages.length + 1,
        image: newImageUri,
        sender: 'You',
        timestamp: new Date().toLocaleTimeString(),
        type: 'image',
      };
      setMessages([...messages, newMessage]);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Receiver ID Input */}
      <View style={styles.receiverInputContainer}>
        <TextInput
          style={styles.receiverInput}
          placeholder="Enter Receiver ID"
          placeholderTextColor="#999"
          value={receiverId}
          onChangeText={setReceiverId}
        />
      </View>

      {/* Chat Messages */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={item.sender === 'You' ? styles.sentMessage : styles.receivedMessage}>
            {item.type === 'text' ? (
              <Text style={styles.messageText}>{item.text}</Text>
            ) : (
              <Image source={{ uri: item.image }} style={styles.messageImage} />
            )}
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </View>
        )}
        contentContainerStyle={styles.messagesContainer}
      />

      {/* Message Input and Send Buttons */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          placeholderTextColor="#999"
          value={message}
          onChangeText={setMessage}
          multiline
        />
        <TouchableOpacity onPress={handleSendText} style={styles.sendButton}>
          <Ionicons name="send" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSendImage} style={styles.imageButton}>
          <Ionicons name="image" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071E3D',
  },
  receiverInputContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2E4A',
  },
  receiverInput: {
    backgroundColor: '#1F2E4A',
    padding: 10,
    borderRadius: 10,
    color: '#fff',
  },
  messagesContainer: {
    padding: 10,
  },
  sentMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#278EA5',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    maxWidth: '80%',
  },
  receivedMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#1F2E4A',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    maxWidth: '80%',
  },
  messageText: {
    color: '#fff',
    fontSize: 16,
  },
  messageImage: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  timestamp: {
    fontSize: 12,
    color: '#ccc',
    marginTop: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#1F2E4A',
    backgroundColor: '#071E3D',
  },
  input: {
    flex: 1,
    backgroundColor: '#1F2E4A',
    padding: 10,
    borderRadius: 10,
    color: '#fff',
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: '#278EA5',
    padding: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageButton: {
    backgroundColor: '#278EA5',
    padding: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
});