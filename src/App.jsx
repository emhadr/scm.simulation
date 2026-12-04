import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Layers, Plus, Trash2, Download, Play, Pause, CheckCircle2, AlertTriangle,
  ShieldCheck, Cpu, Radio, Database, Truck, Warehouse, Sprout,
  Store, Recycle, QrCode, Activity, Eye, Sun, Moon, ZoomIn, ZoomOut,
  Maximize2, Info, FileText, Share2, Sliders, ArrowRight, RefreshCw,
  Box, Lock, Smartphone, HelpCircle, Check, X, Sparkles, Compass,
  BarChart3, Network, Server, Wifi, Navigation, ChevronLeft, ChevronRight,
  ChevronUp, ChevronDown, FastForward, Globe, Key, Shield, Zap,
  Bot, Cog, HeartPulse, Stethoscope, Factory, Syringe, HardHat,
  Thermometer, Wrench, Edit3, Monitor
} from 'lucide-react';

// ============================================================================
// 1. KATALOG KOMPONEN BERDASARKAN JENIS TEKNOLOGI (BUKAN INDUSTRI)
// ============================================================================
const INITIAL_COMPONENT_CATALOG = [
  // --- GRUP 1: Komputasi Edge & Mikrokontroler ---
  {
    id: 'esp32', category: 'Komputasi Edge & Mikrokontroler',
    name: 'ESP32 (Wi-Fi/BLE)', shortDesc: 'MCU hemat daya dengan Wi-Fi & BLE untuk node sensor',
    badge: 'MCU', accent: '#2563eb', icon: Cpu, isoType: 'chip',
    defaultRole: 'Membaca sensor, memfilter data di edge, lalu mengirim telemetri via Wi-Fi/BLE.',
    defaultDataPoint: 'Pin ADC/I2C/SPI, RSSI Wi-Fi & level baterai',
    defaultSecurity: 'Secure Boot, flash encryption & TLS 1.3'
  },
  {
    id: 'stm32', category: 'Komputasi Edge & Mikrokontroler',
    name: 'STM32 (Industrial Low-Power)', shortDesc: 'Mikrokontroler industrial untuk kontrol real-time',
    badge: 'MCU', accent: '#0f766e', icon: Cpu, isoType: 'chip',
    defaultRole: 'Menjalankan kontrol loop real-time pada aktuator dan sensor industrial.',
    defaultDataPoint: 'Register ADC, timer PWM & bus CAN/RS-485',
    defaultSecurity: 'Hardware root-of-trust & firmware terverifikasi'
  },
  {
    id: 'arduino-industrial', category: 'Komputasi Edge & Mikrokontroler',
    name: 'Arduino Industrial', shortDesc: 'Board prototipe cepat untuk akuisisi sensor lapangan',
    badge: 'MCU', accent: '#0ea5e9', icon: Cpu, isoType: 'chip',
    defaultRole: 'Menghubungkan sensor sederhana dan modul relay pada stasiun pilot.',
    defaultDataPoint: 'Pin digital/analog, modul shield & serial log',
    defaultSecurity: 'Firmware signing & isolasi jaringan perangkat'
  },
  {
    id: 'raspberry-pi', category: 'Komputasi Edge & Mikrokontroler',
    name: 'Raspberry Pi 4/5', shortDesc: 'Edge computer Linux untuk gateway lokal & dashboard ringan',
    badge: 'Edge', accent: '#be123c', icon: Cpu, isoType: 'chip',
    defaultRole: 'Menjalankan broker MQTT, buffer data, dan visualisasi lokal di gudang.',
    defaultDataPoint: 'Port USB/Ethernet, suhu CPU & kapasitas penyimpanan',
    defaultSecurity: 'SSH key-based, firewall & enkripsi disk'
  },
  {
    id: 'edge-ai-compute', category: 'Komputasi Edge & Mikrokontroler',
    name: 'Edge AI Compute (Jetson Nano/Orin/Xavier)', shortDesc: 'Akselerator GPU untuk inferensi visi & robotika',
    badge: 'Edge AI', accent: '#6d28d9', icon: Cpu, isoType: 'chip',
    defaultRole: 'Menjalankan model YOLO, SLAM, dan sensor fusion secara real-time di lokasi.',
    defaultDataPoint: 'Frame kamera, tensor inferensi & utilisasi GPU',
    defaultSecurity: 'Secure boot, model terenkripsi & OTA bertanda tangan'
  },
  {
    id: 'embedded-node', category: 'Komputasi Edge & Mikrokontroler',
    name: 'Embedded Node (Generic ESP32/STM32)', shortDesc: 'Mikrokontroler akuisisi sensor & edge filtering lokal',
    badge: 'Hardware', accent: '#2563eb', icon: Cpu, isoType: 'chip',
    defaultRole: 'Membaca sensor fisik lapangan, kalibrasi, dan buffering data saat offline.',
    defaultDataPoint: 'Pin ADC, I2C, SPI pada kemasan atau boks kargo',
    defaultSecurity: 'Hardware Root-of-Trust, Secure Boot & TLS 1.3'
  },

  // --- GRUP 2: Sensor & Akuisisi Data ---
  {
    id: 'sensor-th', category: 'Sensor & Akuisisi Data',
    name: 'Sensor Suhu, Kelembapan & Tekanan (DHT22/SHT31/BME280)', shortDesc: 'Monitoring kondisi lingkungan gudang & kargo',
    badge: 'Sensor', accent: '#0891b2', icon: Thermometer, isoType: 'sensor',
    defaultRole: 'Mengukur suhu, RH, dan tekanan udara sebagai indikator kualitas penyimpanan.',
    defaultDataPoint: 'Suhu (°C), kelembapan (%), tekanan (hPa), timestamp',
    defaultSecurity: 'Token perangkat & validasi integritas data'
  },
  {
    id: 'sensor-gas', category: 'Sensor & Akuisisi Data',
    name: 'Sensor Gas MQ-series / Etilen', shortDesc: 'Deteksi dini pembusukan & kebocoran gas',
    badge: 'Sensor', accent: '#14b8a6', icon: Activity, isoType: 'sensor',
    defaultRole: 'Mendeteksi konsentrasi gas etilen/CO2 sebagai penanda pematangan berlebih.',
    defaultDataPoint: 'Konsentrasi gas (ppm), ambang alarm & tren',
    defaultSecurity: 'Kalibrasi terverifikasi & log sensor anti-tamper'
  },
  {
    id: 'load-cell-hx711', category: 'Sensor & Akuisisi Data',
    name: 'Load Cell / HX711', shortDesc: 'Timbangan otomatis & verifikasi berat kargo',
    badge: 'Sensor', accent: '#0d9488', icon: Activity, isoType: 'sensor',
    defaultRole: 'Mengukur berat aktual barang untuk validasi kuantitas dan deteksi susut.',
    defaultDataPoint: 'Berat (kg), zero-offset & kalibrasi timbangan',
    defaultSecurity: 'Segel kalibrasi digital & akses operator'
  },
  {
    id: 'mpu6050', category: 'Sensor & Akuisisi Data',
    name: 'Akselerometer & Giroskop MPU6050', shortDesc: 'Deteksi benturan & getaran kargo',
    badge: 'Sensor', accent: '#0284c7', icon: Sliders, isoType: 'sensor',
    defaultRole: 'Merekam guncangan dan kemiringan selama transit untuk bukti penanganan.',
    defaultDataPoint: 'Akselerasi (g), rotasi (deg/s) & event impact',
    defaultSecurity: 'Tanda tangan log getaran & timestamp aman'
  },
  {
    id: 'imu', category: 'Sensor & Akuisisi Data',
    name: 'IMU (Inertial Measurement Unit)', shortDesc: 'Sensor fusion 9-DOF untuk navigasi robot',
    badge: 'Sensor', accent: '#7c3aed', icon: Compass, isoType: 'sensor',
    defaultRole: 'Menyediakan orientasi dan akselerasi presisi bagi robot otonom.',
    defaultDataPoint: 'Quaternion, sudut roll/pitch/yaw & bias drift',
    defaultSecurity: 'Kalibrasi tersimpan & validasi data sensor'
  },
  {
    id: 'lidar', category: 'Sensor & Akuisisi Data',
    name: 'LiDAR 2D/3D', shortDesc: 'Pemetaan jarak & obstacle avoidance robot',
    badge: 'Sensor', accent: '#4f46e5', icon: Navigation, isoType: 'sensor',
    defaultRole: 'Memindai kontur lingkungan untuk navigasi dan deteksi rintangan.',
    defaultDataPoint: 'Point cloud, jarak (m) & intensitas pantulan',
    defaultSecurity: 'Enkripsi stream sensor & autentikasi node'
  },
  {
    id: 'rgbd-camera', category: 'Sensor & Akuisisi Data',
    name: 'Kamera RGB-D (Intel RealSense / OAK-D)', shortDesc: 'Persepsi kedalaman untuk pick-and-place',
    badge: 'Sensor', accent: '#6d28d9', icon: Eye, isoType: 'sensor',
    defaultRole: 'Mengenali objek dan estimasi pose 3D untuk manipulator robot.',
    defaultDataPoint: 'Frame RGB, depth map & bounding box objek',
    defaultSecurity: 'Enkripsi video & kontrol akses stream'
  },
  {
    id: 'wheel-encoder', category: 'Sensor & Akuisisi Data',
    name: 'Wheel Encoder', shortDesc: 'Odometer roda untuk estimasi posisi AGV/AMR',
    badge: 'Sensor', accent: '#ea580c', icon: Cog, isoType: 'sensor',
    defaultRole: 'Mengukur putaran roda untuk odometri dan kontrol kecepatan.',
    defaultDataPoint: 'Tick encoder, kecepatan (m/s) & jarak tempuh',
    defaultSecurity: 'Validasi sinyal & kalibrasi roda'
  },
  {
    id: 'force-torque', category: 'Sensor & Akuisisi Data',
    name: 'Force/Torque Sensor (End-Effector)', shortDesc: 'Kontrol gaya cengkeram halus pada gripper',
    badge: 'Sensor', accent: '#d97706', icon: Activity, isoType: 'sensor',
    defaultRole: 'Mengukur gaya dan torsi ujung lengan untuk perakitan/pemanenan presisi.',
    defaultDataPoint: 'Gaya (N), torsi (Nm) & threshold slip',
    defaultSecurity: 'Kalibrasi tersegel & monitoring anomali'
  },
  {
    id: 'gps-gnss', category: 'Sensor & Akuisisi Data',
    name: 'Modul GPS/GNSS (NEO-6M / NEO-8M)', shortDesc: 'Pelacakan posisi armada & aset di lapangan',
    badge: 'Sensor', accent: '#059669', icon: Navigation, isoType: 'sensor',
    defaultRole: 'Memberikan koordinat real-time untuk pelacakan dan geofencing.',
    defaultDataPoint: 'Latitude, longitude, kecepatan & akurasi (HDOP)',
    defaultSecurity: 'Integritas sinyal & enkripsi data lokasi'
  },
  {
    id: 'iot-sensor', category: 'Sensor & Akuisisi Data',
    name: 'Sensor Lingkungan Multiparameter', shortDesc: 'Deteksi suhu, kelembaban, gas etilen & guncangan',
    badge: 'IoT', accent: '#0891b2', icon: Radio, isoType: 'sensor',
    defaultRole: 'Mendeteksi suhu abnormal, kelembaban relatif, dan gas pematangan secara kontinu.',
    defaultDataPoint: 'Probe sensor presisi tinggi (SHT35, Gas VOC, Akselerometer)',
    defaultSecurity: 'Per-device token HMAC autentikasi paket'
  },

  // --- GRUP 3: Auto-ID, Tagging & Pelacakan ---
  {
    id: 'qr-barcode-label', category: 'Auto-ID, Tagging & Pelacakan',
    name: 'Label QR Code / Barcode 2D', shortDesc: 'Identitas unik lot pada kemasan & dokumen',
    badge: 'Auto-ID', accent: '#4f46e5', icon: QrCode, isoType: 'qr',
    defaultRole: 'Menyimpan ID lot, tanggal kedaluwarsa, dan tautan riwayat produk.',
    defaultDataPoint: 'Payload QR, ID lot & versi skema data',
    defaultSecurity: 'Tanda tangan digital pada payload QR'
  },
  {
    id: 'uhf-rfid-tag', category: 'Auto-ID, Tagging & Pelacakan',
    name: 'Passive UHF RFID Tag', shortDesc: 'Tag palet untuk pembacaan massal jarak jauh',
    badge: 'Auto-ID', accent: '#7c3aed', icon: Box, isoType: 'qr',
    defaultRole: 'Memungkinkan inventarisasi otomatis tanpa kontak langsung di dermaga.',
    defaultDataPoint: 'EPC ID, memori tag & kekuatan sinyal balik',
    defaultSecurity: 'Tag anti-kloning dengan EPC terkunci'
  },
  {
    id: 'nfc-tag', category: 'Auto-ID, Tagging & Pelacakan',
    name: 'Active NFC Tag', shortDesc: 'Tag pintar dengan sensor & transfer data dua arah',
    badge: 'Auto-ID', accent: '#8b5cf6', icon: Smartphone, isoType: 'qr',
    defaultRole: 'Mencatat kondisi dan serah-terima aset melalui pemindaian ponsel.',
    defaultDataPoint: 'UID tag, sensor internal & riwayat scan',
    defaultSecurity: 'Kriptografi tag & otentikasi mutual'
  },
  {
    id: 'rfid-reader', category: 'Auto-ID, Tagging & Pelacakan',
    name: 'RFID Reader (RC522 / UHF Fixed Gate)', shortDesc: 'Gerbang baca otomatis pada titik serah-terima',
    badge: 'Auto-ID', accent: '#6366f1', icon: QrCode, isoType: 'qr',
    defaultRole: 'Membaca ratusan tag sekaligus dan meneruskan event ke sistem.',
    defaultDataPoint: 'Event baca, RSSI, arah gerbang & waktu',
    defaultSecurity: 'Filter anti-duplikasi & sertifikat perangkat'
  },
  {
    id: 'qr-rfid-scanner', category: 'Auto-ID, Tagging & Pelacakan',
    name: 'Gerbang RFID & QR Scanner', shortDesc: 'Pemindai otomatis identitas unik peti/palet seketika',
    badge: 'Auto-ID', accent: '#4f46e5', icon: QrCode, isoType: 'qr',
    defaultRole: 'Membaca ratusan palet sekaligus tanpa kontak langsung saat serah-terima logistik.',
    defaultDataPoint: 'Antena UHF RFID & Barcode Scanner terpasang di dermaga muat',
    defaultSecurity: 'Tag kriptografi anti-kloning dengan signature digital'
  },
  {
    id: 'obd-telematics', category: 'Auto-ID, Tagging & Pelacakan',
    name: 'OBD-II Telematics Dongle', shortDesc: 'Telemetri kendaraan: posisi, bahan bakar & diagnosis',
    badge: 'Telematika', accent: '#ea580c', icon: Truck, isoType: 'sensor',
    defaultRole: 'Mengirim data mesin dan lokasi armada untuk pemantauan rute.',
    defaultDataPoint: 'DTC, RPM, konsumsi bahan bakar & koordinat GPS',
    defaultSecurity: 'SIM terautentikasi & enkripsi uplink'
  },

  // --- GRUP 4: Aktuator & Kontrol Proses ---
  {
    id: 'relay-module', category: 'Aktuator & Kontrol Proses',
    name: 'Relay Module', shortDesc: 'Saklar otomatis untuk aktuator berdaya besar',
    badge: 'Aktuator', accent: '#475569', icon: Zap, isoType: 'machine',
    defaultRole: 'Menghidupkan/mematikan pompa, lampu, atau kipas berdasarkan perintah kontrol.',
    defaultDataPoint: 'Status kanal relay, arus beban & waktu aktif',
    defaultSecurity: 'Interlock perangkat & otorisasi perintah'
  },
  {
    id: 'solenoid-valve', category: 'Aktuator & Kontrol Proses',
    name: 'Solenoid Valve', shortDesc: 'Kontrol aliran cairan/gas pada proses pendinginan',
    badge: 'Aktuator', accent: '#0f766e', icon: Cog, isoType: 'machine',
    defaultRole: 'Membuka/menutup aliran refrigeran atau irigasi secara otomatis.',
    defaultDataPoint: 'Status buka/tutup, tekanan & durasi aktuasi',
    defaultSecurity: 'Interlock keselamatan & audit perintah'
  },
  {
    id: 'chiller-controller', category: 'Aktuator & Kontrol Proses',
    name: 'Controller Kompresor Pendingin (HVAC/Chiller)', shortDesc: 'Pengendali suhu ruang dingin & cold storage',
    badge: 'Aktuator', accent: '#0284c7', icon: Thermometer, isoType: 'machine',
    defaultRole: 'Mengatur kompresor dan gas pendingin untuk mempertahankan setpoint suhu.',
    defaultDataPoint: 'Setpoint, suhu aktual, duty cycle & alarm kompresor',
    defaultSecurity: 'Kontrol akses operator & fail-safe independen'
  },
  {
    id: 'alarm-buzzer', category: 'Aktuator & Kontrol Proses',
    name: 'Alarm Buzzer / Strobe Lokal', shortDesc: 'Peringatan fisik di area gudang & lini produksi',
    badge: 'Aktuator', accent: '#dc2626', icon: AlertTriangle, isoType: 'machine',
    defaultRole: 'Memberikan alarm lokal saat suhu, gas, atau intrusi melewati ambang.',
    defaultDataPoint: 'Status alarm, level suara & sumber trigger',
    defaultSecurity: 'Uji alarm terjadwal & kontrol akses'
  },

  // --- GRUP 5: Robotika & Otomasi ---
  {
    id: 'autonomous-tractor', category: 'Robotika & Otomasi',
    name: 'Autonomous Tractor', shortDesc: 'Traktor otonom untuk pengolahan lahan & panen',
    badge: 'Robotika', accent: '#16a34a', icon: Navigation, isoType: 'robot',
    defaultRole: 'Mengerjakan lahan secara presisi berdasarkan peta dan rute GNSS.',
    defaultDataPoint: 'Posisi RTK, konsumsi bahan bakar & status implement',
    defaultSecurity: 'Geofence, e-stop & kontrol akses jarak jauh'
  },
  {
    id: 'harvesting-robot', category: 'Robotika & Otomasi',
    name: 'Harvesting Robot (Soft-Gripper)', shortDesc: 'Pemanenan lembut untuk produk mudah rusak',
    badge: 'Robotika', accent: '#65a30d', icon: Bot, isoType: 'robot',
    defaultRole: 'Memanen buah/sayur dengan gripper lembut dan visi buah matang.',
    defaultDataPoint: 'Pose buah, gaya cengkeram & tingkat kematangan',
    defaultSecurity: 'Monitoring torsi & proteksi tabrakan'
  },
  {
    id: 'agri-drone', category: 'Robotika & Otomasi',
    name: 'Agricultural Drone / UAV (Multispektral & Sprayer)', shortDesc: 'Pemetaan vegetasi NDVI & penyemprotan presisi',
    badge: 'Robotika', accent: '#15803d', icon: Navigation, isoType: 'drone',
    defaultRole: 'Memetakan kesehatan tanaman dan menyemprot area berdasarkan NDVI.',
    defaultDataPoint: 'Citra multispektral, koordinat terbang & volume semprot',
    defaultSecurity: 'Tautan kendali terenkripsi & geofence'
  },
  {
    id: 'cobot', category: 'Robotika & Otomasi',
    name: 'Collaborative Robot / Cobot (UR5 / UR10)', shortDesc: 'Robot kolaboratif aman bekerja bersama operator',
    badge: 'Robotika', accent: '#ea580c', icon: Bot, isoType: 'robot',
    defaultRole: 'Membantu perakitan dan inspeksi berdampingan dengan manusia.',
    defaultDataPoint: 'Torsi sendi, mode kolaboratif & waktu siklus',
    defaultSecurity: 'Deteksi kontak, batas kecepatan & e-stop'
  },
  {
    id: 'amr', category: 'Robotika & Otomasi',
    name: 'Autonomous Mobile Robot (AMR)', shortDesc: 'Robot bergerak otonom dengan navigasi SLAM',
    badge: 'Robotika', accent: '#d97706', icon: Truck, isoType: 'truck',
    defaultRole: 'Memindahkan barang antar-zona tanpa jalur tetap menggunakan SLAM.',
    defaultDataPoint: 'Pose SLAM, status baterai & misi aktif',
    defaultSecurity: 'Autentikasi misi & anti-collision berlapis'
  },
  {
    id: 'agv-forklift', category: 'Robotika & Otomasi',
    name: 'AGV / Autonomous Forklift', shortDesc: 'Kendaraan otonom pemindah palet antar-lini',
    badge: 'Robotika', accent: '#d97706', icon: Truck, isoType: 'truck',
    defaultRole: 'Memindahkan material mentah dari gudang buffer ke lini produksi secara otonom.',
    defaultDataPoint: 'LiDAR navigasi SLAM, status baterai & tag rute RFID lantai',
    defaultSecurity: 'Enkripsi Wi-Fi WPA3-Enterprise & anti-collision failsafe'
  },
  {
    id: 'asrs', category: 'Robotika & Otomasi',
    name: 'Automated Storage and Retrieval System (AS/RS)', shortDesc: 'Penyimpanan & pengambilan palet otomatis',
    badge: 'Robotika', accent: '#0891b2', icon: Warehouse, isoType: 'warehouse',
    defaultRole: 'Menyimpan dan mengambil barang secara otomatis di rak tinggi.',
    defaultDataPoint: 'Lokasi bin, status crane/shuttle & utilisasi rak',
    defaultSecurity: 'Kontrol akses WMS & interlock keselamatan'
  },
  {
    id: 'robotic-sorter', category: 'Robotika & Otomasi',
    name: 'High-Speed Robotic Sorter / Delta Picker', shortDesc: 'Sortir cepat berbasis visi untuk paket & produk',
    badge: 'Robotika', accent: '#0d9488', icon: Cog, isoType: 'conveyor',
    defaultRole: 'Mengurutkan paket berdasarkan tujuan atau mutu dengan kecepatan tinggi.',
    defaultDataPoint: 'Throughput (item/menit), akurasi sortir & visi objek',
    defaultSecurity: 'Kalibrasi visi & audit keputusan sortir'
  },
  {
    id: 'autonomous-delivery-vehicle', category: 'Robotika & Otomasi',
    name: 'Autonomous Delivery Vehicle (Sidewalk Bot)', shortDesc: 'Kurir robot untuk pengiriman jarak dekat',
    badge: 'Robotika', accent: '#2563eb', icon: Truck, isoType: 'truck',
    defaultRole: 'Mengantar pesanan terakhir ke pelanggan secara otonom di trotoar.',
    defaultDataPoint: 'Rute, status loker & baterai',
    defaultSecurity: 'Kunci loker digital & pemantauan jarak jauh'
  },
  {
    id: 'cargo-drone', category: 'Robotika & Otomasi',
    name: 'Cargo Delivery Drone', shortDesc: 'Pengiriman kargo udara ke lokasi sulit dijangkau',
    badge: 'Robotika', accent: '#0284c7', icon: Navigation, isoType: 'drone',
    defaultRole: 'Mengirim paket/obat ke daerah terpencil dengan cepat.',
    defaultDataPoint: 'Rute terbang, berat muatan & status baterai',
    defaultSecurity: 'Geofence, enkripsi tautan & e-stop'
  },
  {
    id: 'robotic-arm', category: 'Robotika & Otomasi',
    name: 'Robot Lengan Artikulasi (6-Axis)', shortDesc: 'Pengelasan, perakitan presisi & pick-and-place',
    badge: 'Robotika', accent: '#ea580c', icon: Bot, isoType: 'robot',
    defaultRole: 'Melakukan perakitan komponen mikron, pick-and-place cepat, dan packaging kargo otomatis.',
    defaultDataPoint: 'Sensor torsi sendi robot, encoder posisi & PLC controller',
    defaultSecurity: 'Industrial Firewall & isolasi subnet OT'
  },
  {
    id: 'smart-conveyor', category: 'Robotika & Otomasi',
    name: 'Smart Conveyor & Sorting Hub', shortDesc: 'Jalur transfer berkecepatan variabel dengan visi AI',
    badge: 'Robotika', accent: '#0d9488', icon: Cog, isoType: 'conveyor',
    defaultRole: 'Menyalurkan benda kerja antar-stasiun dan sortir otomatis berdasarkan cacat visual.',
    defaultDataPoint: 'Kamera visi AI resolusi tinggi, load cell & proximity sensor',
    defaultSecurity: 'Enkripsi bus industri Profinet/Modbus TCP'
  },
  {
    id: 'cnc-machine', category: 'Robotika & Otomasi',
    name: 'Mesin CNC & Fabrikasi Otomatis', shortDesc: 'Pemotongan presisi, milling & pembentukan material',
    badge: 'Robotika', accent: '#475569', icon: Wrench, isoType: 'machine',
    defaultRole: 'Memotong dan mencetak komponen presisi sesuai instruksi CAD/CAM digital.',
    defaultDataPoint: 'Sensor getaran spindle, suhu coolant & cycle time',
    defaultSecurity: 'Whitelisting program G-Code & otorisasi operator'
  },

  // --- GRUP 6: Software Navigasi & Otonomi ---
  {
    id: 'ros2', category: 'Software Navigasi & Otonomi',
    name: 'ROS / ROS 2', shortDesc: 'Middleware robotika untuk komunikasi antar-node',
    badge: 'Software', accent: '#334155', icon: Network, isoType: 'chip',
    defaultRole: 'Menghubungkan sensor, navigasi, dan manipulator dalam satu arsitektur modular.',
    defaultDataPoint: 'Topik ROS, QoS & log node',
    defaultSecurity: 'DDS security, otentikasi node & enkripsi'
  },
  {
    id: 'slam', category: 'Software Navigasi & Otonomi',
    name: 'Algoritma SLAM', shortDesc: 'Simultaneous Localization and Mapping',
    badge: 'Software', accent: '#7c3aed', icon: Compass, isoType: 'ai',
    defaultRole: 'Membangun peta dan memperkirakan posisi robot secara bersamaan.',
    defaultDataPoint: 'Peta occupancy, pose robot & loop closure',
    defaultSecurity: 'Validasi peta & integritas data sensor'
  },
  {
    id: 'path-planning', category: 'Software Navigasi & Otonomi',
    name: 'Algoritma Path Planning (A*/Dijkstra/DWA)', shortDesc: 'Perencanaan rute optimal & penghindaran rintangan',
    badge: 'Software', accent: '#9333ea', icon: Layers, isoType: 'ai',
    defaultRole: 'Menghitung jalur efisien dan dinamis untuk robot dan AGV.',
    defaultDataPoint: 'Rute, cost map & waktu tempuh',
    defaultSecurity: 'Validasi aturan rute & geofence'
  },
  {
    id: 'fms', category: 'Software Navigasi & Otonomi',
    name: 'Fleet Management System (VDA 5050 / Open-RMF)', shortDesc: 'Orkestrasi armada robot multi-vendor',
    badge: 'Software', accent: '#1d4ed8', icon: Layers, isoType: 'dashboard',
    defaultRole: 'Mengatur penugasan dan lalu lintas banyak robot secara terpusat.',
    defaultDataPoint: 'Status robot, misi, utilisasi & konflik rute',
    defaultSecurity: 'RBAC, API terautentikasi & audit misi'
  },

  // --- GRUP 7: Konektivitas & Jaringan ---
  {
    id: 'wifi6', category: 'Konektivitas & Jaringan',
    name: 'Wi-Fi 6 / 6E', shortDesc: 'Konektivitas nirkabel berkapasitas tinggi di gudang',
    badge: 'Jaringan', accent: '#2563eb', icon: Wifi, isoType: 'gateway',
    defaultRole: 'Menghubungkan banyak perangkat dan robot dengan latensi rendah.',
    defaultDataPoint: 'SSID, RSSI, throughput & roaming event',
    defaultSecurity: 'WPA3-Enterprise & VLAN terisolasi'
  },
  {
    id: 'ble', category: 'Konektivitas & Jaringan',
    name: 'Bluetooth Low Energy (BLE)', shortDesc: 'Komunikasi hemat daya untuk tag & sensor',
    badge: 'Jaringan', accent: '#0ea5e9', icon: Wifi, isoType: 'gateway',
    defaultRole: 'Menghubungkan sensor baterai dan beacon lokasi dalam jarak dekat.',
    defaultDataPoint: 'Beacon ID, RSSI & interval advertising',
    defaultSecurity: 'Pairing terenkripsi & rotasi kunci'
  },
  {
    id: 'zigbee', category: 'Konektivitas & Jaringan',
    name: 'Zigbee', shortDesc: 'Mesh network hemat daya untuk sensor bangunan',
    badge: 'Jaringan', accent: '#f59e0b', icon: Network, isoType: 'gateway',
    defaultRole: 'Membangun jaringan mesh sensor untuk monitoring lingkungan.',
    defaultDataPoint: 'Topologi mesh, alamat node & status link',
    defaultSecurity: 'Jaringan Zigbee terenkripsi & join control'
  },
  {
    id: 'industrial-ethernet', category: 'Konektivitas & Jaringan',
    name: 'Industrial Ethernet / Modbus TCP', shortDesc: 'Jaringan OT kabel untuk PLC & mesin pabrik',
    badge: 'Jaringan', accent: '#475569', icon: Network, isoType: 'gateway',
    defaultRole: 'Menghubungkan PLC, sensor, dan SCADA dengan determinisme tinggi.',
    defaultDataPoint: 'Register Modbus, alarm & status koneksi',
    defaultSecurity: 'Segmentasi OT/IT & firewall industri'
  },
  {
    id: 'lora-lorawan', category: 'Konektivitas & Jaringan',
    name: 'LoRa / LoRaWAN Gateway & Node', shortDesc: 'Jaringan LPWAN jarak jauh berdaya rendah',
    badge: 'Jaringan', accent: '#0284c7', icon: Radio, isoType: 'gateway',
    defaultRole: 'Mengirim telemetri dari lahan/gudang berjauhan dengan baterai lama.',
    defaultDataPoint: 'DevEUI, RSSI/SNR & payload uplink',
    defaultSecurity: 'AES-128 OTAA & session key'
  },
  {
    id: 'nb-iot', category: 'Konektivitas & Jaringan',
    name: 'NB-IoT', shortDesc: 'Konektivitas seluler LPWAN untuk aset tersebar',
    badge: 'Jaringan', accent: '#0891b2', icon: Radio, isoType: 'gateway',
    defaultRole: 'Menghubungkan sensor di lokasi tanpa infrastruktur jaringan lokal.',
    defaultDataPoint: 'IMSI, kualitas sinyal & data uplink',
    defaultSecurity: 'SIM terautentikasi & APN privat'
  },
  {
    id: 'lte-m', category: 'Konektivitas & Jaringan',
    name: 'LTE-M', shortDesc: 'Seluler low-power untuk perangkat bergerak',
    badge: 'Jaringan', accent: '#06b6d4', icon: Radio, isoType: 'gateway',
    defaultRole: 'Melacak kontainer dan kargo bergerak dengan konsumsi daya rendah.',
    defaultDataPoint: 'Posisi, roaming state & kualitas sinyal',
    defaultSecurity: 'Enkripsi IPsec & SIM terkelola'
  },
  {
    id: 'cellular-4g5g', category: 'Konektivitas & Jaringan',
    name: '4G / 5G Cellular', shortDesc: 'Backhaul seluler untuk armada & lokasi remote',
    badge: 'Jaringan', accent: '#2563eb', icon: Globe, isoType: 'gateway',
    defaultRole: 'Menyediakan konektivitas broadband bagi gateway lapangan dan kendaraan.',
    defaultDataPoint: 'Throughput, latency & konsumsi data',
    defaultSecurity: 'VPN tunnel & autentikasi perangkat'
  },
  {
    id: 'private-5g', category: 'Konektivitas & Jaringan',
    name: 'Private 5G', shortDesc: 'Jaringan 5G privat untuk pabrik & pelabuhan',
    badge: 'Jaringan', accent: '#1d4ed8', icon: Globe, isoType: 'gateway',
    defaultRole: 'Memberikan latensi rendah dan deterministik untuk robot di area kritis.',
    defaultDataPoint: 'SLA jaringan, handover & QoS slice',
    defaultSecurity: 'Isolasi jaringan privat & kebijakan perangkat'
  },
  {
    id: 'edge-gateway', category: 'Konektivitas & Jaringan',
    name: 'LoRaWAN / 5G Edge Gateway', shortDesc: 'Konsentrator sinyal & konversi protokol MQTT/HTTP',
    badge: 'Jaringan', accent: '#0284c7', icon: Wifi, isoType: 'gateway',
    defaultRole: 'Menghubungkan ratusan node sensor berdaya rendah (LoRa/BLE) ke cloud.',
    defaultDataPoint: 'Antarmuka RF LoRaWAN 915MHz & Uplink Seluler 4G/5G',
    defaultSecurity: 'AES-128 Over-The-Air Activation & VPN Tunnel'
  },

  // --- GRUP 8: Protokol & Integrasi IoT ---
  {
    id: 'mqtt', category: 'Protokol & Integrasi IoT',
    name: 'Protokol MQTT (Mosquitto / HiveMQ)', shortDesc: 'Pub/sub ringan untuk telemetri sensor',
    badge: 'Protokol', accent: '#0891b2', icon: Share2, isoType: 'gateway',
    defaultRole: 'Mendistribusikan telemetri dari ribuan perangkat ke sistem pemrosesan.',
    defaultDataPoint: 'Topik, QoS, payload & retry',
    defaultSecurity: 'MQTT over TLS, client cert & ACL topik'
  },
  {
    id: 'rest-api', category: 'Protokol & Integrasi IoT',
    name: 'HTTP / HTTPS REST API', shortDesc: 'Integrasi aplikasi bisnis & layanan pihak ketiga',
    badge: 'Protokol', accent: '#2563eb', icon: Globe, isoType: 'gateway',
    defaultRole: 'Menghubungkan platform SCM dengan ERP, WMS, dan aplikasi mitra.',
    defaultDataPoint: 'Endpoint, method, status code & latency',
    defaultSecurity: 'OAuth 2.0, rate limit & validasi input'
  },
  {
    id: 'coap', category: 'Protokol & Integrasi IoT',
    name: 'Protokol CoAP', shortDesc: 'Protokol ringan untuk perangkat IoT berdaya rendah',
    badge: 'Protokol', accent: '#0ea5e9', icon: Share2, isoType: 'gateway',
    defaultRole: 'Mengirim data sensor melalui UDP dengan overhead minimal.',
    defaultDataPoint: 'Resource path, token & payload',
    defaultSecurity: 'DTLS & kunci perangkat'
  },
  {
    id: 'websockets', category: 'Protokol & Integrasi IoT',
    name: 'WebSockets', shortDesc: 'Kanal real-time untuk dashboard & notifikasi',
    badge: 'Protokol', accent: '#7c3aed', icon: Share2, isoType: 'gateway',
    defaultRole: 'Memperbarui status armada dan alarm secara langsung di layar operator.',
    defaultDataPoint: 'Event stream, koneksi & latensi',
    defaultSecurity: 'WSS, origin check & token sesi'
  },
  {
    id: 'opc-ua', category: 'Protokol & Integrasi IoT',
    name: 'Protokol OPC-UA', shortDesc: 'Standar interoperabilitas data mesin industrial',
    badge: 'Protokol', accent: '#475569', icon: Server, isoType: 'gateway',
    defaultRole: 'Menyatukan data PLC dan SCADA ke platform MES/cloud.',
    defaultDataPoint: 'Node ID, tag mesin & kualitas data',
    defaultSecurity: 'Sertifikat X.509 & secure channel'
  },
  {
    id: 'node-red', category: 'Protokol & Integrasi IoT',
    name: 'Node-RED', shortDesc: 'Orkestrasi alur data low-code antar-sistem',
    badge: 'Protokol', accent: '#b91c1c', icon: Network, isoType: 'gateway',
    defaultRole: 'Menyusun alur transformasi dan routing data tanpa banyak koding.',
    defaultDataPoint: 'Flow, node & log eksekusi',
    defaultSecurity: 'Autentikasi editor & HTTPS'
  },

  // --- GRUP 9: Data Platform & Cloud ---
  {
    id: 'kafka', category: 'Data Platform & Cloud',
    name: 'Apache Kafka', shortDesc: 'Streaming event backbone untuk data operasional',
    badge: 'Data', accent: '#1e293b', icon: Network, isoType: 'dashboard',
    defaultRole: 'Menampung aliran event sensor dan transaksi secara tahan lama.',
    defaultDataPoint: 'Topik, partisi, offset & consumer lag',
    defaultSecurity: 'SASL, TLS & ACL topik'
  },
  {
    id: 'aws-azure-iot', category: 'Data Platform & Cloud',
    name: 'AWS IoT Core / Azure IoT Hub', shortDesc: 'Broker cloud terkelola untuk registri & telemetri',
    badge: 'Cloud', accent: '#f59e0b', icon: Server, isoType: 'dashboard',
    defaultRole: 'Mengelola identitas perangkat dan ingest telemetri skala besar.',
    defaultDataPoint: 'Device twin, telemetri & status koneksi',
    defaultSecurity: 'X.509, SAS token & kebijakan IAM'
  },
  {
    id: 'tsdb', category: 'Data Platform & Cloud',
    name: 'Database Time-Series (InfluxDB / TimescaleDB)', shortDesc: 'Penyimpanan data sensor berbasis waktu',
    badge: 'Data', accent: '#0891b2', icon: Database, isoType: 'dashboard',
    defaultRole: 'Menyimpan telemetri berkecepatan tinggi untuk analitik tren.',
    defaultDataPoint: 'Measurement, tag, field & retention',
    defaultSecurity: 'Enkripsi at-rest & kontrol akses'
  },
  {
    id: 'rdbms', category: 'Data Platform & Cloud',
    name: 'Database Relasional (PostgreSQL / MySQL)', shortDesc: 'Data master transaksi & relasi bisnis',
    badge: 'Data', accent: '#2563eb', icon: Database, isoType: 'dashboard',
    defaultRole: 'Menyimpan data pesanan, inventori, dan transaksi yang konsisten.',
    defaultDataPoint: 'Tabel, indeks, query & backup',
    defaultSecurity: 'RBAC, TLS & enkripsi kolom sensitif'
  },
  {
    id: 'document-db', category: 'Data Platform & Cloud',
    name: 'Database Dokumen (MongoDB)', shortDesc: 'Penyimpanan fleksibel untuk data tidak terstruktur',
    badge: 'Data', accent: '#16a34a', icon: Database, isoType: 'dashboard',
    defaultRole: 'Menyimpan dokumen perangkat, log, dan konfigurasi fleksibel.',
    defaultDataPoint: 'Koleksi, dokumen & replika',
    defaultSecurity: 'Autentikasi, TLS & field-level encryption'
  },

  // --- GRUP 10: Aplikasi Enterprise ---
  {
    id: 'erp', category: 'Aplikasi Enterprise',
    name: 'ERP (Enterprise Resource Planning)', shortDesc: 'Integrasi keuangan, pengadaan & produksi',
    badge: 'Enterprise', accent: '#1d4ed8', icon: FileText, isoType: 'dashboard',
    defaultRole: 'Menjadi sumber kebenaran data bisnis lintas divisi.',
    defaultDataPoint: 'Master data, cost & status order',
    defaultSecurity: 'RBAC, SoD & audit trail'
  },
  {
    id: 'wms', category: 'Aplikasi Enterprise',
    name: 'WMS (Warehouse Management System)', shortDesc: 'Pengelolaan stok, lokasi & proses gudang',
    badge: 'Enterprise', accent: '#0284c7', icon: Warehouse, isoType: 'dashboard',
    defaultRole: 'Mengoptimalkan penempatan dan pengambilan barang di gudang.',
    defaultDataPoint: 'SKU, lokasi bin & task picking',
    defaultSecurity: 'Otorisasi per peran & log aktivitas'
  },
  {
    id: 'tms', category: 'Aplikasi Enterprise',
    name: 'TMS (Transportation Management System)', shortDesc: 'Perencanaan rute, muatan & biaya transportasi',
    badge: 'Enterprise', accent: '#0d9488', icon: Truck, isoType: 'dashboard',
    defaultRole: 'Mengatur pengiriman, konsolidasi muatan, dan pelacakan armada.',
    defaultDataPoint: 'Order kirim, rute, ETA & biaya',
    defaultSecurity: 'API terautentikasi & audit perubahan'
  },

  // --- GRUP 11: Keamanan & Identitas ---
  {
    id: 'rbac', category: 'Keamanan & Identitas',
    name: 'RBAC (Role-Based Access Control)', shortDesc: 'Hak akses berdasarkan peran pengguna',
    badge: 'Keamanan', accent: '#dc2626', icon: Lock, isoType: 'security',
    defaultRole: 'Membatasi fitur dan data sesuai jabatan operator, supervisor, dan auditor.',
    defaultDataPoint: 'Role, permission & log akses',
    defaultSecurity: 'Least privilege & pemisahan tugas'
  },
  {
    id: 'oauth-jwt', category: 'Keamanan & Identitas',
    name: 'OAuth 2.0 & JWT', shortDesc: 'Autentikasi modern & token sesi aplikasi',
    badge: 'Keamanan', accent: '#f43f5e', icon: Key, isoType: 'security',
    defaultRole: 'Mengamankan API dan sesi pengguna lintas aplikasi SCM.',
    defaultDataPoint: 'Client ID, scope & masa berlaku token',
    defaultSecurity: 'Token singkat, refresh rotate & PKCE'
  },
  {
    id: 'x509-cert', category: 'Keamanan & Identitas',
    name: 'Sertifikat X.509', shortDesc: 'Autentikasi perangkat IoT & robot',
    badge: 'Keamanan', accent: '#b91c1c', icon: ShieldCheck, isoType: 'security',
    defaultRole: 'Memastikan hanya perangkat terdaftar yang dapat terhubung ke jaringan.',
    defaultDataPoint: 'Serial, issuer, masa berlaku & revocation',
    defaultSecurity: 'PKI, CA terpercaya & CRL/OCSP'
  },
  {
    id: 'tls13', category: 'Keamanan & Identitas',
    name: 'Enkripsi TLS 1.3 (In-Transit)', shortDesc: 'Perlindungan data saat berpindah jaringan',
    badge: 'Keamanan', accent: '#ef4444', icon: Shield, isoType: 'security',
    defaultRole: 'Mengenkripsi telemetri dan perintah antara perangkat dan server.',
    defaultDataPoint: 'Cipher suite, handshake & versi protokol',
    defaultSecurity: 'Forward secrecy & sertifikat valid'
  },
  {
    id: 'aes256', category: 'Keamanan & Identitas',
    name: 'Enkripsi AES-256 (At-Rest)', shortDesc: 'Perlindungan data tersimpan di disk & backup',
    badge: 'Keamanan', accent: '#be123c', icon: Lock, isoType: 'security',
    defaultRole: 'Mengamankan database, log, dan file audit dari akses tidak sah.',
    defaultDataPoint: 'Key ID, rotasi kunci & status enkripsi',
    defaultSecurity: 'KMS, key rotation & akses terpisah'
  },
  {
    id: 'cyber-iam', category: 'Keamanan & Identitas',
    name: 'Cybersecurity & IAM Hub', shortDesc: 'Zero-Trust, sertifikat X.509 & otorisasi perangkat',
    badge: 'Keamanan', accent: '#dc2626', icon: Shield, isoType: 'security',
    defaultRole: 'Memastikan hanya node dan aktor terotorisasi yang dapat menyuntikkan data ke jaringan.',
    defaultDataPoint: 'PKI Authority & SIEM Monitor',
    defaultSecurity: 'Zero-Trust Architecture & IDS/IPS Anomali Jaringan'
  },

  // --- GRUP 12: Blockchain & Distributed Ledger ---
  {
    id: 'hyperledger-fabric', category: 'Blockchain & Distributed Ledger',
    name: 'Blockchain Hyperledger Fabric (Permissioned)', shortDesc: 'Ledger privat B2B antar-mitra terpercaya',
    badge: 'Blockchain', accent: '#7c3aed', icon: ShieldCheck, isoType: 'blockchain',
    defaultRole: 'Mencatat transaksi rantai pasok antar-perusahaan dengan kontrol akses.',
    defaultDataPoint: 'Channel, transaksi & endorsement policy',
    defaultSecurity: 'MSP, sertifikat & private channel'
  },
  {
    id: 'polygon-ethereum', category: 'Blockchain & Distributed Ledger',
    name: 'Blockchain Polygon / Ethereum (Public)', shortDesc: 'Ledger publik untuk transparansi & bukti',
    badge: 'Blockchain', accent: '#6d28d9', icon: ShieldCheck, isoType: 'blockchain',
    defaultRole: 'Menyimpan hash bukti publik untuk verifikasi pihak eksternal.',
    defaultDataPoint: 'Alamat kontrak, hash transaksi & gas',
    defaultSecurity: 'Audit kontrak & manajemen kunci'
  },
  {
    id: 'smart-contract', category: 'Blockchain & Distributed Ledger',
    name: 'Smart Contract (SLA Suhu / Mutu)', shortDesc: 'Validasi otomatis pemenuhan SLA',
    badge: 'Blockchain', accent: '#8b5cf6', icon: FileText, isoType: 'blockchain',
    defaultRole: 'Mengeksekusi pembayaran/penalti otomatis berdasarkan data sensor.',
    defaultDataPoint: 'Kondisi SLA, event pemicu & status eksekusi',
    defaultSecurity: 'Audit kode, batas akses & upgrade terkontrol'
  },
  {
    id: 'ipfs', category: 'Blockchain & Distributed Ledger',
    name: 'IPFS (InterPlanetary File System)', shortDesc: 'Penyimpanan terdesentralisasi dokumen & bukti',
    badge: 'Blockchain', accent: '#4f46e5', icon: Share2, isoType: 'blockchain',
    defaultRole: 'Menyimpan sertifikat dan dokumen mutu dengan alamat konten permanen.',
    defaultDataPoint: 'CID, pinning & ukuran file',
    defaultSecurity: 'Enkripsi konten & kontrol pinning'
  },
  {
    id: 'blockchain-ledger', category: 'Blockchain & Distributed Ledger',
    name: 'Blockchain Traceability Ledger', shortDesc: 'Pencatatan transaksional anti-manipulasi',
    badge: 'Blockchain', accent: '#7c3aed', icon: ShieldCheck, isoType: 'blockchain',
    defaultRole: 'Menyimpan riwayat asal-usul, perpindahan kepemilikan, dan bukti audit mutu secara permanen.',
    defaultDataPoint: 'Smart contract serah-terima batch & transaksi blok',
    defaultSecurity: 'Konsensus terdesentralisasi, hashing SHA-256 & verifikasi PKI'
  },

  // --- GRUP 13: AI, Analitik & Simulasi ---
  {
    id: 'computer-vision', category: 'AI, Analitik & Simulasi',
    name: 'Computer Vision (YOLOv8 / OpenCV)', shortDesc: 'Deteksi objek, cacat & kematangan produk',
    badge: 'AI', accent: '#9333ea', icon: Eye, isoType: 'ai',
    defaultRole: 'Menginspeksi mutu visual dan menghitung objek secara otomatis.',
    defaultDataPoint: 'Bounding box, confidence & class',
    defaultSecurity: 'Model tervalidasi & data stream terenkripsi'
  },
  {
    id: 'forecasting', category: 'AI, Analitik & Simulasi',
    name: 'Time-Series Forecasting (ARIMA / Prophet / LSTM)', shortDesc: 'Prediksi permintaan & kondisi masa depan',
    badge: 'AI', accent: '#7c3aed', icon: BarChart3, isoType: 'ai',
    defaultRole: 'Memprediksi permintaan dan kebutuhan kapasitas berdasarkan data historis.',
    defaultDataPoint: 'Deret waktu, horizon & error model',
    defaultSecurity: 'Validasi data training & versi model'
  },
  {
    id: 'predictive-shelf-life', category: 'AI, Analitik & Simulasi',
    name: 'Predictive Shelf-Life & Anomaly Detection', shortDesc: 'Prediksi umur simpan & deteksi anomali mutu',
    badge: 'AI', accent: '#c026d3', icon: Activity, isoType: 'ai',
    defaultRole: 'Memprediksi sisa umur simpan dan mendeteksi penyimpangan suhu/gas.',
    defaultDataPoint: 'Skor risiko, estimasi hari & faktor penyebab',
    defaultSecurity: 'Model explainability & audit keputusan'
  },
  {
    id: 'simulation-whatif', category: 'AI, Analitik & Simulasi',
    name: 'Simulasi Skenario (What-If / SimPy)', shortDesc: 'Uji dampak gangguan sebelum terjadi',
    badge: 'AI', accent: '#6d28d9', icon: Sliders, isoType: 'ai',
    defaultRole: 'Mensimulasikan skenario permintaan, cuaca, dan gangguan rantai pasok.',
    defaultDataPoint: 'Parameter skenario, hasil & sensitivitas',
    defaultSecurity: 'Kontrol versi model & data skenario'
  },
  {
    id: 'digital-twin', category: 'AI, Analitik & Simulasi',
    name: 'Digital Twin', shortDesc: 'Replika digital aset & proses untuk optimasi',
    badge: 'AI', accent: '#0891b2', icon: Layers, isoType: 'ai',
    defaultRole: 'Mencerminkan kondisi fisik gudang/pabrik untuk analisis dan prediksi.',
    defaultDataPoint: 'State aset, telemetri & simulasi',
    defaultSecurity: 'Sinkronisasi data aman & kontrol akses'
  },
  {
    id: 'ai-engine', category: 'AI, Analitik & Simulasi',
    name: 'AI Predictive & Rerouting Engine', shortDesc: 'Prediksi sisa umur simpan & optimasi rute',
    badge: 'AI', accent: '#9333ea', icon: Sparkles, isoType: 'ai',
    defaultRole: 'Memprediksi degradasi mutu dan memberikan rekomendasi rute alternatif secara otomatis.',
    defaultDataPoint: 'Pipeline machine learning & feed data lalu lintas/cuaca',
    defaultSecurity: 'Model inference sandbox & verifikasi data training'
  },

  // --- GRUP 14: Visualisasi, Pelaporan & Peringatan ---
  {
    id: 'grafana', category: 'Visualisasi, Pelaporan & Peringatan',
    name: 'Grafana (Monitoring Real-Time)', shortDesc: 'Dashboard metrik & alerting operasional',
    badge: 'Visualisasi', accent: '#f59e0b', icon: BarChart3, isoType: 'dashboard',
    defaultRole: 'Menampilkan metrik sensor, armada, dan kesehatan sistem secara real-time.',
    defaultDataPoint: 'Panel, query & alert rule',
    defaultSecurity: 'RBAC, SSO & akses datasource terbatas'
  },
  {
    id: 'web-mobile-dashboard', category: 'Visualisasi, Pelaporan & Peringatan',
    name: 'Web / Mobile Dashboard (React / Next.js)', shortDesc: 'Antarmuka pengguna lintas perangkat',
    badge: 'Visualisasi', accent: '#2563eb', icon: Monitor, isoType: 'dashboard',
    defaultRole: 'Memberikan visibilitas stok, pengiriman, dan alarm kepada pengguna.',
    defaultDataPoint: 'KPI, filter, grafik & status',
    defaultSecurity: 'OAuth, RBAC & validasi sesi'
  },
  {
    id: 'alerting-bot', category: 'Visualisasi, Pelaporan & Peringatan',
    name: 'Sistem Peringatan Dini / Alerting Bot', shortDesc: 'Notifikasi Telegram / WhatsApp / Email',
    badge: 'Visualisasi', accent: '#dc2626', icon: AlertTriangle, isoType: 'dashboard',
    defaultRole: 'Mengirim peringatan otomatis saat ambang suhu atau stok terlampaui.',
    defaultDataPoint: 'Aturan alert, kanal & status kirim',
    defaultSecurity: 'Token bot aman & rate limit'
  },
  {
    id: 'public-tracking-page', category: 'Visualisasi, Pelaporan & Peringatan',
    name: 'Halaman Pelacakan Publik (QR Code)', shortDesc: 'Transparansi riwayat produk bagi konsumen',
    badge: 'Visualisasi', accent: '#4f46e5', icon: QrCode, isoType: 'qr',
    defaultRole: 'Menampilkan asal-usul dan riwayat mutu produk melalui pemindaian QR.',
    defaultDataPoint: 'ID lot, riwayat perjalanan & status mutu',
    defaultSecurity: 'Data publik terbatas & anti-enumerasi'
  },
  {
    id: 'dashboard-analytics', category: 'Visualisasi, Pelaporan & Peringatan',
    name: 'Command Center & Visual Dashboard', shortDesc: 'Visualisasi KPI, alarm anomali & pusat kendali',
    badge: 'Visualisasi', accent: '#1d4ed8', icon: BarChart3, isoType: 'dashboard',
    defaultRole: 'Menampilkan visibilitas end-to-end, alarm dini rantai dingin, dan status armada.',
    defaultDataPoint: 'Grafik tren suhu, peta GPS, dan indikator service level',
    defaultSecurity: 'Role-Based Access Control (RBAC) & audit log akses'
  },

  // --- GRUP 15: Fasilitas & Infrastruktur Fisik ---
  {
    id: 'smart-farm', category: 'Fasilitas & Infrastruktur Fisik',
    name: 'Smart Farm & Green House', shortDesc: 'Panen, irigasi presisi & pencatatan batch lahan',
    badge: 'Fasilitas', accent: '#16a34a', icon: Sprout, isoType: 'farm',
    defaultRole: 'Produsen hulu: pencatatan digital hasil panen, varietas, lokasi lahan, dan waktu petik per lot.',
    defaultDataPoint: 'Timbangan digital kebun, probe NPK tanah & form panen mobile',
    defaultSecurity: 'Autentikasi petani terdaftar via PKI'
  },
  {
    id: 'cold-storage', category: 'Fasilitas & Infrastruktur Fisik',
    name: 'Gudang Cold Storage (2-4°C)', shortDesc: 'Penyimpanan suhu terkontrol dengan telemetri otomatis',
    badge: 'Fasilitas', accent: '#0284c7', icon: Warehouse, isoType: 'warehouse',
    defaultRole: 'Menjaga kesegaran produk segar sebelum disortir dan didistribusikan.',
    defaultDataPoint: 'Sensor temperatur ruang dingin A-C & log audit otomatis',
    defaultSecurity: 'Kontrol akses RFID pintu masuk & TLS/MQTT token'
  },
  {
    id: 'ultra-cold-freezer', category: 'Fasilitas & Infrastruktur Fisik',
    name: 'Ultra-Low Freezer (-80°C / 2-8°C)', shortDesc: 'Penyimpanan vaksin mRNA & plasma presisi tinggi',
    badge: 'Fasilitas', accent: '#06b6d4', icon: Thermometer, isoType: 'warehouse',
    defaultRole: 'Menjaga viabilitas biologis vaksin suhu ekstrem dengan pendingin ganda redundant.',
    defaultDataPoint: 'Probe RTD PT100 ±0.1°C & alarm baterai cadangan',
    defaultSecurity: 'Kunci biometrik akses fisik & transmisi log TLS 1.3'
  },
  {
    id: 'cleanroom-pharma', category: 'Fasilitas & Infrastruktur Fisik',
    name: 'Cleanroom & Fasilitas Steril GMP', shortDesc: 'Produksi vaksin, obat steril & biofarma terkalibrasi',
    badge: 'Fasilitas', accent: '#0284c7', icon: HeartPulse, isoType: 'factory',
    defaultRole: 'Memproduksi vial obat dan vaksin steril dengan kepatuhan standar CDOB/cGMP.',
    defaultDataPoint: 'Partikel counter udara, pengatur tekanan positif & HEPA filter log',
    defaultSecurity: 'Validasi 21 CFR Part 11 & audit trail tanda tangan elektronik'
  },
  {
    id: 'zero-waste-plant', category: 'Fasilitas & Infrastruktur Fisik',
    name: 'Fasilitas Zero-Waste & Olahan', shortDesc: 'Olah surplus/grade rendah jadi saus, pasta & kompos',
    badge: 'Fasilitas', accent: '#65a30d', icon: Recycle, isoType: 'recycle',
    defaultRole: 'Menyerap produk surplus atau kualitas non-standar menjadi produk turunan bernilai tambah.',
    defaultDataPoint: 'Unit timbang penerimaan bahan baku sekunder',
    defaultSecurity: 'Pencatatan transfer lot limbah/surplus teraudit'
  },
  {
    id: 'hospital-pharmacy', category: 'Fasilitas & Infrastruktur Fisik',
    name: 'Instalasi Farmasi Rumah Sakit', shortDesc: 'Penerimaan batch obat, verifikasi keaslian & stok',
    badge: 'Fasilitas', accent: '#e11d48', icon: Stethoscope, isoType: 'market',
    defaultRole: 'Memvalidasi sertifikat rantai dingin sebelum obat disuntikkan ke pasien.',
    defaultDataPoint: 'Pemindai 2D Datamatrix BPOM & sistem informasi rumah sakit (HIS)',
    defaultSecurity: 'Otorisasi apoteker berlisensi via Smart Card PKI'
  }
];

