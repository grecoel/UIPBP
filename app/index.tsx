// ============================================
// FILE: index.tsx (Login Screen)
// DESKRIPSI: Halaman login dan registrasi dengan Firebase Authentication
// ============================================
// Fitur:
// 1. Sign Up (Registrasi) - membuat user baru di Firebase Auth
// 2. Login - autentikasi user dengan email & password
// 3. Simpan informasi login ke MMKV storage setelah berhasil login
// 4. Navigasi otomatis ke halaman manage-mahasiswa setelah login
// ============================================

import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Alert, 
  StyleSheet, 
  Text, 
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Dimensions
} from 'react-native';
import { BlurView } from 'expo-blur';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { useRouter } from 'expo-router';
import { storage } from './_storage/mmkv';

const { width } = Dimensions.get('window');

const LoginScreen = () => {
  // State untuk menyimpan input email dan password dari user
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const router = useRouter();

  /**
   * FUNGSI: handleSignUp
   * DESKRIPSI: Mendaftarkan user baru menggunakan Firebase Authentication
   * PARAMETER: Menggunakan state email dan password
   */
  const handleSignUp = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan password harus diisi.');
      return;
    }
    auth()
      .createUserWithEmailAndPassword(email, password)
      .then(() => {
        Alert.alert('Berhasil!', 'Akun berhasil dibuat. Silakan login.');
      })
      .catch((error: any) => {
        Alert.alert('Error', error.message);
      });
  };

  /**
   * FUNGSI: handleLogin
   * DESKRIPSI: Login user dengan Firebase Auth dan simpan info ke MMKV
   * ALUR:
   * 1. Autentikasi dengan Firebase
   * 2. Simpan email dan status login ke MMKV
   * 3. Navigasi ke halaman manage-mahasiswa
   */
  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan password harus diisi.');
      return;
    }
    auth()
      .signInWithEmailAndPassword(email, password)
      .then((userCredential: FirebaseAuthTypes.UserCredential) => {
        Alert.alert('Login Berhasil! ', 'Selamat datang kembali!');
        
        storage.set('user.email', userCredential.user.email ?? '');
        storage.set('user.isLoggedIn', true);
        
        router.push('/mahasiswa');
      })
      .catch((error: any) => {
        Alert.alert('Login Gagal', error.message);
      });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Background Hitam Solid */}
      <View style={styles.background} />

      {/* Glass Card Container */}
      <BlurView intensity={50} tint="dark" style={styles.glassCard}>
        {/* Header */}
        <Text style={styles.title}>Selamat Datang</Text>
        <Text style={styles.subtitle}>Silakan login atau daftar</Text>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="rgba(255, 255, 255, 0.5)"
            onChangeText={setEmail}
            value={email}
            keyboardType="email-address"
            autoCapitalize="none"
            selectionColor="#fff"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="rgba(255, 255, 255, 0.5)"
            onChangeText={setPassword}
            value={password}
            secureTextEntry
            selectionColor="#fff"
          />
        </View>

        {/* Login Button */}
        <TouchableOpacity onPress={handleLogin} activeOpacity={0.8} style={styles.button}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* Sign Up Button */}
        <TouchableOpacity 
          onPress={handleSignUp} 
          activeOpacity={0.8}
          style={styles.secondaryButton}
        >
          <Text style={styles.secondaryButtonText}>Daftar Akun Baru</Text>
        </TouchableOpacity>
      </BlurView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  glassCard: {
    width: width * 0.9,
    maxWidth: 400,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 30,
    padding: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    height: 56,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  button: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryButtonText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default LoginScreen;