// ============================================
// FILE: mmkv.ts
// DESKRIPSI: Inisialisasi MMKV storage untuk menyimpan data lokal
// ============================================
// MMKV adalah library penyimpanan key-value yang sangat cepat
// Digunakan untuk menyimpan informasi login user (email, status login)
// ============================================

import { createMMKV } from 'react-native-mmkv';

// Membuat instance MMKV default untuk penyimpanan lokal
export const storage = createMMKV();