// ============================================================================
// 2. DEFINISI ALIRAN DATA & FISIK
// ============================================================================
const FLOW_TYPES = [
  {
    id: 'physical',
    label: 'Aliran Fisik / Barang',
    color: '#16a34a',
    cyberColor: '#22c55e',
    particleColor: '#86efac',
    dash: 'none',
    width: 3.5,
    category: 'Fisik',
    defaultDataType: 'Aliran Fisik Material / Produk',
    defaultAttributes: 'ID Batch, Kuantitas (Unit/Kg), Kondisi Kemasan'
  },
  {
    id: 'data-harvest',
    label: 'Data Produksi & Stok',
    color: '#2563eb',
    cyberColor: '#38bdf8',
    particleColor: '#93c5fd',
    dash: '8,5',
    width: 2.5,
    category: 'Digital',
    defaultDataType: 'Data Produksi, Lot & Inventori',
    defaultAttributes: 'ID Lot, Jumlah, Waktu Produksi, Lokasi Stasiun'
  },
  {
    id: 'data-condition',
    label: 'Data Kondisi & Sensor IoT',
    color: '#0d9488',
    cyberColor: '#2dd4bf',
    particleColor: '#5eead4',
    dash: '6,4',
    width: 2.5,
    category: 'Digital',
    defaultDataType: 'Data Suhu, Tekanan, Getaran, Mutu',
    defaultAttributes: 'Suhu (°C), Tekanan (bar), Getaran (Hz), Timestamp'
  },
  {
    id: 'data-demand',
    label: 'Data Permintaan & Pelacakan',
    color: '#ea580c',
    cyberColor: '#fb923c',
    particleColor: '#fdba74',
    dash: '8,5',
    width: 2.5,
    category: 'Digital',
    defaultDataType: 'Data Permintaan & Posisi Logistik',
    defaultAttributes: 'Order ID, Kuota Permintaan, Koordinat GPS, Status ETA'
  },
  {
    id: 'data-decision',
    label: 'Aliran Keputusan / AI / Smart Contract',
    color: '#7c3aed',
    cyberColor: '#c084fc',
    particleColor: '#d8b4fe',
    dash: '4,4',
    width: 2.5,
    category: 'Keputusan',
    defaultDataType: 'Instruksi Mitigasi & Hash Verifikasi',
    defaultAttributes: 'Skor Mutu AI, Rekomendasi Rerouting, Hash Kripto'
  },
  {
    id: 'reverse-flow',
    label: 'Aliran Balik / Daur Ulang / Olahan',
    color: '#d97706',
    cyberColor: '#facc15',
    particleColor: '#fef08a',
    dash: 'none',
    width: 3.2,
    category: 'Reverse',
    defaultDataType: 'Pengalihan Produk Non-Standar / Daur Ulang',
    defaultAttributes: 'ID Lot Surplus, Sisa Umur Simpan, Grade Mutu'
  }
];

