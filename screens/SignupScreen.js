import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function SignupScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      
      <TextInput 
        style={styles.input} 
        placeholder="Full Name" 
        placeholderTextColor="#aaa" 
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Username" 
        placeholderTextColor="#aaa" 
      />

      <TextInput 
        style={styles.input} 
        placeholder="Email Address" 
        placeholderTextColor="#aaa" 
        keyboardType="email-address"
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Country" 
        placeholderTextColor="#aaa" 
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Phone Number" 
        placeholderTextColor="#aaa" 
        keyboardType="phone-pad"
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Profile Description" 
        placeholderTextColor="#aaa" 
        multiline
        numberOfLines={4}
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Password" 
        placeholderTextColor="#aaa" 
        secureTextEntry
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Confirm Password" 
        placeholderTextColor="#aaa" 
        secureTextEntry
      />
      
      {/* Sign Up Button */}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
      
      {/* Login Navigation Link */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={[styles.footerText, styles.linkText]}>Login here</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#071E3D',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#278EA5',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#278EA5',
    borderRadius: 8,
    paddingVertical: 15,
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: '#888',
  },
  linkText: {
    color: '#278EA5',
    fontWeight: 'bold',
  },
});
