// ============================================
// FILE: manage-mahasiswa.tsx
// DESKRIPSI: Halaman untuk kelola (CRUD) data mahasiswa di Firestore
// ============================================
// Fitur:
// 1. CREATE - Tambah mahasiswa baru ke Firestore
// 2. READ - Cari mahasiswa berdasarkan NIM
// 3. UPDATE - Update data mahasiswa yang sudah ada
// 4. DELETE - Hapus data mahasiswa
// 5. Navigasi ke halaman daftar mahasiswa
// 6. UI glass morphism dengan gradient background
// ============================================

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Alert, 
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import { BlurView } from 'expo-blur';
import firestore from '@react-native-firebase/firestore';
import { useRouter } from 'expo-router';

/**
 * INTERFACE: MahasiswaData
 * DESKRIPSI: Definisi struktur data mahasiswa sesuai Firestore
 */
interface MahasiswaData {
  Nama: string;      // Nama mahasiswa
  Nim: string;       // Nomor Induk Mahasiswa (primary key untuk search)
  Prodi: string;     // Program Studi
  Fakultas: string;  // Fakultas
}

const ManageMahasiswaScreen = () => {
  // State untuk menyimpan input dari form
  const [nama, setNama] = useState<string>('');
  const [nim, setNim] = useState<string>('');
  const [prodi, setProdi] = useState<string>('');
  const [fakultas, setFakultas] = useState<string>('');
  const router = useRouter();

  /**
   * FUNGSI: handleAddMahasiswa
   * DESKRIPSI: Menambahkan data mahasiswa baru ke Firestore
   * VALIDASI: Semua field harus diisi
   * RETURN: Alert sukses/error
   */
  const handleAddMahasiswa = async () => {
    // Validasi: cek semua field terisi
    if (!nama || !nim || !prodi || !fakultas) {
      Alert.alert('Error', 'Semua field harus diisi!');
      return;
    }

    try {
      // Tambahkan dokumen baru ke collection 'mahasiswa'
      await firestore()
        .collection('mahasiswa')
        .add({
          Nama: nama,
          Nim: nim,
          Prodi: prodi,
          Fakultas: fakultas,
          createdAt: firestore.FieldValue.serverTimestamp(), // Timestamp otomatis
        });
      
      Alert.alert('Berhasil!', 'Data mahasiswa berhasil ditambahkan!');
      
      // Reset semua input field
      resetForm();
    } catch (error: any) {
      Alert.alert('', error.message);
    }
  };

  /**
   * FUNGSI: handleUpdateMahasiswa
   * DESKRIPSI: Update data mahasiswa yang sudah ada
   * ALUR:
   * 1. Cari dokumen berdasarkan NIM
   * 2. Update field yang diisi (partial update)
   * 3. Alert sukses/error
   */
  const handleUpdateMahasiswa = async () => {
    if (!nim) {
      Alert.alert('Error', 'NIM harus diisi untuk update!');
      return;
    }

    try {
      // Query Firestore untuk mencari dokumen dengan NIM tertentu
      const querySnapshot = await firestore()
        .collection('mahasiswa')
        .where('Nim', '==', nim)
        .get();

      // Cek apakah data ditemukan
      if (querySnapshot.empty) {
        Alert.alert('Tidak Ditemukan', 'Mahasiswa dengan NIM tersebut tidak ditemukan!');
        return;
      }

      // Siapkan object update (hanya field yang diisi)
      const updateData: Partial<MahasiswaData> = {};
      if (nama) updateData.Nama = nama;
      if (prodi) updateData.Prodi = prodi;
      if (fakultas) updateData.Fakultas = fakultas;

      // Update dokumen pertama yang ditemukan
      await querySnapshot.docs[0].ref.update(updateData);
      
      Alert.alert('Berhasil! ✅', 'Data mahasiswa berhasil diupdate!');
      resetForm();
    } catch (error: any) {
      Alert.alert('Error ❌', error.message);
    }
  };

  /**
   * FUNGSI: handleDeleteMahasiswa
   * DESKRIPSI: Hapus data mahasiswa dari Firestore
   * ALUR:
   * 1. Cari dokumen berdasarkan NIM
   * 2. Hapus dokumen
   * 3. Alert sukses/error
   */
  const handleDeleteMahasiswa = async () => {
    if (!nim) {
      Alert.alert('Error ❌', 'NIM harus diisi untuk delete!');
      return;
    }

    try {
      // Query untuk cari dokumen
      const querySnapshot = await firestore()
        .collection('mahasiswa')
        .where('Nim', '==', nim)
        .get();

      if (querySnapshot.empty) {
        Alert.alert('Tidak Ditemukan ⚠️', 'Mahasiswa dengan NIM tersebut tidak ditemukan!');
        return;
      }

      // Hapus dokumen
      await querySnapshot.docs[0].ref.delete();
      
      Alert.alert('Berhasil! ✅', 'Data mahasiswa berhasil dihapus!');
      resetForm();
    } catch (error: any) {
      Alert.alert('Error ❌', error.message);
    }
  };

  /**
   * FUNGSI: handleSearchMahasiswa
   * DESKRIPSI: Cari dan tampilkan data mahasiswa berdasarkan NIM
   * ALUR:
   * 1. Query Firestore by NIM
   * 2. Jika ditemukan, populate form dengan data yang ada
   * 3. Alert info
   */
  const handleSearchMahasiswa = async () => {
    if (!nim) {
      Alert.alert('Error ❌', 'NIM harus diisi untuk search!');
      return;
    }

    try {
      const querySnapshot = await firestore()
        .collection('mahasiswa')
        .where('Nim', '==', nim)
        .get();

      if (querySnapshot.empty) {
        Alert.alert('Tidak Ditemukan ⚠️', 'Mahasiswa dengan NIM tersebut tidak ditemukan!');
        // Reset field lain
        setNama('');
        setProdi('');
        setFakultas('');
        return;
      }

      // Ambil data dan populate form
      const data = querySnapshot.docs[0].data() as MahasiswaData;
      setNama(data.Nama);
      setProdi(data.Prodi);
      setFakultas(data.Fakultas);
      
      Alert.alert('Ditemukan! 🔍', `Data mahasiswa:\n${data.Nama}\n${data.Prodi}\n${data.Fakultas}`);
    } catch (error: any) {
      Alert.alert('Error ❌', error.message);
    }
  };

  /**
   * FUNGSI: resetForm
   * DESKRIPSI: Reset semua input field ke string kosong
   */
  const resetForm = () => {
    setNama('');
    setNim('');
    setProdi('');
    setFakultas('');
  };

  return (
    <View style={styles.container}>
      {/* Background Hitam Solid */}
      <View style={styles.background} />

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <BlurView intensity={80} tint="dark" style={styles.header}>
          <Text style={styles.headerTitle}>🎓 Kelola Mahasiswa</Text>
          <Text style={styles.headerSubtitle}>Create, Read, Update, Delete</Text>
        </BlurView>

        {/* Form Card */}
        <BlurView intensity={50} tint="dark" style={styles.formCard}>
          {/* NIM Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>NIM (Kunci Aksi)</Text>
            <TextInput
              style={styles.input}
              placeholder="NIM untuk mencari, update, atau hapus"
              placeholderTextColor="rgba(255, 255, 255, 0.5)"
              value={nim}
              onChangeText={setNim}
              selectionColor="#fff"
            />
          </View>

          {/* Nama Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Nama Lengkap</Text>
            <TextInput
              style={styles.input}
              placeholder="Nama baru atau yang akan diupdate"
              placeholderTextColor="rgba(255, 255, 255, 0.5)"
              value={nama}
              onChangeText={setNama}
              selectionColor="#fff"
            />
          </View>

          {/* Prodi Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Program Studi</Text>
            <TextInput
              style={styles.input}
              placeholder="Prodi baru atau yang akan diupdate"
              placeholderTextColor="rgba(255, 255, 255, 0.5)"
              value={prodi}
              onChangeText={setProdi}
              selectionColor="#fff"
            />
          </View>

          {/* Fakultas Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Fakultas</Text>
            <TextInput
              style={styles.input}
              placeholder="Fakultas baru atau yang akan diupdate"
              placeholderTextColor="rgba(255, 255, 255, 0.5)"
              value={fakultas}
              onChangeText={setFakultas}
              selectionColor="#fff"
            />
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity onPress={handleSearchMahasiswa} style={[styles.actionButton, styles.searchButton]}>
              <Text style={styles.buttonText}>🔍 Cari</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleAddMahasiswa} style={[styles.actionButton, styles.addButton]}>
              <Text style={styles.buttonText}>➕ Tambah</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleUpdateMahasiswa} style={[styles.actionButton, styles.updateButton]}>
              <Text style={styles.buttonText}>✏️ Update</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDeleteMahasiswa} style={[styles.actionButton, styles.deleteButton]}>
              <Text style={styles.buttonText}>🗑️ Hapus</Text>
            </TouchableOpacity>
          </View>

          {/* View List Button */}
          <TouchableOpacity 
            onPress={() => router.push('/mahasiswa')}
            style={styles.viewListButton}
          >
            <Text style={styles.buttonText}>📋 Lihat Daftar Mahasiswa</Text>
          </TouchableOpacity>
        </BlurView>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
    marginBottom: 20,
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
  formCard: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 30,
    padding: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  inputWrapper: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    height: 52,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  buttonGroup: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%', // Two buttons per row
    marginBottom: 12,
    borderWidth: 1,
  },
  searchButton: {
    backgroundColor: 'rgba(52, 152, 219, 0.3)',
    borderColor: 'rgba(52, 152, 219, 0.5)',
  },
  addButton: {
    backgroundColor: 'rgba(46, 204, 113, 0.3)',
    borderColor: 'rgba(46, 204, 113, 0.5)',
  },
  updateButton: {
    backgroundColor: 'rgba(241, 196, 15, 0.3)',
    borderColor: 'rgba(241, 196, 15, 0.5)',
  },
  deleteButton: {
    backgroundColor: 'rgba(231, 76, 60, 0.3)',
    borderColor: 'rgba(231, 76, 60, 0.5)',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  viewListButton: {
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
});

export default ManageMahasiswaScreen;