// ============================================================================
// 3. PRESET STUDI KASUS MULTI-SEKTOR & SKENARIO GANGGUAN TERKAIT
// ============================================================================
const PRESETS = {
  zeroWaste: {
    id: 'zeroWaste',
    title: '1. Rantai Pasok Pertanian & Pangan Segar',
    subtitle: 'Studi kasus hortikultura tomat segar: IoT Gudang, Traceability QR, Dashboard, & Pengolahan Ulang',
    theme: 'light',
    disruptions: [
      {
        id: 'truck_delay',
        label: '🚚 Truk Terlambat 48 Jam & Cuaca Panas',
        title: 'Truk Distribusi Tertahan 48 Jam & Suhu Panas 32°C',
        category: 'Pertanian & Logistik Dingin',
        rootCause: 'Kerusakan kompresor armada reefer & kemacetan parah di jalur lintas provinsi.',
        detectionIndicator: 'Sensor suhu kargo melonjak ke 18°C & GPS tracker berhenti > 4 jam.',
        delayHours: 48,
        initialHarvestKg: 6000,
        marketDemandKg: 4800,
        ambientTempC: 32,
        pricePerKgFresh: 12000,
        pricePerKgProcessed: 6500,
        mitigationStrategy: 'Rerouting cepat ke Cold Storage transit terdekat + Alihkan surplus ke pabrik olahan (Zero Waste)'
      },
      {
        id: 'cooling_failure_farm',
        label: '❄️ Kegagalan Chiller Gudang Dingin',
        title: 'Kompresor Cold Storage Mati Akibat Lonjakan Listrik',
        category: 'Penyimpanan & Mutu',
        rootCause: 'Pemadaman listrik lokal dan generator darurat gagal menyalakan sistem pendingin utama.',
        detectionIndicator: 'Sensor SHT35 mendeteksi suhu gudang naik > 10°C selama 30 menit berturut-turut.',
        delayHours: 36,
        initialHarvestKg: 7500,
        marketDemandKg: 6000,
        ambientTempC: 31,
        pricePerKgFresh: 12000,
        pricePerKgProcessed: 6000,
        mitigationStrategy: 'Aktuator Chiller darurat aktif + Prioritas kirim cepat (FEFO) + Pengalihan surplus segera'
      }
    ],
    nodes: [
      { id: 'n1', catalogId: 'smart-farm', x: 60, y: 260, title: 'Petani / Lahan Tomat', role: 'Panen, timbang, dan catat hasil panen harian per blok kebun.', dataPoint: 'Timbangan digital kebun & aplikasi input lot', security: 'Login petani terverifikasi & token perangkat', isoType: 'farm', accent: '#16a34a' },
      { id: 'n2', catalogId: 'iot-sensor', x: 230, y: 120, title: 'IoT Sensor Gudang Dingin', role: 'Memantau suhu (4°C), kelembaban (90%), dan gas etilen ruang simpan.', dataPoint: 'Sensor SHT35 & probe gas di dalam ruang dingin', security: 'Enkripsi MQTT TLS & token otentikasi sensor', isoType: 'sensor', accent: '#0891b2' },
      { id: 'n3', catalogId: 'cold-storage', x: 300, y: 260, title: 'Gudang Cold Storage', role: 'Menjaga kesegaran tomat segar pada suhu stabil 4°C sebelum disortir.', dataPoint: 'Ruang penyimpanan dingin kapasitas 10 ton', security: 'Akses RFID fisik & log pintu otomatis', isoType: 'warehouse', accent: '#0284c7' },
      { id: 'n4', catalogId: 'qr-rfid-scanner', x: 470, y: 120, title: 'QR / Barcode Traceability', role: 'Pemberian identitas unik lot, tanggal kedaluwarsa dinamis, dan riwayat panen.', dataPoint: 'Printer & scanner stasiun sortir', security: 'ID Lot bertanda tangan kriptografis unik', isoType: 'qr', accent: '#4f46e5' },
      { id: 'n5', catalogId: 'smart-conveyor', x: 530, y: 260, title: 'Pusat Sortir & Grading', role: 'Sortir mutu (Grade A, B, Surplus), pengemasan, dan konsolidasi pengiriman.', dataPoint: 'Lini konveyor sortir otomatis & terminal QC', security: 'Otorisasi supervisor QC saat persetujuan pengiriman', isoType: 'conveyor', accent: '#0d9488' },
      { id: 'n6', catalogId: 'retail-market', x: 800, y: 260, title: 'Pasar Retail / Supermarket', role: 'Menerima stok produk segar dan melacak asal lot via pemindaian barcode.', dataPoint: 'Sistem penerimaan barang retail (Receiving Dock)', security: 'Akses mitra retail terverifikasi', isoType: 'market', accent: '#e11d48' },
      { id: 'n7', catalogId: 'dashboard-analytics', x: 370, y: 20, title: 'Dashboard & Command Center', role: 'Monitoring stok terpadu, telemetri suhu, dan pengambilan keputusan rerouting.', dataPoint: 'Cloud analytics platform & command center', security: 'Role-Based Access Control (RBAC) & log audit', isoType: 'dashboard', accent: '#1d4ed8' },
      { id: 'n8', catalogId: 'zero-waste-plant', x: 530, y: 430, title: 'Fasilitas Olahan (Zero Waste)', role: 'Mengolah produk surplus atau mendekati masa simpan jadi saus dan kompos.', dataPoint: 'Stasiun penerimaan bahan baku sekunder', security: 'Pencatatan transfer limbah teraudit', isoType: 'recycle', accent: '#65a30d' }
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n3', flowType: 'physical', label: 'Panen Segar Harian', dataType: 'Aliran Fisik Bahan Mentah', attributes: 'ID Lot Panen, Berat (6.000 kg), Waktu Petik', decision: 'Penerimaan awal & penempatan zona gudang' },
      { id: 'e2', source: 'n3', target: 'n5', flowType: 'physical', label: 'Stok Terjaga (4°C)', dataType: 'Aliran Fisik Antar-Fasilitas', attributes: 'ID Lot, Suhu Keluar, Durasi Simpan', decision: 'Jadwal sortir berbasis umur simpan (FEFO)' },
      { id: 'e3', source: 'n5', target: 'n6', flowType: 'physical', label: 'Distribusi Grade A', dataType: 'Aliran Fisik Produk Segar', attributes: 'ID Kirim, Jumlah Boks (4.800 kg), ETA', decision: 'Pemenuhan permintaan pasar retail utama' },
      { id: 'e4', source: 'n1', target: 'n7', flowType: 'data-harvest', label: 'Data Panen & Lahan', dataType: 'Data Panen & Ketersediaan', attributes: 'Volume Panen, Varietas, Lokasi Petik', decision: 'Perencanaan kapasitas gudang pendingin' },
      { id: 'e5', source: 'n2', target: 'n7', flowType: 'data-condition', label: 'Telemetri Suhu 4°C', dataType: 'Data Kondisi Ruang Simpan', attributes: 'Suhu 4°C, RH 90%, Status Pintu', decision: 'Peringatan dini kebocoran pendingin & pencegahan busuk' },
      { id: 'e6', source: 'n4', target: 'n7', flowType: 'data-harvest', label: 'Log Traceability Lot', dataType: 'Data Identitas & Jejak Lot', attributes: 'Hash QR, Grade Mutu, Tanggal Kemas', decision: 'Transparansi riwayat perjalanan produk' },
      { id: 'e7', source: 'n6', target: 'n7', flowType: 'data-demand', label: 'Permintaan & Stok Kasir', dataType: 'Data Permintaan Pasar', attributes: 'Permintaan Retail, Sisa Stok Rak, Delay Status', decision: 'Rekomendasi alokasi pasokan & rerouting armada' },
      { id: 'e8', source: 'n5', target: 'n8', flowType: 'reverse-flow', label: 'Surplus ke Olahan', dataType: 'Aliran Balik Zero-Waste', attributes: 'Volume Surplus (800 kg), Sisa Umur Simpan (<48 jam)', decision: 'Pengalihan bahan ke lini olahan saus / pasta' }
    ]
  },
  manufacturingAuto: {
    id: 'manufacturingAuto',
    title: '2. Otomasi Manufaktur & Smart Factory',
    subtitle: 'Studi kasus perakitan presisi: Robot Lengan, Smart Conveyor, Mesin CNC, AGV & AI Quality Control',
    theme: 'light',
    disruptions: [
      {
        id: 'cnc_breakdown',
        label: '⚙️ Kerusakan Spindle Mesin CNC Utama',
        title: 'Kerusakan Kritis Spindle CNC Menyebabkan Bottleneck Lini',
        category: 'Manufaktur & Produksi',
        rootCause: 'Kelelahan material bearing pada pemotongan kecepatan tinggi tanpa pelumasan cukup.',
        detectionIndicator: 'Sensor getaran spindle mencatat lonjakan anomali > 92Hz & alarm suhu motor naik 85°C.',
        delayHours: 30,
        initialHarvestKg: 5000,
        marketDemandKg: 4500,
        ambientTempC: 28,
        pricePerKgFresh: 25000,
        pricePerKgProcessed: 12000,
        mitigationStrategy: 'Alihkan beban kerja ke mesin CNC cadangan + Prediksi AI penjadwalan maintenance darurat'
      },
      {
        id: 'conveyor_jam',
        label: '⛓️ Macet Jalur Smart Conveyor & Cacat Komponen',
        title: 'Macet Jalur Conveyor Sortir & Deteksi Cacat Visual Massal',
        category: 'Otomasi Lini',
        rootCause: 'Benda asing menghambat sabuk konveyor & kegagalan pneumatik sortir.',
        detectionIndicator: 'Kamera AI Optical Vision mendeteksi penumpukan unit > 20 item & motor conveyor trip.',
        delayHours: 18,
        initialHarvestKg: 4000,
        marketDemandKg: 3800,
        ambientTempC: 27,
        pricePerKgFresh: 25000,
        pricePerKgProcessed: 10000,
        mitigationStrategy: 'E-stop selektif otomatis + Rerouting palet via AGV otonom mengitari jalur macet'
      }
    ],
    nodes: [
      { id: 'm1', catalogId: 'cnc-machine', x: 60, y: 260, title: 'Mesin CNC Fabrikasi', role: 'Memotong komponen logam presisi tinggi sesuai instruksi digital CAD.', dataPoint: 'Sensor getaran spindle & telemetry cycle time', security: 'Whitelisting program G-Code terverifikasi', isoType: 'machine', accent: '#475569' },
      { id: 'm2', catalogId: 'smart-conveyor', x: 280, y: 260, title: 'Smart Conveyor Line', role: 'Menyalurkan benda kerja antar stasiun kerja dengan kecepatan variabel.', dataPoint: 'Kamera visi optik & sensor proximity', security: 'Isolasi subnet jaringan OT industri', isoType: 'conveyor', accent: '#0d9488' },
      { id: 'm3', catalogId: 'robotic-arm', x: 500, y: 260, title: 'Robot Lengan Artikulasi', role: 'Perakitan presisi komponen mikro dan pengelasan otomatis 6-axis.', dataPoint: 'Sensor torsi sendi robot & status gripper', security: 'Signed control command & e-stop hardware', isoType: 'robot', accent: '#ea580c' },
      { id: 'm4', catalogId: 'agv-forklift', x: 740, y: 260, title: 'AGV Robot Logistik Pabrik', role: 'Memindahkan palet produk jadi ke dermaga pengiriman secara otonom.', dataPoint: 'LiDAR navigasi SLAM & status baterai', security: 'WPA3 Enterprise & sensor anti-tabrakan', isoType: 'truck', accent: '#d97706' },
      { id: 'm5', catalogId: 'ai-engine', x: 390, y: 80, title: 'AI Visual QC & Preventive', role: 'Menganalisis anomali getaran mesin dan cacat visual permukaan produk.', dataPoint: 'Stream citra kamera & sensor telemetri getaran', security: 'Model inference sandbox terisolasi', isoType: 'ai', accent: '#9333ea' },
      { id: 'm6', catalogId: 'dashboard-analytics', x: 620, y: 80, title: 'Industrial SCADA / MES', role: 'Memantau Overall Equipment Effectiveness (OEE) dan utilisasi lini.', dataPoint: 'Server OPC-UA & gateway MQTT industri', security: 'Role-Based Access Control teknisi & supervisor', isoType: 'dashboard', accent: '#1d4ed8' }
    ],
    edges: [
      { id: 'me1', source: 'm1', target: 'm2', flowType: 'physical', label: 'Komponen Hasil Potong', dataType: 'Benda Kerja Setengah Jadi', attributes: 'ID Komponen, Dimensi Toleransi (±0.01mm)', decision: 'Penerusan ke lini perakitan conveyor' },
      { id: 'me2', source: 'm2', target: 'm3', flowType: 'physical', label: 'Material Masuk Lini Robot', dataType: 'Aliran Benda Kerja Lini', attributes: 'Posisi Koordinat Pick-Up, Status QC', decision: 'Pengambilan oleh robot manipulator' },
      { id: 'me3', source: 'm3', target: 'm4', flowType: 'physical', label: 'Produk Jadi Terakit', dataType: 'Unit Selesai Uji Mutu', attributes: 'Serial Number Unit, Waktu Rakit', decision: 'Pemuatan ke palet transportasi AGV' },
      { id: 'me4', source: 'm2', target: 'm5', flowType: 'data-condition', label: 'Stream Citra Visi AI', dataType: 'Data Inspeksi Mutu Visual', attributes: 'Resolusi 4K, Deteksi Retak Mikro, Skor Kualitas', decision: 'Pemisahan otomatis unit cacat ke stasiun reject' },
      { id: 'me5', source: 'm5', target: 'm6', flowType: 'data-decision', label: 'Notifikasi Prediksi Cacat', dataType: 'Alarm Anomali & Rekomendasi', attributes: 'Indeks Aus Alat, Prediksi Downtime (Jam)', decision: 'Penjadwalan perawatan preventif CNC' },
      { id: 'me6', source: 'm4', target: 'm6', flowType: 'data-demand', label: 'Telemetri Armada AGV', dataType: 'Status Posisi & Muatan AGV', attributes: 'Koordinat X-Y, Kapasitas Muatan, ETA Dermaga', decision: 'Penugasan rute dinamis armada logistik' }
    ]
  },
  pharmaColdChain: {
    id: 'pharmaColdChain',
    title: '3. Rantai Pasok Vaksin & Medis Presisi',
    subtitle: 'Studi kasus distribusi vaksin sensitif suhu (2-8°C / -80°C) dengan audit blockchain dan kontrol akses',
    theme: 'light',
    disruptions: [
      {
        id: 'ultra_cold_fail',
        label: '💉 Penyimpangan Suhu Kargo Vaksin (-80°C ke -40°C)',
        title: 'Kegagalan Insulasi Kontainer Vaksin di Tengah Pengiriman Antar-Kota',
        category: 'Medis & Farmasi Presisi',
        rootCause: 'Kebocoran gas pendingin nitrogen cair dan insulasi thermal box terkompromi.',
        detectionIndicator: 'Logger PT100 mengirim alert suhu kargo naik melampaui -60°C selama transit.',
        delayHours: 24,
        initialHarvestKg: 8000,
        marketDemandKg: 7500,
        ambientTempC: 32,
        pricePerKgFresh: 80000,
        pricePerKgProcessed: 15000,
        mitigationStrategy: 'Rerouting darurat ke Ultra-Cold Freezer hub regional terdekat + Verifikasi Blockchain kelayakan vial'
      }
    ],
    nodes: [
      { id: 'p1', catalogId: 'cleanroom-pharma', x: 60, y: 260, title: 'Cleanroom Farmasi GMP', role: 'Produksi vial vaksin steril dalam lingkungan higienis bertekanan positif.', dataPoint: 'Particle counter udara & suhu ruang steril', security: 'Otorisasi apoteker penanggung jawab berlisensi', isoType: 'factory', accent: '#0284c7' },
      { id: 'p2', catalogId: 'embedded-node', x: 250, y: 110, title: 'Logger Suhu RTD ±0.1°C', role: 'Merekam suhu presisi tinggi di dalam setiap boks pendingin vaksin.', dataPoint: 'Probe sensor PT100 tahan beku', security: 'Hardware crypto memory anti-tamper', isoType: 'chip', accent: '#2563eb' },
      { id: 'p3', catalogId: 'ultra-cold-freezer', x: 310, y: 260, title: 'Ultra-Cold Hub (-80°C)', role: 'Penyimpanan transit vaksin dengan kompresor cadangan otomatis.', dataPoint: 'Sensor temperatur zona dingin ultra & alarm listrik', security: 'Akses biometrik petugas farmasi', isoType: 'warehouse', accent: '#06b6d4' },
      { id: 'p4', catalogId: 'blockchain-ledger', x: 500, y: 60, title: 'Blockchain Compliance Ledger', role: 'Mencatat bukti kepatuhan suhu CDOB tanpa dapat diubah/dimanipulasi.', dataPoint: 'Smart contract validasi rentang suhu (2-8°C)', security: 'Konsensus terdistribusi & tanda tangan regulator', isoType: 'blockchain', accent: '#7c3aed' },
      { id: 'p5', catalogId: 'cold-logistics', x: 560, y: 260, title: 'Armada Dingin Medis', role: 'Truk berpendingin aktif mengangkut vaksin antar-provinsi.', dataPoint: 'Telemetri kabin kargo & pelacak GPS', security: 'Kunci pintu elektronik geofencing', isoType: 'truck', accent: '#ea580c' },
      { id: 'p6', catalogId: 'hospital-pharmacy', x: 800, y: 260, title: 'Instalasi Farmasi Rumah Sakit', role: 'Menerima pasokan vaksin setelah validasi otomatis bebas penyimpangan suhu.', dataPoint: 'Scanner Datamatrix 2D & sistem resep RS', security: 'Verifikasi tanda tangan digital batch BPOM', isoType: 'market', accent: '#e11d48' }
    ],
    edges: [
      { id: 'pe1', source: 'p1', target: 'p3', flowType: 'physical', label: 'Vial Vaksin Tersegel', dataType: 'Aliran Fisik Produk Biologis', attributes: 'No. Batch, Jumlah Vial (10.000), Tanggal Produksi', decision: 'Penempatan di freezer zona ultra dingin' },
      { id: 'pe2', source: 'p3', target: 'p5', flowType: 'physical', label: 'Muatan Kargo Reefer', dataType: 'Aliran Fisik Pengiriman Dingin', attributes: 'ID Kontainer, Suhu Awal (3.8°C), Segel RFID', decision: 'Keberangkatan armada distribusi darurat' },
      { id: 'pe3', source: 'p5', target: 'p6', flowType: 'physical', label: 'Distribusi ke Rumah Sakit', dataType: 'Aliran Fisik Serah Terima Faskes', attributes: 'Bukti Serah Terima, Suhu Tiba (4.1°C)', decision: 'Pemberian otorisasi suntik vaksin ke pasien' },
      { id: 'pe4', source: 'p2', target: 'p4', flowType: 'data-condition', label: 'Log Suhu Terenkripsi', dataType: 'Data Telemetri Kepatuhan CDOB', attributes: 'Suhu Tiap 1 Menit, Status Baterai, Timestamp', decision: 'Pencatatan bukti audit permanen di Blockchain' },
      { id: 'pe5', source: 'p4', target: 'p6', flowType: 'data-decision', label: 'Smart Contract Release', dataType: 'Status Kelayakan Obat', attributes: 'Status: PASS (Tidak Pernah Menyimpang > 8°C)', decision: 'Otorisasi penggunaan vaksin di ruang tindakan' }
    ]
  },
  scratch: {
    id: 'scratch',
    title: 'Kanvas Kosong (Rancang Mandiri dari Scratch)',
    subtitle: 'Rancang arsitektur SCM kelompok Anda dari nol. Tentukan komponen dan buat skenario gangguan yang selaras dengan rancangan.',
    theme: 'light',
    disruptions: [],
    nodes: [],
    edges: []
  }
};

