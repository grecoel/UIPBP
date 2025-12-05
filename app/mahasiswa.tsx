// ============================================
// FILE: mahasiswa.tsx
// DESKRIPSI: Halaman untuk menampilkan daftar mahasiswa dari Firestore
// ============================================
// Fitur:
// 1. Fetch data mahasiswa secara real-time dari Firebase Firestore
// 2. Tampilkan daftar mahasiswa dalam FlatList
// 3. Navigasi ke halaman kelola mahasiswa
// 4. UI glass morphism dengan gradient background
// ============================================

import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  ActivityIndicator, 
  StyleSheet, 
  ListRenderItemInfo,
  TouchableOpacity
} from 'react-native';
import { BlurView } from 'expo-blur';
import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import { useRouter } from 'expo-router';

/**
 * INTERFACE: MahasiswaData
 * DESKRIPSI: Definisi tipe data mahasiswa sesuai struktur Firestore
 */
interface MahasiswaData {
  id: string;        // ID dokumen dari Firestore
  Nama: string;      // Nama mahasiswa
  Nim: string;       // Nomor Induk Mahasiswa
  Prodi: string;     // Program Studi
  Fakultas: string;  // Fakultas
}

const MahasiswaScreen = () => {
  // State untuk loading indicator
  const [loading, setLoading] = useState<boolean>(true);
  // State untuk menyimpan array data mahasiswa
  const [mahasiswa, setMahasiswa] = useState<MahasiswaData[]>([]);
  const router = useRouter();

  /**
   * EFFECT: Fetch Data Mahasiswa
   * DESKRIPSI: Subscribe ke collection 'mahasiswa' di Firestore
   * - onSnapshot = real-time listener, otomatis update jika ada perubahan data
   * - Cleanup function untuk unsubscribe saat komponen unmount
   */
  useEffect(() => {
    const subscriber = firestore()
      .collection('mahasiswa')
      .onSnapshot((querySnapshot: FirebaseFirestoreTypes.QuerySnapshot) => {
        const listMahasiswa: MahasiswaData[] = [];

        // Loop setiap dokumen yang ada
        querySnapshot.forEach((documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot) => {
          // Ambil data dan casting ke tipe MahasiswaData (tanpa id)
          const data = documentSnapshot.data() as Omit<MahasiswaData, 'id'>;

          // Push ke array dengan menambahkan id dokumen
          listMahasiswa.push({
            ...data,
            id: documentSnapshot.id,
          });
        });

        setMahasiswa(listMahasiswa);
        setLoading(false);
      });

    // Cleanup: Unsubscribe saat komponen di-unmount
    return () => subscriber();
  }, []);

  // Tampilkan loading spinner saat data belum siap
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>Memuat data mahasiswa...</Text>
      </View>
    );
  }

  /**
   * FUNGSI: renderMahasiswaItem
   * DESKRIPSI: Render setiap item mahasiswa dalam FlatList
   * PARAMETER: item - data mahasiswa
   */
  const renderMahasiswaItem = ({ item }: ListRenderItemInfo<MahasiswaData>) => (
    <BlurView intensity={50} tint="dark" style={styles.itemCard}>
      <View style={styles.itemContent}>
        <Text style={styles.itemNama}>{item.Nama}</Text>
        <View style={styles.itemDetail}>
          <Text style={styles.itemLabel}>NIM:</Text>
          <Text style={styles.itemValue}>{item.Nim}</Text>
        </View>
        <View style={styles.itemDetail}>
          <Text style={styles.itemLabel}>Prodi:</Text>
          <Text style={styles.itemValue}>{item.Prodi}</Text>
        </View>
        <View style={styles.itemDetail}>
          <Text style={styles.itemLabel}>Fakultas:</Text>
          <Text style={styles.itemValue}>{item.Fakultas}</Text>
        </View>
      </View>
    </BlurView>
  );

  return (
    <View style={styles.container}>
      {/* Background Hitam Solid */}
      <View style={styles.background} />

      {/* Header */}
      <BlurView intensity={80} tint="dark" style={styles.header}>
        <Text style={styles.headerTitle}>📚 Daftar Mahasiswa</Text>
        <Text style={styles.headerSubtitle}>Total: {mahasiswa.length} mahasiswa</Text>
      </BlurView>

      {/* Tombol Kelola Mahasiswa */}
      <TouchableOpacity 
        onPress={() => router.push('/manage-mahasiswa')}
        activeOpacity={0.8}
        style={styles.manageButtonWrapper}
      >
        <BlurView intensity={50} tint="dark" style={styles.manageButton}>
          <Text style={styles.manageButtonText}>➕ Kelola Mahasiswa</Text>
        </BlurView>
      </TouchableOpacity>

      {/* List Mahasiswa */}
      <FlatList
        data={mahasiswa}
        keyExtractor={(item: MahasiswaData) => item.id}
        renderItem={renderMahasiswaItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default MahasiswaScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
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
  manageButtonWrapper: {
    marginHorizontal: 20,
    marginVertical: 16,
  },
  manageButton: {
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  manageButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  itemCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  itemContent: {
    padding: 20,
  },
  itemNama: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  itemDetail: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  itemLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
    width: 80,
  },
  itemValue: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '400',
    flex: 1,
  },
});
