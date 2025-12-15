import axios from "axios";

// 1. Inisialisasi Instance Axios
const api = axios.create({
  baseURL: "http://localhost:8000/api", // Pastikan URL ini sudah benar
  headers: { 
    "Accept": "application/json",
    "Content-Type": "application/json" // Biasanya disertakan untuk POST/PUT
  }
});

// 2. Interceptor Permintaan (Request Interceptor)
// Interceptor ini berjalan sebelum setiap permintaan dikirim.
api.interceptors.request.use(
  (config) => {
    // Mendapatkan token dari localStorage (Pastikan kunci "token" benar)
    const token = localStorage.getItem("token"); 

    if (token) {
      // Menambahkan Header Otorisasi dengan format Bearer Token
      config.headers.Authorization = `Bearer ${token}`;
      
      // Opsional: Untuk debugging, Anda bisa mengaktifkan log ini sebentar
      // console.log("Token ditemukan. Header Authorization disetel:", config.headers.Authorization);
    } 
    // else {
      // Opsional: Untuk debugging jika token tidak ada
      // console.warn("Peringatan: Token otentikasi tidak ditemukan di localStorage.");
    // }
    
    return config;
  },
  (error) => {
    // Menangani error permintaan (misalnya, masalah jaringan)
    return Promise.reject(error);
  }
);


// 3. Interceptor Respon (Response Interceptor)
// Ini adalah tambahan penting untuk menangani status 401 secara global
api.interceptors.response.use(
    (response) => {
        // Jika respon sukses (2xx), langsung kembalikan
        return response;
    },
    (error) => {
        // Mendapatkan status kode dari respon error
        const status = error.response ? error.response.status : null;

        // Jika status adalah 401 (Unauthorized)
        if (status === 401) {
            console.error("Kesalahan 401: Akses tidak sah. Mengarahkan ke halaman login...");
            
            // Hapus token yang mungkin sudah kadaluwarsa
            localStorage.removeItem("token");
            
            // **Implementasi Pengalihan (Redirection)**
            // Anda harus mengarahkan pengguna kembali ke halaman login.
            // Di lingkungan React, Anda mungkin menggunakan history.push atau useNavigate:
            // window.location.href = "/login"; 
            
            // Catatan: Jika Anda menggunakan `React Router`, implementasi pengalihan 
            // harus dilakukan di luar file utility ini atau Anda perlu melewakan 
            // fungsi pengalihan ke sini. Untuk saat ini, kita hanya melakukan
            // log dan menghapus token.
        }

        return Promise.reject(error);
    }
);

export default api;