// ============================================================================
// 4. KOMPONEN ILUSTRASI ISOMETRIC 2.5D SVG
// ============================================================================
const IsometricIllustration = ({ type, accent = '#16a34a', isCyber = false }) => {
  return (
    <svg viewBox="0 0 120 90" className="w-24 h-16 mx-auto drop-shadow-sm select-none">
      <polygon
        points="60,84 12,60 60,36 108,60"
        fill={isCyber ? 'rgba(30, 41, 59, 0.9)' : '#f1f5f9'}
        stroke={accent}
        strokeWidth="2"
      />
      <polygon points="12,60 60,84 60,88 12,64" fill={accent} opacity="0.7" />
      <polygon points="108,60 60,84 60,88 108,64" fill={accent} opacity="0.45" />

      {type === 'farm' && (
        <g>
          <ellipse cx="44" cy="58" rx="10" ry="5" fill="#22c55e" />
          <ellipse cx="60" cy="50" rx="10" ry="5" fill="#16a34a" />
          <ellipse cx="76" cy="58" rx="10" ry="5" fill="#22c55e" />
          <polygon points="48,46 62,39 76,46 62,53" fill="#dc2626" />
          <polygon points="48,46 62,53 62,63 48,56" fill="#b91c1c" />
          <polygon points="76,46 62,53 62,63 76,56" fill="#ef4444" />
        </g>
      )}

      {type === 'robot' && (
        <g>
          {/* Lengan Robot 6-Axis */}
          <rect x="52" y="52" width="16" height="8" rx="2" fill="#1e293b" />
          <circle cx="60" cy="50" r="5" fill="#ea580c" />
          <line x1="60" y1="50" x2="68" y2="35" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
          <circle cx="68" cy="35" r="4" fill="#0f172a" />
          <line x1="68" y1="35" x2="55" y2="25" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
          <polygon points="52,22 55,27 49,27" fill="#38bdf8" />
        </g>
      )}

      {type === 'conveyor' && (
        <g>
          {/* Smart Conveyor */}
          <polygon points="30,52 60,38 90,52 60,66" fill="#334155" stroke="#0d9488" strokeWidth="1.5" />
          <line x1="38" y1="50" x2="48" y2="55" stroke="#94a3b8" strokeWidth="2" />
          <line x1="50" y1="44" x2="60" y2="49" stroke="#94a3b8" strokeWidth="2" />
          <line x1="62" y1="39" x2="72" y2="44" stroke="#94a3b8" strokeWidth="2" />
          {/* Paket di atas conveyor */}
          <polygon points="56,38 64,34 72,38 64,42" fill="#f59e0b" />
          <polygon points="56,38 64,42 64,49 56,45" fill="#d97706" />
          <polygon points="72,38 64,42 64,49 72,45" fill="#b45309" />
        </g>
      )}

      {type === 'machine' && (
        <g>
          {/* Mesin CNC */}
          <polygon points="36,44 60,32 84,44 60,56" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <polygon points="36,44 60,56 60,72 36,60" fill="#cbd5e1" />
          <polygon points="84,44 60,56 60,72 84,60" fill="#94a3b8" />
          <rect x="46" y="44" width="12" height="10" rx="1" fill="#0f172a" />
          <line x1="60" y1="36" x2="60" y2="48" stroke="#3b82f6" strokeWidth="2" />
        </g>
      )}

      {type === 'warehouse' && (
        <g>
          <polygon points="34,42 60,29 86,42 60,55" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
          <polygon points="34,42 60,55 60,73 34,60" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
          <polygon points="86,42 60,55 60,73 86,60" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.5" />
          <circle cx="60" cy="42" r="6" fill="#0284c7" />
          <text x="60" y="45" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">❄</text>
        </g>
      )}

      {type === 'factory' && (
        <g>
          <polygon points="32,44 58,31 84,44 58,57" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.5" />
          <polygon points="32,44 58,57 58,73 32,60" fill="#99f6e4" />
          <polygon points="84,44 58,57 58,73 84,60" fill="#5eead4" />
          <rect x="44" y="25" width="6" height="14" fill="#0f766e" rx="1" />
          <rect x="54" y="28" width="6" height="12" fill="#14b8a6" rx="1" />
        </g>
      )}

      {type === 'truck' && (
        <g>
          <polygon points="36,44 62,31 78,39 52,52" fill="#ffffff" stroke="#ea580c" strokeWidth="1.5" />
          <polygon points="36,44 52,52 52,65 36,57" fill="#fed7aa" />
          <polygon points="78,39 52,52 52,65 78,52" fill="#fdba74" />
          <polygon points="72,46 84,52 84,62 72,56" fill="#ea580c" />
          <circle cx="46" cy="64" r="3.5" fill="#1e293b" />
          <circle cx="74" cy="61" r="3.5" fill="#1e293b" />
        </g>
      )}

      {type === 'market' && (
        <g>
          <polygon points="36,44 60,32 84,44 60,56" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.5" />
          <polygon points="36,44 60,56 60,72 36,60" fill="#fecdd3" />
          <polygon points="84,44 60,56 60,72 84,60" fill="#fda4af" />
          <polygon points="40,51 60,61 64,57 44,47" fill="#e11d48" />
        </g>
      )}

      {type === 'recycle' && (
        <g>
          <polygon points="38,45 60,34 82,45 60,56" fill="#ecfccb" stroke="#65a30d" strokeWidth="1.5" />
          <polygon points="38,45 60,56 60,71 38,60" fill="#d9f99d" />
          <polygon points="82,45 60,56 60,71 82,60" fill="#bef264" />
          <circle cx="60" cy="45" r="8" fill="#4d7c0f" />
          <text x="60" y="48" textAnchor="middle" fill="#ffffff" fontSize="10">♻</text>
        </g>
      )}

      {type === 'chip' && (
        <g>
          <polygon points="40,52 60,42 80,52 60,62" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <polygon points="48,52 60,46 72,52 60,58" fill="#2563eb" />
          <text x="60" y="54" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">MCU</text>
        </g>
      )}

      {(type === 'sensor' || type === 'gateway' || type === 'drone') && (
        <g>
          <polygon points="46,54 60,47 74,54 60,61" fill="#0891b2" stroke="#cffafe" strokeWidth="1.5" />
          <line x1="60" y1="47" x2="60" y2="31" stroke="#06b6d4" strokeWidth="2.5" />
          <circle cx="60" cy="29" r="3.5" fill="#22d3ee" />
          <path d="M51,27 Q60,19 69,27" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {type === 'qr' && (
        <g>
          <polygon points="44,34 76,34 76,64 44,64" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" rx="4" />
          <rect x="49" y="39" width="8" height="8" fill="#312e81" />
          <rect x="63" y="39" width="8" height="8" fill="#312e81" />
          <rect x="49" y="52" width="8" height="8" fill="#312e81" />
        </g>
      )}

      {type === 'dashboard' && (
        <g>
          <rect x="38" y="26" width="44" height="30" rx="3" fill="#0f172a" stroke="#3b82f6" strokeWidth="2" />
          <rect x="41" y="29" width="38" height="23" fill="#eff6ff" />
          <rect x="45" y="42" width="5" height="8" fill="#22c55e" />
          <rect x="52" y="37" width="5" height="13" fill="#3b82f6" />
          <rect x="59" y="33" width="5" height="17" fill="#f59e0b" />
        </g>
      )}

      {type === 'blockchain' && (
        <g>
          <polygon points="38,44 46,40 54,44 46,48" fill="#a5b4fc" />
          <polygon points="38,44 46,48 46,56 38,52" fill="#6366f1" />
          <polygon points="54,44 46,48 46,56 54,52" fill="#4f46e5" />
          <polygon points="52,36 60,32 68,36 60,40" fill="#c4b5fd" />
          <polygon points="52,36 60,40 60,48 52,44" fill="#8b5cf6" />
          <polygon points="68,36 60,40 60,48 68,44" fill="#7c3aed" />
        </g>
      )}

      {type === 'ai' && (
        <g>
          <polygon points="60,26 76,35 76,53 60,62 44,53 44,35" fill="#581c87" stroke="#e879f9" strokeWidth="2" />
          <circle cx="60" cy="44" r="9" fill="#9333ea" />
          <text x="60" y="47" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">AI</text>
        </g>
      )}

      {type === 'security' && (
        <g>
          <path d="M60,25 L76,32 L76,46 C76,55 60,63 60,63 C60,63 44,55 44,46 L44,32 Z" fill="#dc2626" stroke="#fecaca" strokeWidth="2" />
          <path d="M55,44 L59,48 L66,40" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

// ============================================================================
// 5. KOMPONEN UTAMA SMART SCM STUDIO
// ============================================================================
export default function App() {
  const [activePresetId, setActivePresetId] = useState('zeroWaste');
  const [themeMode, setThemeMode] = useState('light');
  const [nodes, setNodes] = useState(PRESETS.zeroWaste.nodes);
  const [edges, setEdges] = useState(PRESETS.zeroWaste.edges);

  // Dynamic Component Catalog (User bisa tambah komponen kustom secara manual)
  const [catalog, setCatalog] = useState(INITIAL_COMPONENT_CATALOG);
  const [isAddCustomModalOpen, setIsAddCustomModalOpen] = useState(false);
  const [newCustomComponent, setNewCustomComponent] = useState({
    name: '',
    category: 'Komputasi Edge & Mikrokontroler',
    shortDesc: '',
    defaultRole: '',
    defaultDataPoint: '',
    defaultSecurity: '',
    accent: '#0284c7',
    isoType: 'machine'
  });

  // Modal & State Pembuat Skenario Gangguan Sendiri (Dari Scratch untuk Mahasiswa)
  const [isCustomScenarioModalOpen, setIsCustomScenarioModalOpen] = useState(false);
  const [customScenarioList, setCustomScenarioList] = useState([]);
  const [scenarioForm, setScenarioForm] = useState({
    title: '',
    category: 'Logistik & Distribusi',
    rootCause: '',
    detectionIndicator: '',
    delayHours: 24,
    initialHarvestKg: 5000,
    marketDemandKg: 4000,
    ambientTempC: 30,
    pricePerKgFresh: 15000,
    pricePerKgProcessed: 8000,
    mitigationStrategy: ''
  });

  // State Sidebar Kiri, Kanan, dan Panel Bawah (Semua Bisa Narrowed & Expanded)
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isRightSidebarExpanded, setIsRightSidebarExpanded] = useState(true);
  const [isBottomPanelExpanded, setIsBottomPanelExpanded] = useState(true);

  // State Simulasi Aliran Data Real-time
  const [isSimulating, setIsSimulating] = useState(true);
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [animProgress, setAnimProgress] = useState(0);

  // State Kanvas & Seleksi
  const [selectedNodeId, setSelectedNodeId] = useState('n7');
  const [selectedEdgeId, setSelectedEdgeId] = useState(null);
  const [connectingFromId, setConnectingFromId] = useState(null);
  const [activeFlowTool, setActiveFlowTool] = useState('data-condition');
  const [draggingNodeId, setDraggingNodeId] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  // Tab Panel Bawah
  const [bottomTab, setBottomTab] = useState('disruption_sim');
  const [searchCatalog, setSearchCatalog] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // Skenario Gangguan Terukur
  const [selectedDisruptionPreset, setSelectedDisruptionPreset] = useState('truck_delay');
  const [disruptionScenario, setDisruptionScenario] = useState(PRESETS.zeroWaste.disruptions[0]);

  const [mitigationOptions, setMitigationOptions] = useState({
    enableColdStorageBuffer: true,
    enableIoTRerouting: true,
    enableZeroWasteRepurposing: true,
    enableFefoPriority: true
  });

  const canvasRef = useRef(null);

  // Animasi Partikel Aliran Data
  useEffect(() => {
    let animationFrameId;
    let lastTime = performance.now();

    const animate = (currentTime) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (isSimulating) {
        setAnimProgress((prev) => (prev + delta * 0.45 * simulationSpeed) % 1);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isSimulating, simulationSpeed]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Muat Template Kasus: Skenario otomatis disesuaikan dengan template yang dipilih
  const handleLoadPreset = (presetKey) => {
    const preset = PRESETS[presetKey];
    if (!preset) return;
    setActivePresetId(presetKey);
    setNodes(JSON.parse(JSON.stringify(preset.nodes)));
    setEdges(JSON.parse(JSON.stringify(preset.edges)));
    setThemeMode(preset.theme);
    setSelectedNodeId(preset.nodes[0]?.id || null);
    setSelectedEdgeId(null);
    setConnectingFromId(null);

    // Sinkronisasi Skenario: Jika template punya skenario bawaan, pakai yang pertama.
    // Jika kanvas kosong (scratch), skenario dikosongkan agar mahasiswa membuat sendiri sesuai worksheet.
    if (preset.disruptions && preset.disruptions.length > 0) {
      setSelectedDisruptionPreset(preset.disruptions[0].id);
      setDisruptionScenario(preset.disruptions[0]);
    } else {
      setSelectedDisruptionPreset(null);
      setDisruptionScenario(null);
    }
    showToast(`Template "${preset.title}" aktif.`);
  };

  const handleSelectDisruption = (type) => {
    setSelectedDisruptionPreset(type);
    if (type === 'truck_delay') {
      setDisruptionScenario({
        title: 'Truk Tertahan 48 Jam & Kemacetan Lintas Provinsi',
        category: 'Logistik Dingin',
        rootCause: 'Kerusakan transmisi armada & cuaca ekstrem menyebabkan antrean pelabuhan 48 jam.',
        detectionIndicator: 'GPS Tracker status berhenti > 4 jam & Sensor Suhu kargo naik melampaui 12°C.',
        delayHours: 48,
        initialHarvestKg: 6000,
        marketDemandKg: 4800,
        ambientTempC: 32,
        pricePerKgFresh: 12000,
        pricePerKgProcessed: 6500,
        mitigationStrategy: 'Rerouting cepat ke Cold Storage transit + Alihkan surplus ke lini olahan saus (Zero-Waste)'
      });
    } else if (type === 'cooling_failure') {
      setDisruptionScenario({
        title: 'Kegagalan Kompresor Cold Storage / Freezer (Suhu Naik ke 22°C)',
        category: 'Penyimpanan & Mutu',
        rootCause: 'Pemadaman listrik lokal dan generator cadangan gagal memicu chiller kompresor utama.',
        detectionIndicator: 'Sensor IoT mengirim alarm Suhu > 10°C selama 30 menit ke dashboard manajer.',
        delayHours: 36,
        initialHarvestKg: 8000,
        marketDemandKg: 6500,
        ambientTempC: 30,
        pricePerKgFresh: 12000,
        pricePerKgProcessed: 6000,
        mitigationStrategy: 'Aktuator Chiller darurat aktif + Prioritas kirim cepat (FEFO) + Pengalihan surplus segera'
      });
    } else if (type === 'demand_drop') {
      setDisruptionScenario({
        title: 'Fluktuasi Drastis Permintaan Pasar (Pembatalan Order 40%)',
        category: 'Pasar & Inventori',
        rootCause: 'Perubahan mendadak daya beli pasar retail dan over-estimasi kebutuhan saat panen/produksi massal.',
        detectionIndicator: 'Sinkronisasi POS Retail ke ERP mendeteksi sisa stok rak melebihi threshold > 60%.',
        delayHours: 24,
        initialHarvestKg: 7500,
        marketDemandKg: 3500,
        ambientTempC: 28,
        pricePerKgFresh: 12000,
        pricePerKgProcessed: 7000,
        mitigationStrategy: 'Penyimpanan terkontrol diperpanjang + Aliran balik ke pabrik olahan sekunder'
      });
    }
  };

  // Tambah Komponen Manual Baru dari Dialog User
  const handleCreateCustomComponent = (e) => {
    e.preventDefault();
    if (!newCustomComponent.name.trim()) return;

    const newId = 'custom_' + Date.now();
    const created = {
      ...newCustomComponent,
      id: newId,
      badge: 'Kustom',
      icon: newCustomComponent.isoType === 'robot' ? Bot : newCustomComponent.isoType === 'conveyor' ? Cog : Wrench
    };

    setCatalog((prev) => [created, ...prev]);
    setIsAddCustomModalOpen(false);
    showToast(`Komponen kustom "${created.name}" berhasil dibuat!`);

    // Reset Form
    setNewCustomComponent({
      name: '',
      category: 'Komputasi Edge & Mikrokontroler',
      shortDesc: '',
      defaultRole: '',
      defaultDataPoint: '',
      defaultSecurity: '',
      accent: '#0284c7',
      isoType: 'machine'
    });
  };

  // Simpan Skenario Gangguan Baru Buatan Mahasiswa Sendiri
  const handleSaveCustomScenario = (e) => {
    e.preventDefault();
    if (!scenarioForm.title.trim()) return;

    const newScenarioId = 'custom_sc_' + Date.now();
    const createdScenario = {
      ...scenarioForm,
      id: newScenarioId
    };

    setCustomScenarioList((prev) => [createdScenario, ...prev]);
    setSelectedDisruptionPreset(newScenarioId);
    setDisruptionScenario(createdScenario);
    setIsCustomScenarioModalOpen(false);
    showToast(`Skenario gangguan kustom "${createdScenario.title}" berhasil dibuat dan diaktifkan!`);
  };

  // Drag & Drop & Add ke Kanvas
  const handleCatalogDragStart = (e, item) => {
    e.dataTransfer.setData('catalogId', item.id);
  };

  const handleCanvasDrop = (e) => {
    e.preventDefault();
    const catalogId = e.dataTransfer.getData('catalogId');
    if (!catalogId || !canvasRef.current) return;

    const item = catalog.find((c) => c.id === catalogId);
    if (!item) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(20, Math.min(920, (e.clientX - rect.left) / zoom - 85));
    const y = Math.max(20, Math.min(540, (e.clientY - rect.top) / zoom - 55));

    const newNode = {
      id: 'node_' + Date.now(),
      catalogId: item.id,
      x: Math.round(x),
      y: Math.round(y),
      title: item.name,
      role: item.defaultRole,
      dataPoint: item.defaultDataPoint,
      security: item.defaultSecurity,
      isoType: item.isoType,
      accent: item.accent
    };

    setNodes((prev) => [...prev, newNode]);
    setSelectedNodeId(newNode.id);
    setSelectedEdgeId(null);
    showToast(`Node "${item.name}" berhasil dipasang.`);
  };

  const handleAddComponentClick = (item) => {
    const offset = (nodes.length % 5) * 35;
    const newNode = {
      id: 'node_' + Date.now(),
      catalogId: item.id,
      x: 160 + offset,
      y: 160 + offset,
      title: item.name,
      role: item.defaultRole,
      dataPoint: item.defaultDataPoint,
      security: item.defaultSecurity,
      isoType: item.isoType,
      accent: item.accent
    };
    setNodes((prev) => [...prev, newNode]);
    setSelectedNodeId(newNode.id);
    setSelectedEdgeId(null);
    showToast(`Komponen "${item.name}" ditambahkan.`);
  };

  const handleNodeMouseDown = (e, node) => {
    e.stopPropagation();
    if (connectingFromId) {
      if (connectingFromId !== node.id) {
        createConnection(connectingFromId, node.id);
      }
      setConnectingFromId(null);
      return;
    }

    setSelectedNodeId(node.id);
    setSelectedEdgeId(null);
    setDraggingNodeId(node.id);
    const rect = canvasRef.current.getBoundingClientRect();
    setDragOffset({
      x: (e.clientX - rect.left) / zoom - node.x,
      y: (e.clientY - rect.top) / zoom - node.y
    });
  };

  const handleCanvasMouseMove = (e) => {
    if (!draggingNodeId || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const nx = Math.max(10, Math.min(980, (e.clientX - rect.left) / zoom - dragOffset.x));
    const ny = Math.max(10, Math.min(580, (e.clientY - rect.top) / zoom - dragOffset.y));

    setNodes((prev) =>
      prev.map((n) => (n.id === draggingNodeId ? { ...n, x: Math.round(nx), y: Math.round(ny) } : n))
    );
  };

  const handleCanvasMouseUp = () => {
    setDraggingNodeId(null);
  };

  const createConnection = (sourceId, targetId) => {
    const flowMeta = FLOW_TYPES.find((f) => f.id === activeFlowTool) || FLOW_TYPES[0];
    const newEdge = {
      id: 'edge_' + Date.now(),
      source: sourceId,
      target: targetId,
      flowType: flowMeta.id,
      label: flowMeta.label.replace('Data ', ''),
      dataType: flowMeta.defaultDataType,
      attributes: flowMeta.defaultAttributes,
      decision: 'Mendukung visibilitas dan otomatisasi proses'
    };
    setEdges((prev) => [...prev, newEdge]);
    setSelectedEdgeId(newEdge.id);
    setSelectedNodeId(null);
    showToast(`Koneksi "${flowMeta.label}" terbentuk.`);
  };

  const deleteNode = (id) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setEdges((prev) => prev.filter((e) => e.source !== id && e.target !== id));
    if (selectedNodeId === id) setSelectedNodeId(null);
  };

  const deleteEdge = (id) => {
    setEdges((prev) => prev.filter((e) => e.id !== id));
    if (selectedEdgeId === id) setSelectedEdgeId(null);
  };

  const updateSelectedNode = (field, value) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === selectedNodeId ? { ...n, [field]: value } : n))
    );
  };

  const updateSelectedEdge = (field, value) => {
    setEdges((prev) =>
      prev.map((edge) => {
        if (edge.id !== selectedEdgeId) return edge;
        if (field === 'flowType') {
          const ft = FLOW_TYPES.find((f) => f.id === value);
          return {
            ...edge,
            flowType: value,
            dataType: ft ? ft.defaultDataType : edge.dataType
          };
        }
        return { ...edge, [field]: value };
      })
    );
  };

  // Analisis Rancangan Worksheet: kemampuan & cakupan dari node/edge aktual
  const designAnalysis = useMemo(() => {
    const catalogById = new Map(catalog.map((c) => [c.id, c]));
    const enriched = nodes.map((n) => ({ node: n, cat: catalogById.get(n.catalogId) }));
    const textOf = ({ node, cat }) =>
      `${node.title || ''} ${node.role || ''} ${node.dataPoint || ''} ${cat?.name || ''} ${cat?.shortDesc || ''}`.toLowerCase();
    const categoryOf = ({ cat }) => (cat?.category || '').toLowerCase();
    const hasCategory = (keyword) => enriched.some((e) => categoryOf(e).includes(keyword));
    const hasText = (keywords) => enriched.some((e) => keywords.some((k) => textOf(e).includes(k)));
    const countCategory = (keyword) => enriched.filter((e) => categoryOf(e).includes(keyword)).length;

    const reverseFlowCount = edges.filter((e) => {
      const ft = FLOW_TYPES.find((f) => f.id === e.flowType);
      return e.flowType === 'reverse-flow' || ft?.category === 'Reverse';
    }).length;

    const capabilities = {
      compute: hasCategory('komputasi'),
      sensors: hasCategory('sensor'),
      autoId: hasCategory('auto-id'),
      actuators: hasCategory('aktuator'),
      robotics: hasCategory('robotika'),
      autonomy: hasCategory('software navigasi'),
      connectivity: hasCategory('konektivitas'),
      protocols: hasCategory('protokol'),
      dataPlatform: hasCategory('data platform'),
      enterprise: hasCategory('aplikasi enterprise'),
      security: hasCategory('keamanan'),
      blockchain: hasCategory('blockchain'),
      ai: hasCategory('ai, analitik'),
      visualization: hasCategory('visualisasi'),
      facilities: hasCategory('fasilitas')
    };

    capabilities.coldStorage = hasText(['cold storage', 'freezer', 'pendingin', 'dingin', 'chiller']);
    capabilities.zeroWaste = hasText(['zero-waste', 'zero waste', 'olahan', 'daur ulang', 'recycle']) || reverseFlowCount > 0;
    capabilities.traceability = capabilities.autoId || capabilities.blockchain || hasText(['traceability', 'qr', 'rfid', 'barcode']);
    capabilities.iotTelemetry = capabilities.sensors || capabilities.compute || capabilities.connectivity || capabilities.protocols;
    capabilities.fleet = capabilities.robotics || hasText(['agv', 'amr', 'drone', 'forklift', 'armada', 'robot']);
    capabilities.decisionFlow = edges.some((e) => FLOW_TYPES.find((f) => f.id === e.flowType)?.category === 'Keputusan');

    const capabilityMeta = [
      { key: 'sensors', label: 'Sensor / Telemetri', weight: 15 },
      { key: 'coldStorage', label: 'Cold Storage', weight: 15 },
      { key: 'actuators', label: 'Aktuator / Chiller', weight: 10 },
      { key: 'autoId', label: 'Auto-ID / RFID', weight: 10 },
      { key: 'connectivity', label: 'Konektivitas', weight: 10 },
      { key: 'ai', label: 'AI / Prediksi', weight: 10 },
      { key: 'visualization', label: 'Dashboard', weight: 10 },
      { key: 'blockchain', label: 'Blockchain / Audit', weight: 10 },
      { key: 'security', label: 'Keamanan', weight: 10 }
    ];

    const readinessScore = Math.round(
      capabilityMeta.reduce((sum, m) => sum + (capabilities[m.key] ? m.weight : 0), 0)
    );

    const flowTypeCounts = FLOW_TYPES.map((ft) => ({
      ...ft,
      count: edges.filter((e) => e.flowType === ft.id).length
    }));

    const nodeCountByCategory = Object.entries(
      enriched.reduce((acc, e) => {
        const key = e.cat?.category || 'Lainnya';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {})
    ).map(([category, count]) => ({ category, count }));

    return {
      nodeCount: nodes.length,
      edgeCount: edges.length,
      sensorCount: countCategory('sensor'),
      autoIdCount: countCategory('auto-id'),
      roboticsCount: countCategory('robotika'),
      facilityCount: countCategory('fasilitas'),
      capabilities,
      capabilityMeta,
      readinessScore,
      flowTypeCounts,
      reverseFlowCount,
      nodeCountByCategory
    };
  }, [nodes, edges, catalog]);

  // Kalkulasi Simulasi SCM Mendalam
  const simulationResults = useMemo(() => {
    if (!disruptionScenario) return null;

    const harvest = Number(disruptionScenario.initialHarvestKg) || 6000;
    const demand = Number(disruptionScenario.marketDemandKg) || 4800;
    const delay = Number(disruptionScenario.delayHours) || 48;
    const freshPrice = Number(disruptionScenario.pricePerKgFresh) || 12000;
    const processedPrice = Number(disruptionScenario.pricePerKgProcessed) || 6500;

    const caps = designAnalysis.capabilities;
    const coldStorageActive = caps.coldStorage && mitigationOptions.enableColdStorageBuffer;
    const iotAlertActive = (caps.iotTelemetry || caps.ai) && mitigationOptions.enableIoTRerouting;
    const zeroWasteActive = caps.zeroWaste && mitigationOptions.enableZeroWasteRepurposing;
    const fefoActive = mitigationOptions.enableFefoPriority;

    // 1. Kondisi Normal
    const normalFreshSold = Math.min(harvest, demand);
    const normalSurplus = Math.max(0, harvest - demand);
    const normalWaste = Math.round(normalSurplus * 0.30);
    const normalProcessed = normalSurplus - normalWaste;
    const normalServiceLevel = Math.round((normalFreshSold / demand) * 100);
    const normalRevenue = (normalFreshSold * freshPrice) + (normalProcessed * processedPrice);

    // 2. Saat Gangguan
    const tempImpact = Math.max(1, (disruptionScenario.ambientTempC - 20) / 10);
    const decayFactor = Math.min(0.85, (delay / 24) * 0.26 * tempImpact);
    const disruptedFreshSold = Math.round(normalFreshSold * (1 - decayFactor));
    const disruptedWaste = harvest - disruptedFreshSold;
    const disruptedServiceLevel = Math.round((disruptedFreshSold / demand) * 100);
    const disruptedRevenue = disruptedFreshSold * freshPrice;
    const disruptedLoss = disruptedWaste * freshPrice;

    // 3. Setelah Mitigasi
    let recoveryFactor = 0.05;
    if (coldStorageActive) recoveryFactor += 0.24;
    if (iotAlertActive) recoveryFactor += 0.14;
    if (caps.ai) recoveryFactor += 0.08;
    if (caps.actuators) recoveryFactor += 0.07;
    if (caps.autoId || caps.traceability) recoveryFactor += 0.05;
    if (caps.connectivity || caps.protocols) recoveryFactor += 0.05;
    if (caps.decisionFlow) recoveryFactor += 0.04;
    if (fefoActive) recoveryFactor += 0.08;

    const recoveredFresh = Math.min(
      demand,
      Math.round(disruptedFreshSold + (normalFreshSold - disruptedFreshSold) * Math.min(0.92, recoveryFactor * 1.5))
    );

    const remainingAtRisk = Math.max(0, harvest - recoveredFresh);
    const mitigatedProcessed = zeroWasteActive ? Math.round(remainingAtRisk * 0.88) : Math.round(remainingAtRisk * 0.12);
    const mitigatedFinalWaste = Math.max(0, remainingAtRisk - mitigatedProcessed);
    const mitigatedServiceLevel = Math.round((recoveredFresh / demand) * 100);
    const mitigatedRevenue = (recoveredFresh * freshPrice) + (mitigatedProcessed * processedPrice);
    const financialSavings = mitigatedRevenue - disruptedRevenue;

    return {
      designReadiness: designAnalysis.readinessScore,
      activeMitigations: [
        coldStorageActive ? 'Buffer Pendingin' : null,
        iotAlertActive ? 'IoT Early Reroute' : null,
        zeroWasteActive ? 'Reverse SCM / Olahan' : null,
        fefoActive ? 'Prioritas FEFO' : null
      ].filter(Boolean),
      normal: { freshSold: normalFreshSold, processed: normalProcessed, waste: normalWaste, serviceLevel: normalServiceLevel, revenue: normalRevenue },
      disrupted: { freshSold: disruptedFreshSold, waste: disruptedWaste, serviceLevel: disruptedServiceLevel, revenue: disruptedRevenue, financialLoss: disruptedLoss },
      mitigated: {
        freshSold: recoveredFresh,
        processed: mitigatedProcessed,
        waste: mitigatedFinalWaste,
        serviceLevel: mitigatedServiceLevel,
        revenue: mitigatedRevenue,
        financialSavings: financialSavings,
        wasteReductionPercent: Math.round(((disruptedWaste - mitigatedFinalWaste) / (disruptedWaste || 1)) * 100)
      }
    };
  }, [disruptionScenario, mitigationOptions, designAnalysis]);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  const selectedEdge = edges.find((e) => e.id === selectedEdgeId);

  const filteredCatalog = catalog.filter(
    (c) =>
      c.name.toLowerCase().includes(searchCatalog.toLowerCase()) ||
      c.category.toLowerCase().includes(searchCatalog.toLowerCase()) ||
      c.shortDesc.toLowerCase().includes(searchCatalog.toLowerCase())
  );

  const groupedCatalog = filteredCatalog.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const isCyber = themeMode === 'cyber';

  return (
    <div className={`h-screen flex flex-col font-sans overflow-hidden transition-colors duration-300 ${isCyber ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
      {/* TOAST NOTIFIKASI */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-2xl text-xs font-semibold animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL TAMBAH KOMPONEN KUSTOM MANUAL */}
      {isAddCustomModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`w-full max-w-md p-4 rounded-2xl border shadow-2xl ${isCyber ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between pb-3 border-b border-inherit">
              <div className="flex items-center gap-2">
                <Plus className="w-4 h-4 text-emerald-500" />
                <h3 className="font-bold text-sm">Tambah Komponen / Perangkat Kustom</h3>
              </div>
              <button onClick={() => setIsAddCustomModalOpen(false)} className="text-slate-400 hover:text-rose-500">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomComponent} className="space-y-3 mt-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Nama Perangkat / Node</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Robot AGV Pemindah / Chiller Darurat"
                  value={newCustomComponent.name}
                  onChange={(e) => setNewCustomComponent({ ...newCustomComponent, name: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Kategori Teknologi</label>
                  <select
                    value={newCustomComponent.category}
                    onChange={(e) => setNewCustomComponent({ ...newCustomComponent, category: e.target.value })}
                    className={`w-full px-2 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  >
                    <option value="Komputasi Edge & Mikrokontroler">Komputasi Edge & Mikrokontroler</option>
                    <option value="Sensor & Akuisisi Data">Sensor & Akuisisi Data</option>
                    <option value="Auto-ID, Tagging & Pelacakan">Auto-ID, Tagging & Pelacakan</option>
                    <option value="Aktuator & Kontrol Proses">Aktuator & Kontrol Proses</option>
                    <option value="Robotika & Otomasi">Robotika & Otomasi</option>
                    <option value="Software Navigasi & Otonomi">Software Navigasi & Otonomi</option>
                    <option value="Konektivitas & Jaringan">Konektivitas & Jaringan</option>
                    <option value="Protokol & Integrasi IoT">Protokol & Integrasi IoT</option>
                    <option value="Data Platform & Cloud">Data Platform & Cloud</option>
                    <option value="Aplikasi Enterprise">Aplikasi Enterprise</option>
                    <option value="Keamanan & Identitas">Keamanan & Identitas</option>
                    <option value="Blockchain & Distributed Ledger">Blockchain & Distributed Ledger</option>
                    <option value="AI, Analitik & Simulasi">AI, Analitik & Simulasi</option>
                    <option value="Visualisasi, Pelaporan & Peringatan">Visualisasi, Pelaporan & Peringatan</option>
                    <option value="Fasilitas & Infrastruktur Fisik">Fasilitas & Infrastruktur Fisik</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Tipe Ilustrasi</label>
                  <select
                    value={newCustomComponent.isoType}
                    onChange={(e) => setNewCustomComponent({ ...newCustomComponent, isoType: e.target.value })}
                    className={`w-full px-2 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  >
                    <option value="robot">Robot Manipulator</option>
                    <option value="conveyor">Conveyor Jalur</option>
                    <option value="machine">Mesin CNC / Mesin</option>
                    <option value="truck">Armada / AGV</option>
                    <option value="warehouse">Gudang / Storage</option>
                    <option value="farm">Lahan / Kebun</option>
                    <option value="factory">Pabrik / Cleanroom</option>
                    <option value="sensor">Sensor IoT</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Deskripsi Singkat</label>
                <input
                  type="text"
                  placeholder="Deskripsi peran perangkat di lini rantai pasok"
                  value={newCustomComponent.shortDesc}
                  onChange={(e) => setNewCustomComponent({ ...newCustomComponent, shortDesc: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Titik Pengambilan Data</label>
                <input
                  type="text"
                  placeholder="Misal: Sensor torsi sendi, port I2C, Kamera QC"
                  value={newCustomComponent.defaultDataPoint}
                  onChange={(e) => setNewCustomComponent({ ...newCustomComponent, defaultDataPoint: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Kontrol Keamanan / Akses</label>
                <input
                  type="text"
                  placeholder="Misal: Isolasi subnet OT, enkripsi TLS 1.3, Token HMAC"
                  value={newCustomComponent.defaultSecurity}
                  onChange={(e) => setNewCustomComponent({ ...newCustomComponent, defaultSecurity: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddCustomModalOpen(false)}
                  className="px-3 py-1.5 rounded-lg border text-slate-600 dark:text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
                >
                  Simpan Komponen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL BUAT SKENARIO GANGGUAN SENDIRI (UNTUK MAHASISWA MEMBUAT DARI SCRATCH) */}
      {isCustomScenarioModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`w-full max-w-lg p-5 rounded-2xl border shadow-2xl ${isCyber ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between pb-3 border-b border-inherit">
              <div className="flex items-center gap-2 text-amber-500">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  Rancang Skenario Gangguan Kritis Sendiri
                </h3>
              </div>
              <button onClick={() => setIsCustomScenarioModalOpen(false)} className="text-slate-400 hover:text-rose-500">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomScenario} className="space-y-3 mt-3 text-xs max-h-[75vh] overflow-y-auto pr-1">
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="block font-semibold mb-1">Judul Skenario Gangguan</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Pemogokan Pekerja Pabrik / Banjir Bandang Pelabuhan"
                    value={scenarioForm.title}
                    onChange={(e) => setScenarioForm({ ...scenarioForm, title: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Kategori Kasus</label>
                  <select
                    value={scenarioForm.category}
                    onChange={(e) => setScenarioForm({ ...scenarioForm, category: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  >
                    <option value="Manufaktur & Produksi">Manufaktur</option>
                    <option value="Pertanian & Pangan">Pertanian</option>
                    <option value="Medis & Farmasi">Medis/Farmasi</option>
                    <option value="Logistik & Transportasi">Logistik</option>
                    <option value="Pasar & Retail">Pasar/Retail</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Akar Masalah (Root Cause)</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Jelaskan apa yang memicu gangguan kritis ini terjadi..."
                  value={scenarioForm.rootCause}
                  onChange={(e) => setScenarioForm({ ...scenarioForm, rootCause: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Indikator Deteksi Dini (Sensor / Alarm)</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Sensor getaran CNC > 85Hz / Alarm suhu kargo naik > 15°C"
                  value={scenarioForm.detectionIndicator}
                  onChange={(e) => setScenarioForm({ ...scenarioForm, detectionIndicator: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Durasi Delay (Jam)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={scenarioForm.delayHours}
                    onChange={(e) => setScenarioForm({ ...scenarioForm, delayHours: Number(e.target.value) })}
                    className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Volume Panen/Batch (Unit/kg)</label>
                  <input
                    type="number"
                    min="100"
                    required
                    value={scenarioForm.initialHarvestKg}
                    onChange={(e) => setScenarioForm({ ...scenarioForm, initialHarvestKg: Number(e.target.value) })}
                    className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Permintaan Pasar (Unit/kg)</label>
                  <input
                    type="number"
                    min="100"
                    required
                    value={scenarioForm.marketDemandKg}
                    onChange={(e) => setScenarioForm({ ...scenarioForm, marketDemandKg: Number(e.target.value) })}
                    className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Harga Jual Normal (Rp/Unit)</label>
                  <input
                    type="number"
                    value={scenarioForm.pricePerKgFresh}
                    onChange={(e) => setScenarioForm({ ...scenarioForm, pricePerKgFresh: Number(e.target.value) })}
                    className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Harga Jual Olahan/Daur Ulang (Rp/Unit)</label>
                  <input
                    type="number"
                    value={scenarioForm.pricePerKgProcessed}
                    onChange={(e) => setScenarioForm({ ...scenarioForm, pricePerKgProcessed: Number(e.target.value) })}
                    className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Rekomendasi Respons & Mitigasi Resiliensi</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Langkah mitigasi operasional (misal: rerouting, buffer stok, alihkan ke lini daur ulang/olahan)..."
                  value={scenarioForm.mitigationStrategy}
                  onChange={(e) => setScenarioForm({ ...scenarioForm, mitigationStrategy: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCustomScenarioModalOpen(false)}
                  className="px-3 py-1.5 rounded-lg border text-slate-600 dark:text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold"
                >
                  Aktifkan Skenario Baru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TOP HEADER BAR                                                        */}
      {/* ===================================================================== */}
      <header className={`border-b px-4 py-2 flex items-center justify-between gap-3 z-30 shrink-0 ${isCyber ? 'bg-slate-900/95 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}`}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-xs">
            <Network className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-tight">SmartSCM Studio</h1>
            <p className={`text-[10px] ${isCyber ? 'text-slate-400' : 'text-slate-500'}`}>
              Arsitektur Jaringan Rantai Pasok & Simulator Aliran Data Multi-Industri
            </p>
          </div>
        </div>

        {/* TEMPLATE KASUS MULTI-INDUSTRI ATAU KANVAS KOSONG DARI SCRATCH */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-semibold opacity-70 hidden md:inline">Template / Mode:</span>
          {Object.entries(PRESETS).map(([key, p]) => (
            <button
              key={key}
              onClick={() => handleLoadPreset(key)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                activePresetId === key
                  ? 'bg-emerald-600 text-white shadow-xs font-semibold'
                  : isCyber
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {key === 'scratch' ? '✨ Kanvas Kosong (Scratch)' : p.title.split(' ')[1] || p.title}
            </button>
          ))}
        </div>

        {/* KONTROL ALIRAN DATA & THEME */}
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-xl border ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                isSimulating ? 'bg-emerald-500 text-white shadow-xs' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
              title={isSimulating ? 'Pause Aliran' : 'Jalankan Aliran'}
            >
              {isSimulating ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isSimulating ? 'Streaming' : 'Paused'}</span>
            </button>

            <button
              onClick={() => setSimulationSpeed((s) => (s === 1 ? 2 : s === 2 ? 3 : 1))}
              className="px-1.5 py-1 rounded-lg text-xs font-mono font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
              title="Kecepatan Aliran Partikel"
            >
              {simulationSpeed}x
            </button>
          </div>

          <button
            onClick={() => setThemeMode(isCyber ? 'light' : 'cyber')}
            className={`p-1.5 rounded-xl border transition-all ${isCyber ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
            title="Ganti Tema Visual"
          >
            {isCyber ? <Sparkles className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* MAIN CONTAINER: SIDEBAR KIRI + KANVAS + SIDEBAR KANAN                 */}
      {/* ===================================================================== */}
      <div className="flex-1 flex overflow-hidden relative">

        {/* ------------------------------------------------------------------- */}
        {/* SIDEBAR KIRI: KATALOG KOMPONEN LENGKAP & INDEPENDENT SCROLL         */}
        {/* ------------------------------------------------------------------- */}
        <aside
          className={`border-r flex flex-col transition-all duration-300 ease-in-out shrink-0 z-20 ${
            isSidebarExpanded ? 'w-72 sm:w-80' : 'w-14'
          } ${isCyber ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
        >
          {/* Header Sidebar Kiri + Tombol Tambah Kustom + Toggle */}
          <div className="p-2 border-b border-inherit flex items-center justify-between gap-1 shrink-0">
            {isSidebarExpanded ? (
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Katalog Komponen
                </span>
                <p className="text-[10px] opacity-60 truncate">Semua Perangkat & Node SCM</p>
              </div>
            ) : (
              <div className="w-full flex justify-center">
                <Box className="w-4 h-4 text-emerald-500" />
              </div>
            )}

            <div className="flex items-center gap-1">
              {isSidebarExpanded && (
                <button
                  onClick={() => setIsAddCustomModalOpen(true)}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-xs"
                  title="Tambah Perangkat Kustom Baru"
                >
                  <Plus className="w-3 h-3" />
                  <span>Kustom</span>
                </button>
              )}

              <button
                onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
                className={`p-1.5 rounded-lg border transition-colors ${
                  isCyber ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
                }`}
                title={isSidebarExpanded ? 'Persempit Sidebar (Narrow View)' : 'Perluas Sidebar (Expanded View)'}
              >
                {isSidebarExpanded ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Search Box (Expanded Only) */}
          {isSidebarExpanded && (
            <div className="p-2 border-b border-inherit shrink-0">
              <input
                type="text"
                value={searchCatalog}
                onChange={(e) => setSearchCatalog(e.target.value)}
                placeholder="Cari Robot, Conveyor, Sensor..."
                className={`w-full px-2.5 py-1.5 rounded-lg text-xs border outline-none ${
                  isCyber ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-emerald-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-emerald-500'
                }`}
              />
            </div>
          )}

          {/* DAFTAR KOMPONEN: SCROLL MANDIRI (HANYA DIV INI YANG TERSCROLL) */}
          <div className="flex-1 overflow-y-auto p-2 space-y-3 min-h-0">
            {isSidebarExpanded ? (
              Object.entries(groupedCatalog).map(([category, items]) => (
                <div key={category} className="space-y-1">
                  <h4 className={`text-[10px] font-bold uppercase tracking-wider px-1 ${isCyber ? 'text-slate-400' : 'text-slate-500'}`}>
                    {category}
                  </h4>
                  {items.map((item) => {
                    const IconComponent = item.icon || Box;
                    return (
                      <div
                        key={item.id}
                        draggable
                        onDragStart={(e) => handleCatalogDragStart(e, item)}
                        className={`group p-2 rounded-xl border cursor-grab active:cursor-grabbing transition-all flex items-center justify-between gap-2 ${
                          isCyber ? 'bg-slate-800/70 border-slate-700/80 hover:border-emerald-500/60 hover:bg-slate-800' : 'bg-slate-50/80 border-slate-200 hover:border-emerald-400 hover:bg-white hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${item.accent}20`, color: item.accent }}
                          >
                            <IconComponent className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-semibold truncate block">{item.name}</span>
                            <p className={`text-[10px] truncate ${isCyber ? 'text-slate-400' : 'text-slate-500'}`}>
                              {item.shortDesc}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleAddComponentClick(item)}
                          className={`p-1.5 rounded-lg shrink-0 ${
                            isCyber ? 'bg-slate-700 hover:bg-emerald-600 text-slate-200' : 'bg-white border border-slate-200 hover:bg-emerald-600 hover:text-white text-slate-600'
                          }`}
                          title="Tambah ke Kanvas"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center gap-2">
                {filteredCatalog.map((item) => {
                  const IconComponent = item.icon || Box;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleAddComponentClick(item)}
                      draggable
                      onDragStart={(e) => handleCatalogDragStart(e, item)}
                      title={`${item.name} — ${item.shortDesc}`}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all group relative cursor-grab active:cursor-grabbing border ${
                        isCyber ? 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:bg-slate-700' : 'bg-slate-50 border-slate-200 hover:border-emerald-500 hover:bg-white hover:shadow-xs'
                      }`}
                      style={{ color: item.accent }}
                    >
                      <IconComponent className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* ------------------------------------------------------------------- */}
        {/* AREA TENGAH: KANVAS ARSITEKTUR & ALIRAN DATA                        */}
        {/* ------------------------------------------------------------------- */}
        <main className="flex-1 flex flex-col relative overflow-hidden">
          {/* TOOLBAR ALIRAN */}
          <div className={`px-3 py-1.5 border-b flex flex-wrap items-center justify-between gap-2 z-10 shrink-0 ${isCyber ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-slate-200'}`}>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-bold opacity-75 mr-1">Tipe Aliran:</span>
              {FLOW_TYPES.map((ft) => {
                const active = activeFlowTool === ft.id;
                const col = isCyber ? ft.cyberColor : ft.color;
                return (
                  <button
                    key={ft.id}
                    onClick={() => setActiveFlowTool(ft.id)}
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-medium border transition-all ${
                      active ? 'ring-2 ring-offset-1 ring-emerald-500 font-bold' : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{
                      borderColor: col,
                      backgroundColor: active ? `${col}22` : 'transparent'
                    }}
                  >
                    <span
                      className="w-3 h-0.5 inline-block"
                      style={{
                        backgroundColor: col,
                        borderTop: ft.dash !== 'none' ? `2px dashed ${col}` : `3px solid ${col}`
                      }}
                    />
                    <span>{ft.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              {connectingFromId && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-amber-500 text-white animate-pulse flex items-center gap-1">
                  Pilih node tujuan...
                  <button onClick={() => setConnectingFromId(null)} className="ml-1 underline">Batal</button>
                </span>
              )}

              <button
                onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(1)))}
                className="p-1 rounded-lg border border-slate-300 dark:border-slate-700"
              >
                <ZoomOut className="w-3 h-3" />
              </button>
              <span className="text-[11px] font-mono w-8 text-center">{Math.round(zoom * 100)}%</span>
              <button
                onClick={() => setZoom((z) => Math.min(1.3, +(z + 0.1).toFixed(1)))}
                className="p-1 rounded-lg border border-slate-300 dark:border-slate-700"
              >
                <ZoomIn className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* KANVAS ZOOMABLE */}
          <div
            ref={canvasRef}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleCanvasDrop}
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            onClick={() => {
              setSelectedNodeId(null);
              setSelectedEdgeId(null);
              setConnectingFromId(null);
            }}
            className="relative flex-1 overflow-auto select-none"
            style={{
              backgroundImage: isCyber
                ? 'radial-gradient(circle at 50% 20%, #1e1b4b 0%, #090d16 100%)'
                : 'radial-gradient(#cbd5e1 1px, transparent 1px)',
              backgroundSize: isCyber ? '100% 100%' : '20px 20px',
              backgroundColor: isCyber ? '#090d16' : '#f8fafc'
            }}
          >
            <div
              className="relative w-[1100px] h-[640px] origin-top-left transition-transform duration-150"
              style={{ transform: `scale(${zoom})` }}
            >
              {/* SVG EDGES & PARTIKEL */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  {FLOW_TYPES.map((ft) => (
                    <marker
                      key={ft.id}
                      id={`arrow-${ft.id}`}
                      markerWidth="9"
                      markerHeight="6"
                      refX="8"
                      refY="3"
                      orient="auto"
                    >
                      <polygon points="0 0, 9 3, 0 6" fill={isCyber ? ft.cyberColor : ft.color} />
                    </marker>
                  ))}
                  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
                    <feMerge>
                      <feMergeNode />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {edges.map((edge) => {
                  const sNode = nodes.find((n) => n.id === edge.source);
                  const tNode = nodes.find((n) => n.id === edge.target);
                  if (!sNode || !tNode) return null;

                  const ft = FLOW_TYPES.find((f) => f.id === edge.flowType) || FLOW_TYPES[0];
                  const strokeCol = isCyber ? ft.cyberColor : ft.color;
                  const particleCol = ft.particleColor || strokeCol;
                  const isSelected = selectedEdgeId === edge.id;

                  const x1 = sNode.x + 88;
                  const y1 = sNode.y + 62;
                  const x2 = tNode.x + 88;
                  const y2 = tNode.y + 62;

                  const dx = x2 - x1;
                  const dy = y2 - y1;
                  const cx = (x1 + x2) / 2 - dy * 0.12;
                  const cy = (y1 + y2) / 2 + dx * 0.12;
                  const labelX = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
                  const labelY = 0.25 * y1 + 0.5 * cy + 0.25 * y2;

                  const t = animProgress;
                  const t2 = (animProgress + 0.5) % 1;

                  const px1 = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
                  const py1 = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;

                  const px2 = (1 - t2) * (1 - t2) * x1 + 2 * (1 - t2) * t2 * cx + t2 * t2 * x2;
                  const py2 = (1 - t2) * (1 - t2) * y1 + 2 * (1 - t2) * t2 * cy + t2 * t2 * y2;

                  return (
                    <g
                      key={edge.id}
                      className="pointer-events-auto cursor-pointer group"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedEdgeId(edge.id);
                        setSelectedNodeId(null);
                      }}
                    >
                      <path d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} fill="none" stroke="transparent" strokeWidth="16" />

                      <path
                        d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                        fill="none"
                        stroke={strokeCol}
                        strokeWidth={isSelected ? ft.width + 2 : ft.width}
                        strokeDasharray={ft.dash === 'none' ? undefined : ft.dash}
                        markerEnd={`url(#arrow-${ft.id})`}
                        opacity={isSimulating ? 0.75 : 1}
                      />

                      {/* PARTIKEL ANIMASI ALIRAN */}
                      {isSimulating && (
                        <g>
                          <circle cx={px1} cy={py1} r={isSelected ? 4 : 3} fill={particleCol} filter={isCyber ? 'url(#glow)' : undefined} />
                          <circle cx={px2} cy={py2} r={isSelected ? 3 : 2} fill={particleCol} opacity={0.8} />
                        </g>
                      )}

                      <g transform={`translate(${labelX}, ${labelY})`}>
                        <rect
                          x="-50"
                          y="-9"
                          width="100"
                          height="18"
                          rx="9"
                          fill={isSelected ? strokeCol : isCyber ? '#0f172a' : '#ffffff'}
                          stroke={strokeCol}
                          strokeWidth={isSelected ? '2' : '1'}
                        />
                        <text
                          x="0"
                          y="3"
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="600"
                          fill={isSelected ? '#ffffff' : isCyber ? '#f1f5f9' : '#1e293b'}
                        >
                          {edge.label.length > 18 ? edge.label.slice(0, 17) + '…' : edge.label}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>

              {/* NODE-NODE ISOMETRIC */}
              {nodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isConnectingSource = connectingFromId === node.id;

                return (
                  <div
                    key={node.id}
                    onMouseDown={(e) => handleNodeMouseDown(e, node)}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      left: node.x,
                      top: node.y,
                      borderColor: isSelected ? '#10b981' : isConnectingSource ? '#f59e0b' : node.accent
                    }}
                    className={`absolute w-[176px] rounded-2xl border-2 p-2 cursor-move transition-shadow ${
                      isCyber ? 'bg-slate-900/90 backdrop-blur-xs shadow-[0_8px_25px_rgba(0,0,0,0.6)]' : 'bg-white/95 backdrop-blur-xs shadow-xs hover:shadow-md'
                    } ${isSelected ? 'ring-4 ring-emerald-500/30 z-20' : 'z-10'}`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className="text-[9px] font-bold uppercase px-1.5 py-0.2 rounded-md truncate"
                        style={{ backgroundColor: `${node.accent}22`, color: isCyber ? '#e2e8f0' : node.accent }}
                      >
                        {node.isoType}
                      </span>

                      <button
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          setConnectingFromId(connectingFromId === node.id ? null : node.id);
                        }}
                        title="Tarik Aliran Data ke Node Lain"
                        className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[9px] font-bold ${
                          isConnectingSource ? 'bg-amber-500 text-white' : isCyber ? 'bg-slate-800 hover:bg-emerald-600 text-cyan-300' : 'bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-600'
                        }`}
                      >
                        <Share2 className="w-2.5 h-2.5" />
                        <span>Koneksi</span>
                      </button>
                    </div>

                    <IsometricIllustration type={node.isoType} accent={node.accent} isCyber={isCyber} />

                    <div className="text-center mt-1">
                      <h4 className="text-[11px] font-bold leading-tight line-clamp-1">{node.title}</h4>
                      <p className={`text-[9px] mt-0.5 line-clamp-2 leading-snug ${isCyber ? 'text-slate-400' : 'text-slate-500'}`}>
                        {node.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>

        {/* ------------------------------------------------------------------- */}
        {/* SIDEBAR KANAN: INSPECTOR PROPERTI & NARROW/EXPANDED TOGGLE          */}
        {/* ------------------------------------------------------------------- */}
        <aside
          className={`border-l flex flex-col transition-all duration-300 ease-in-out shrink-0 z-20 ${
            isRightSidebarExpanded ? 'w-72 lg:w-80' : 'w-14'
          } ${isCyber ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
        >
          {/* Header Inspector */}
          <div className="p-2 border-b border-inherit flex items-center justify-between gap-1 shrink-0">
            <button
              onClick={() => setIsRightSidebarExpanded(!isRightSidebarExpanded)}
              className={`p-1.5 rounded-lg border transition-colors ${
                isCyber ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
              }`}
              title={isRightSidebarExpanded ? 'Persempit Inspector' : 'Perluas Inspector'}
            >
              {isRightSidebarExpanded ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
            </button>

            {isRightSidebarExpanded ? (
              <div className="flex items-center gap-1.5 min-w-0">
                <Sliders className="w-4 h-4 text-emerald-500 shrink-0" />
                <h2 className="text-[11px] font-bold uppercase tracking-wider truncate">Inspector Komponen</h2>
              </div>
            ) : (
              <div className="w-full flex justify-center">
                <Sliders className="w-4 h-4 text-emerald-500" />
              </div>
            )}

            {isRightSidebarExpanded && (selectedNode || selectedEdge) && (
              <button
                onClick={() => (selectedNode ? deleteNode(selectedNode.id) : deleteEdge(selectedEdge.id))}
                className="flex items-center gap-1 text-[10px] text-rose-500 hover:bg-rose-500/10 px-1.5 py-1 rounded-lg font-medium shrink-0"
              >
                <Trash2 className="w-3 h-3" />
                <span>Hapus</span>
              </button>
            )}
          </div>

          {/* Isi Inspector (Scroll Mandiri) */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-2.5 min-h-0 text-xs">
            {isRightSidebarExpanded ? (
              selectedNode ? (
                <div className="space-y-2.5">
                  <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    <span className="text-[9px] font-bold uppercase text-emerald-600 dark:text-emerald-400">Node Terpilih</span>
                    <p className="font-bold text-xs mt-0.5">{selectedNode.title}</p>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[11px]">Nama Perangkat / Fasilitas</label>
                    <input
                      type="text"
                      value={selectedNode.title}
                      onChange={(e) => updateSelectedNode('title', e.target.value)}
                      className={`w-full px-2.5 py-1 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[11px]">Fungsi & Peran di Rantai Pasok</label>
                    <textarea
                      rows={2}
                      value={selectedNode.role}
                      onChange={(e) => updateSelectedNode('role', e.target.value)}
                      className={`w-full px-2.5 py-1 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[11px]">Titik Pengambilan Data</label>
                    <input
                      type="text"
                      value={selectedNode.dataPoint}
                      onChange={(e) => updateSelectedNode('dataPoint', e.target.value)}
                      className={`w-full px-2.5 py-1 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[11px] flex items-center gap-1 text-rose-500">
                      <Lock className="w-3 h-3" />
                      <span>Kontrol Keamanan & Hak Akses</span>
                    </label>
                    <textarea
                      rows={2}
                      value={selectedNode.security}
                      onChange={(e) => updateSelectedNode('security', e.target.value)}
                      className={`w-full px-2.5 py-1 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    />
                  </div>
                </div>
              ) : selectedEdge ? (
                <div className="space-y-2.5">
                  <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <span className="text-[9px] font-bold uppercase text-blue-600 dark:text-blue-400">Jalur Terpilih</span>
                    <p className="font-bold text-xs mt-0.5">
                      {(nodes.find((n) => n.id === selectedEdge.source)?.title || 'A')} →{' '}
                      {(nodes.find((n) => n.id === selectedEdge.target)?.title || 'B')}
                    </p>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[11px]">Kategori Aliran</label>
                    <select
                      value={selectedEdge.flowType}
                      onChange={(e) => updateSelectedEdge('flowType', e.target.value)}
                      className={`w-full px-2 py-1 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    >
                      {FLOW_TYPES.map((ft) => (
                        <option key={ft.id} value={ft.id}>{ft.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[11px]">Label Garis</label>
                    <input
                      type="text"
                      value={selectedEdge.label}
                      onChange={(e) => updateSelectedEdge('label', e.target.value)}
                      className={`w-full px-2.5 py-1 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[11px]">Jenis Data</label>
                    <input
                      type="text"
                      value={selectedEdge.dataType}
                      onChange={(e) => updateSelectedEdge('dataType', e.target.value)}
                      className={`w-full px-2.5 py-1 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[11px]">Atribut (Payload)</label>
                    <textarea
                      rows={2}
                      value={selectedEdge.attributes}
                      onChange={(e) => updateSelectedEdge('attributes', e.target.value)}
                      className={`w-full px-2.5 py-1 rounded-lg border outline-none ${isCyber ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    />
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 opacity-70 text-xs space-y-2">
                  <Info className="w-6 h-6 mx-auto text-slate-400" />
                  <p className="font-semibold text-xs">Pilih Komponen</p>
                  <p className="text-[11px]">Klik salah satu node atau garis di kanvas untuk mengonfigurasi detail teknis.</p>
                </div>
              )
            ) : (
              <div className="flex flex-col items-center gap-3 py-2">
                <button
                  onClick={() => setIsRightSidebarExpanded(true)}
                  className="p-1.5 rounded-xl border hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                  title="Klik untuk membuka Inspector"
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* ===================================================================== */}
      {/* PANEL BAWAH: SIMULASI GANGGUAN & BISA NARROWED / EXPANDED              */}
      {/* ===================================================================== */}
      <section className={`border-t flex flex-col shrink-0 transition-all duration-300 ease-in-out ${
        isBottomPanelExpanded ? 'max-h-72' : 'h-10 overflow-hidden'
      } ${isCyber ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>

        {/* HEADER PANEL BAWAH DENGAN TOMBOL NARROW / EXPAND (CHEVRON UP / DOWN) */}
        <div className="px-3 py-1.5 border-b border-inherit flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsBottomPanelExpanded(!isBottomPanelExpanded)}
              className={`p-1 rounded-lg border transition-colors mr-1 ${
                isCyber ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
              }`}
              title={isBottomPanelExpanded ? 'Kecilkan Panel Simulasi (Narrow View)' : 'Buka Panel Simulasi (Expanded View)'}
            >
              {isBottomPanelExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => { setBottomTab('disruption_sim'); setIsBottomPanelExpanded(true); }}
              className={`px-2.5 py-1 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
                bottomTab === 'disruption_sim' && isBottomPanelExpanded
                  ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                  : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Simulasi Skenario Gangguan</span>
            </button>

            <button
              onClick={() => { setBottomTab('dashboard_mockup'); setIsBottomPanelExpanded(true); }}
              className={`px-2.5 py-1 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
                bottomTab === 'dashboard_mockup' && isBottomPanelExpanded
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Mockup Dashboard & Traceability</span>
            </button>

            <button
              onClick={() => { setBottomTab('data_trace'); setIsBottomPanelExpanded(true); }}
              className={`px-2.5 py-1 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
                bottomTab === 'data_trace' && isBottomPanelExpanded
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                  : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Tabel Aliran Data</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] opacity-75 font-mono">
              Worksheet: <b>{designAnalysis.nodeCount} node</b> / <b>{designAnalysis.edgeCount} aliran</b>
            </span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold ${
              designAnalysis.readinessScore >= 70
                ? 'bg-emerald-500/15 text-emerald-600'
                : designAnalysis.readinessScore >= 40
                  ? 'bg-amber-500/15 text-amber-600'
                  : 'bg-rose-500/15 text-rose-600'
            }`}>
              Kesiapan {designAnalysis.readinessScore}%
            </span>
          </div>
        </div>

        {/* ISI PANEL BAWAH (HANYA DITAMPILKAN SAAT EXPANDED) */}
        {isBottomPanelExpanded && (
          <div className="flex-1 overflow-y-auto p-3 min-h-0 text-xs">
            {bottomTab === 'disruption_sim' && (
              disruptionScenario ? (
                <div className="space-y-2.5">
                  {/* PILIHAN SKENARIO GANGGUAN & TOGGLE MITIGASI */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-slate-500/5 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-bold">Pilih Gangguan Kritis:</span>
                      <div className="flex gap-1.5 flex-wrap">
                        {/* Tampilkan skenario bawaan HANYA jika template yang bersangkutan dipilih */}
                        {PRESETS[activePresetId]?.disruptions?.map((sc) => (
                          <button
                            key={sc.id}
                            onClick={() => {
                              setSelectedDisruptionPreset(sc.id);
                              setDisruptionScenario(sc);
                            }}
                            className={`px-2 py-0.5 rounded-lg text-xs font-medium transition-all ${
                              selectedDisruptionPreset === sc.id
                                ? 'bg-amber-500 text-white font-bold shadow-xs'
                                : 'bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                            }`}
                          >
                            {sc.label}
                          </button>
                        ))}

                        {/* Skenario Kustom Buatan Mahasiswa Sendiri */}
                        {customScenarioList.map((csc) => (
                          <button
                            key={csc.id}
                            onClick={() => {
                              setSelectedDisruptionPreset(csc.id);
                              setDisruptionScenario(csc);
                            }}
                            className={`px-2 py-0.5 rounded-lg text-xs font-medium transition-all ${
                              selectedDisruptionPreset === csc.id
                                ? 'bg-amber-500 text-white font-bold shadow-xs'
                                : 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-800'
                            }`}
                          >
                            ⚡ {csc.title.slice(0, 24)}...
                          </button>
                        ))}

                        {/* Tombol Buat Skenario Sendiri */}
                        <button
                          onClick={() => setIsCustomScenarioModalOpen(true)}
                          className="flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-xs transition-all"
                          title="Rancang Skenario Gangguan Baru yang Selaras dengan Worksheet"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+ Rancang Skenario</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[10px]">
                      <span className="font-bold opacity-75">Mitigasi Aktif:</span>
                      <label
                        className={`flex items-center gap-1 ${designAnalysis.capabilities.coldStorage ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed'}`}
                        title={designAnalysis.capabilities.coldStorage ? 'Tersedia di worksheet' : 'Tambahkan node Cold Storage / Chiller ke worksheet'}
                      >
                        <input
                          type="checkbox"
                          disabled={!designAnalysis.capabilities.coldStorage}
                          checked={mitigationOptions.enableColdStorageBuffer && designAnalysis.capabilities.coldStorage}
                          onChange={(e) => setMitigationOptions({ ...mitigationOptions, enableColdStorageBuffer: e.target.checked })}
                          className="rounded text-emerald-600"
                        />
                        <span>Buffer Pendingin {designAnalysis.capabilities.coldStorage ? '' : '(belum ada)'}</span>
                      </label>
                      <label
                        className={`flex items-center gap-1 ${(designAnalysis.capabilities.iotTelemetry || designAnalysis.capabilities.ai) ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed'}`}
                        title={(designAnalysis.capabilities.iotTelemetry || designAnalysis.capabilities.ai) ? 'Tersedia di worksheet' : 'Tambahkan node Sensor / Edge / AI ke worksheet'}
                      >
                        <input
                          type="checkbox"
                          disabled={!(designAnalysis.capabilities.iotTelemetry || designAnalysis.capabilities.ai)}
                          checked={mitigationOptions.enableIoTRerouting && (designAnalysis.capabilities.iotTelemetry || designAnalysis.capabilities.ai)}
                          onChange={(e) => setMitigationOptions({ ...mitigationOptions, enableIoTRerouting: e.target.checked })}
                          className="rounded text-emerald-600"
                        />
                        <span>IoT Early Reroute {designAnalysis.capabilities.iotTelemetry || designAnalysis.capabilities.ai ? '' : '(belum ada)'}</span>
                      </label>
                      <label
                        className={`flex items-center gap-1 ${designAnalysis.capabilities.zeroWaste ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed'}`}
                        title={designAnalysis.capabilities.zeroWaste ? 'Tersedia di worksheet' : 'Tambahkan node Zero-Waste / aliran balik ke worksheet'}
                      >
                        <input
                          type="checkbox"
                          disabled={!designAnalysis.capabilities.zeroWaste}
                          checked={mitigationOptions.enableZeroWasteRepurposing && designAnalysis.capabilities.zeroWaste}
                          onChange={(e) => setMitigationOptions({ ...mitigationOptions, enableZeroWasteRepurposing: e.target.checked })}
                          className="rounded text-emerald-600"
                        />
                        <span>Reverse SCM / Olahan {designAnalysis.capabilities.zeroWaste ? '' : '(belum ada)'}</span>
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                      <span className="font-bold opacity-75">Dukungan Worksheet:</span>
                      {designAnalysis.capabilityMeta.map((m) => {
                        const on = designAnalysis.capabilities[m.key];
                        return (
                          <span
                            key={m.key}
                            className={`px-1.5 py-0.5 rounded-full border ${
                              on
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400'
                                : 'bg-slate-500/5 border-slate-300 dark:border-slate-700 text-slate-400'
                            }`}
                          >
                            {on ? 'OK ' : '— '}{m.label}
                          </span>
                        );
                      })}
                    </div>

                    {simulationResults && (
                      <p className="text-[10px] opacity-70">
                        Mitigasi yang benar-benar aktif dari rancangan: <b>{simulationResults.activeMitigations.length > 0 ? simulationResults.activeMitigations.join(' • ') : 'belum ada — tambahkan node pendukung di worksheet'}</b>
                      </p>
                    )}
                  </div>

                  {/* 3 KOLOM PERBANDINGAN TERUKUR: NORMAL -> GANGGUAN -> SETELAH MITIGASI */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {/* 1. KONDISI NORMAL */}
                    <div className={`p-2.5 rounded-xl border ${isCyber ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-center justify-between pb-1 border-b border-inherit mb-1.5">
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400">1. Kondisi Normal</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-500/15 text-blue-600 font-bold">
                          SL: {simulationResults ? simulationResults.normal.serviceLevel : 0}%
                        </span>
                      </div>
                      <div className="space-y-0.5 text-xs">
                        <div className="flex justify-between">
                          <span className="opacity-75">Barang Terpenuhi:</span>
                          <span className="font-bold">{simulationResults ? simulationResults.normal.freshSold.toLocaleString() : 0} unit/kg</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="opacity-75">Olah Surplus:</span>
                          <span className="font-semibold text-emerald-600">{simulationResults ? simulationResults.normal.processed.toLocaleString() : 0}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="opacity-75">Barang Terbuang:</span>
                          <span className="font-semibold">{simulationResults ? simulationResults.normal.waste.toLocaleString() : 0}</span>
                        </div>
                        <div className="pt-1 border-t border-inherit flex justify-between font-bold text-blue-600">
                          <span>Estimasi Revenue:</span>
                          <span>Rp {simulationResults ? (simulationResults.normal.revenue / 1000000).toFixed(1) : 0} Juta</span>
                        </div>
                      </div>
                    </div>

                    {/* 2. SAAT GANGGUAN */}
                    <div className={`p-2.5 rounded-xl border ${isCyber ? 'bg-rose-950/20 border-rose-500/30' : 'bg-rose-50/70 border-rose-200'}`}>
                      <div className="flex items-center justify-between pb-1 border-b border-inherit mb-1.5">
                        <span className="text-xs font-bold text-rose-600">2. Saat Gangguan ({disruptionScenario.delayHours}j)</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-600 font-bold">
                          SL: {simulationResults ? simulationResults.disrupted.serviceLevel : 0}%
                        </span>
                      </div>
                      <div className="space-y-0.5 text-xs">
                        <div className="flex justify-between">
                          <span className="opacity-75">Terselamatkan:</span>
                          <span className="font-bold">{simulationResults ? simulationResults.disrupted.freshSold.toLocaleString() : 0}</span>
                        </div>
                        <div className="flex justify-between text-rose-600">
                          <span>Kerusakan / Busuk:</span>
                          <span className="font-bold">{simulationResults ? simulationResults.disrupted.waste.toLocaleString() : 0}</span>
                        </div>
                        <div className="pt-1 border-t border-inherit flex justify-between font-bold text-rose-600">
                          <span>Kerugian Finansial:</span>
                          <span>- Rp {simulationResults ? (simulationResults.disrupted.financialLoss / 1000000).toFixed(1) : 0} Juta</span>
                        </div>
                      </div>
                    </div>

                    {/* 3. SETELAH MITIGASI */}
                    <div className={`p-2.5 rounded-xl border ${isCyber ? 'bg-emerald-950/25 border-emerald-500/40' : 'bg-emerald-50/90 border-emerald-300'}`}>
                      <div className="flex items-center justify-between pb-1 border-b border-inherit mb-1.5">
                        <span className="text-xs font-bold text-emerald-600">3. Setelah Mitigasi SmartSCM</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500 text-white font-bold">
                          SL: {simulationResults ? simulationResults.mitigated.serviceLevel : 0}%
                        </span>
                      </div>
                      <div className="space-y-0.5 text-xs">
                        <div className="flex justify-between">
                          <span className="opacity-75">Terselamatkan:</span>
                          <span className="font-bold">{simulationResults ? simulationResults.mitigated.freshSold.toLocaleString() : 0}</span>
                        </div>
                        <div className="flex justify-between text-emerald-600">
                          <span>Olah Balik / Daur Ulang:</span>
                          <span className="font-bold">{simulationResults ? simulationResults.mitigated.processed.toLocaleString() : 0}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="opacity-75">Reduksi Kerugian:</span>
                          <span className="font-bold text-emerald-600">Turun {simulationResults ? simulationResults.mitigated.wasteReductionPercent : 0}%</span>
                        </div>
                        <div className="pt-1 border-t border-inherit flex justify-between font-bold text-emerald-600">
                          <span>Nilai Terselamatkan:</span>
                          <span>+ Rp {simulationResults ? (simulationResults.mitigated.financialSavings / 1000000).toFixed(1) : 0} Juta</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* TAMPILAN KETIKA BELUM ADA SKENARIO: TETAP MENAMPILKAN ANALISIS WORKSHEET */
                <div className="p-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 space-y-2">
                  <div className="flex items-start gap-2">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm">Rancangan Worksheet Belum Memiliki Skenario Gangguan</h4>
                      <p className="text-[11px] opacity-75">
                        {designAnalysis.nodeCount > 0
                          ? `Simulasi akan dihitung dari ${designAnalysis.nodeCount} node dan ${designAnalysis.edgeCount} aliran yang Anda gambar. Tambahkan skenario gangguan agar dampak dan mitigasi dapat diukur.`
                          : 'Tambahkan komponen ke worksheet terlebih dahulu, lalu rancang skenario gangguan yang sesuai dengan arsitektur Anda.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                    <span className="font-bold opacity-75">Kesiapan Rancangan:</span>
                    <span className={`px-1.5 py-0.5 rounded font-bold ${
                      designAnalysis.readinessScore >= 70
                        ? 'bg-emerald-500/15 text-emerald-600'
                        : designAnalysis.readinessScore >= 40
                          ? 'bg-amber-500/15 text-amber-600'
                          : 'bg-rose-500/15 text-rose-600'
                    }`}>{designAnalysis.readinessScore}%</span>
                    {designAnalysis.capabilityMeta.map((m) => {
                      const on = designAnalysis.capabilities[m.key];
                      return (
                        <span
                          key={m.key}
                          className={`px-1.5 py-0.5 rounded-full border ${
                            on
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400'
                              : 'bg-slate-500/5 border-slate-300 dark:border-slate-700 text-slate-400'
                          }`}
                        >
                          {on ? 'OK ' : '— '}{m.label}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      onClick={() => setIsCustomScenarioModalOpen(true)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-xs transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Rancang Skenario Baru Sesuai Worksheet</span>
                    </button>
                    {designAnalysis.nodeCount > 0 && (
                      <button
                        onClick={() => {
                          const quick = {
                            id: 'quick_' + Date.now(),
                            title: 'Gangguan Contoh Sesuai Rancangan Worksheet',
                            category: 'Simulasi Rancangan',
                            rootCause: 'Gangguan umum pada alur rantai pasok yang dirancang di worksheet.',
                            detectionIndicator: `Telemetri dari ${designAnalysis.sensorCount} node sensor dan status ${designAnalysis.edgeCount} aliran mendeteksi anomali.`,
                            delayHours: 36,
                            initialHarvestKg: 6000,
                            marketDemandKg: 4800,
                            ambientTempC: 32,
                            pricePerKgFresh: 12000,
                            pricePerKgProcessed: 6500,
                            mitigationStrategy: 'Gunakan node pendukung yang tersedia pada rancangan worksheet.'
                          };
                          setCustomScenarioList((prev) => [quick, ...prev]);
                          setSelectedDisruptionPreset(quick.id);
                          setDisruptionScenario(quick);
                          showToast('Skenario contoh dibuat dari rancangan worksheet.');
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-all"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Simulasi Cepat dari Rancangan</span>
                      </button>
                    )}
                  </div>
                </div>
              )
            )}

            {bottomTab === 'dashboard_mockup' && (
              <div className="space-y-2">
                <p className="text-[10px] opacity-70">
                  Nilai mengikuti rancangan worksheet ({designAnalysis.nodeCount} node, {designAnalysis.edgeCount} aliran) dan skenario gangguan aktif.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                  <div className={`p-2.5 rounded-xl border ${isCyber ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <span className="text-xs font-bold text-emerald-600 block mb-1">Stok & Produksi</span>
                    <p className="text-xs">Pasokan Awal: <b>{disruptionScenario ? Number(disruptionScenario.initialHarvestKg).toLocaleString() : '—'} kg</b></p>
                    <p className="text-xs">Node Fasilitas: <b>{designAnalysis.facilityCount}</b></p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isCyber ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <span className="text-xs font-bold text-blue-600 block mb-1">Kondisi Lingkungan (IoT)</span>
                    {designAnalysis.capabilities.sensors ? (
                      <>
                        <p className="text-xs">Suhu: <b>{designAnalysis.capabilities.coldStorage ? '4.0 °C (Terkontrol)' : 'Ambien'}</b></p>
                        <p className="text-xs">Sensor Terpasang: <b>{designAnalysis.sensorCount} node</b></p>
                      </>
                    ) : (
                      <p className="text-xs text-rose-600">Belum ada node sensor di worksheet</p>
                    )}
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isCyber ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <span className="text-xs font-bold text-amber-600 block mb-1">Permintaan & Kirim</span>
                    <p className="text-xs">Target Order: <b>{disruptionScenario ? Number(disruptionScenario.marketDemandKg).toLocaleString() : '—'} kg</b></p>
                    <p className="text-xs">Robot/Armada: <b>{designAnalysis.roboticsCount} node</b></p>
                    <p className={`text-xs font-bold ${designAnalysis.capabilities.fleet && designAnalysis.capabilities.connectivity ? 'text-emerald-600' : 'text-amber-600'}`}>
                      Status: {designAnalysis.capabilities.fleet && designAnalysis.capabilities.connectivity ? 'Siap kirim & terlacak' : 'Perlu node armada/konektivitas'}
                    </p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isCyber ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <span className="text-xs font-bold text-purple-600 block mb-1">Jejak Traceability Lot</span>
                    {designAnalysis.capabilities.traceability ? (
                      <>
                        <p className="text-[10px] font-mono truncate">ID: LOT-2026-SCM-{String(designAnalysis.nodeCount).padStart(3, '0')}A</p>
                        <p className="text-[10px] text-emerald-600 font-bold">OK Terverifikasi ({designAnalysis.capabilities.blockchain ? 'Blockchain' : 'Auto-ID'})</p>
                      </>
                    ) : (
                      <p className="text-xs text-rose-600">Belum ada node Auto-ID / Blockchain</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {bottomTab === 'data_trace' && (
              edges.length === 0 ? (
                <div className="p-6 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 text-center flex flex-col items-center justify-center space-y-2">
                  <Database className="w-6 h-6 text-emerald-500" />
                  <h4 className="font-bold text-sm">Belum Ada Aliran Data di Worksheet</h4>
                  <p className="text-xs opacity-75 max-w-lg">
                    Hubungkan node-node pada kanvas worksheet menggunakan tipe aliran (fisik, data sensor, permintaan, keputusan, atau aliran balik). Tabel ini akan otomatis mengikuti aliran yang Anda gambar.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                    <span className="font-bold opacity-75">Komposisi Aliran Worksheet:</span>
                    {designAnalysis.flowTypeCounts.filter((f) => f.count > 0).map((f) => (
                      <span
                        key={f.id}
                        className="px-1.5 py-0.5 rounded-full border font-semibold"
                        style={{ borderColor: f.color, color: f.color, backgroundColor: `${f.color}12` }}
                      >
                        {f.label}: {f.count}
                      </span>
                    ))}
                  </div>
                  <div className="overflow-x-auto text-xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className={isCyber ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                          <th className="p-1.5 rounded-tl-lg">Jenis Data Utama</th>
                          <th className="p-1.5">Sumber → Tujuan</th>
                          <th className="p-1.5">Atribut Penting (Payload)</th>
                          <th className="p-1.5 rounded-tr-lg">Keputusan Operasional</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {edges.map((edge) => {
                          const source = nodes.find((n) => n.id === edge.source);
                          const target = nodes.find((n) => n.id === edge.target);
                          const ft = FLOW_TYPES.find((f) => f.id === edge.flowType);
                          const col = isCyber ? ft?.cyberColor : ft?.color;
                          return (
                            <tr key={edge.id}>
                              <td className="p-1.5 font-bold" style={{ color: col }}>
                                {edge.label || ft?.label || edge.flowType}
                              </td>
                              <td className="p-1.5">
                                {source?.title || edge.source} → {target?.title || edge.target}
                              </td>
                              <td className="p-1.5 opacity-80">{edge.attributes || edge.dataType || '—'}</td>
                              <td className="p-1.5">{edge.decision || '—'}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </section>
    </div>
  );
}
