import { StyleSheet, View, TouchableOpacity, Text, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import auth from '@react-native-firebase/auth';
import { BlurView } from 'expo-blur';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { storage } from './_storage/mmkv';

export default function TabTwoScreen() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Konfirmasi Logout",
      "Apakah Anda yakin ingin keluar?",
      [
        {
          text: "Batal",
          style: "cancel"
        },
        { 
          text: "Logout", 
          onPress: () => {
            auth()
              .signOut()
              .then(() => {
                storage.set('user.isLoggedIn', false);
                storage.set('user.email', '');
                
                router.replace('/');
              })
              .catch(error => {
                Alert.alert('Logout Gagal', error.message);
              });
          },
          style: 'destructive'
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Background Hitam */}
      <View style={styles.background} />
      
      {/* Header dengan Glassmorphism */}
      <BlurView intensity={80} tint="dark" style={styles.header}>
        <Text style={styles.headerTitle}>📱 Menu Utama</Text>
        <Text style={styles.headerSubtitle}>Kelola Data Mahasiswa</Text>
      </BlurView>

      {/* Menu Cards */}
      <View style={styles.menuContainer}>
        {/* Card: Lihat Daftar Mahasiswa */}
        <TouchableOpacity 
          onPress={() => router.push('/mahasiswa')}
          activeOpacity={0.8}
        >
          <BlurView intensity={50} tint="dark" style={styles.menuCard}>
            <IconSymbol size={48} name="list.bullet.rectangle" color="#fff" />
            <Text style={styles.menuCardTitle}>Daftar Mahasiswa</Text>
            <Text style={styles.menuCardSubtitle}>Lihat semua data mahasiswa</Text>
          </BlurView>
        </TouchableOpacity>

        {/* Card: Kelola Mahasiswa */}
        <TouchableOpacity 
          onPress={() => router.push('/manage-mahasiswa')}
          activeOpacity={0.8}
        >
          <BlurView intensity={50} tint="dark" style={styles.menuCard}>
            <IconSymbol size={48} name="pencil.and.list.clipboard" color="#fff" />
            <Text style={styles.menuCardTitle}>Kelola Mahasiswa</Text>
            <Text style={styles.menuCardSubtitle}>Tambah, edit, atau hapus data</Text>
          </BlurView>
        </TouchableOpacity>

        {/* Card: Logout */}
        <TouchableOpacity 
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <BlurView intensity={50} tint="dark" style={[styles.menuCard, styles.logoutCard]}>
            <IconSymbol size={48} name="rectangle.portrait.and.arrow.right" color="#ff6b6b" />
            <Text style={[styles.menuCardTitle, styles.logoutText]}>Logout</Text>
            <Text style={styles.menuCardSubtitle}>Keluar dari aplikasi</Text>
          </BlurView>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: 4,
  },
  menuContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  menuCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  menuCardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginTop: 12,
  },
  menuCardSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 4,
    textAlign: 'center',
  },
  logoutCard: {
    backgroundColor: 'rgba(255, 107, 107, 0.15)',
    borderColor: 'rgba(255, 107, 107, 0.3)',
  },
  logoutText: {
    color: '#ff6b6b',
  },
});
