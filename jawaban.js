// // // Level 1 // //

// // Soal 1

// function helloAsync(async) {
//   return new Promise((resolve) => {
//     resolve(async);
//   });
// }

// async function mulai() {
//   const hasil1 = await helloAsync("Halo dari Async");
//   console.log(hasil1);
// }

// mulai();

// // Soal 2
// function ambilData() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Data berhasil diambil");
//     }, 2000);
//   });
// }

// async function mulai() {
//     console.log("Mulai cari data...");

//     const hasil1 = await ambilData("Data berhasil diambil");
//     console.log(hasil1);
// }

// mulai();

// // Soal 3
// function getNumber() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(62);
//     }, 2000);
//   });
// }

// async function mulai() {
//     console.log("Mulai menghitung...");

//     const hasil1 = await getNumber();
//     console.log("Hasilnya: " + hasil1);
// }

// mulai();

// // Soal 4
// function tambahLima(x) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(x + 5);
//     }, 2000);
//   });
// }

// async function mulai() {
//     console.log("Mulai tambah angka...");

//     const hasil1 = await tambahLima(8);
//     console.log("Hasil 1 :" + hasil1);

//     const hasil2 = await tambahLima(hasil1);
//     console.log("Hasil 2 :" + hasil2);
// }

// mulai();

// // Soal 5
// function throwError() {
//   return new Promise((_, reject) => {
//     setTimeout(() => {
//       reject("Terjadi kesalahan");
//     }, 2000);
//   });
// }

// async function cekError() {
//   try {
//     console.log("Mulai...");

//     const hasil1 = await throwError();
//     console.log("Hasil : " + hasil1);
//   } catch (error) {
//     console.error("Error:", error);
//   }
// }

// cekError();

// // // Level 2 // //

// // Soal 6
// async function ambilData(url) {
//   const response = await fetch(url);
//   const data = await response.json();
//   return data;
// }

// async function main() {
//   const hasil = await ambilData("https://equran.id/api/v2/surat/1");
//   console.log("nama surat: ", hasil.data.namaLatin);
// }

// main();

// // Soal 7
// async function ambilData(url) {
//   if (response.ok === false) {
//     reject("Error HTTP: " + response.status);
//   } else {
//     const response = await fetch(url);
//     const data = await response.json();
//     return data;
//   }
// }

// async function main() {
//   try {
//     const hasil = await ambilData("https://equran.id/api/v2/surata/1");
//     console.log("nama surat: ", hasil.data.namaLatin);
//   } catch (error) {
//     console.log("Gagal mengambil data");
//   }
// }

// main();

// // Soal 8
// async function ambilData(url) {
//   if (response.ok === false) {
//     reject("Error HTTP: " + response.status);
//   } else {
//     const response = await fetch(url);
//     const data = await response.json();
//     return data;
//   }
// }

// async function main() {
//   try {
//     const hasil = await ambilData("https://equran.id/api/v2/surata/1");
//     console.log("nama surat: ", hasil.data.namaLatin);
//   } catch (error) {
//     console.log("Gagal mengambil data");
//   } finally {
//     console.log("Proses selesai")
//   }
// }

// main();

// // Soal 9
// async function ambilData() {
//   try {
//     const response = await fetch("https://equran.id/api/v2/tafsir/112");
//     const data = await response.json()

//     data.data.tafsir.forEach((ayat) => {
//         console.log(`Ayat ${ayat.ayat}: ${ayat.teks}`);
//     });
//   } catch (error) {
//     console.log("Gagal mengambil data", error);
//   } finally {
//     console.log("Proses selesai")
//   }
// }

// ambilData();

// // Soal 10
// async function test() {
//   try {
//     const response = await fetch("https://equran.id/api/v2/surattidakada");
//     if (response.ok === false) {
//         throw new error("HTTP error!")
//     }

//     const data = await response.json()
//     console.log("Data: ", data)

//   } catch (error) {
//     console.log("Gagal mengambil data");
//   }
// }

// test();

// // // Level 3 // //

// // Soal 11
// async function ambilData() {
//     try {
//         const [API1, API2] = await Promise.all ([
//             fetch("https://equran.id/api/v2/surat/1").then((surat) => surat.json()),
//             fetch("https://equran.id/api/v2/surat/112").then((surat) => surat.json())
//         ])

//         console.log("Surat 1:", API1.data.namaLatin)
//         console.log("Surat 2:", API2.data.namaLatin)

//     } catch (error) {
//         console.log("Gagal mengambil data:", error)
//     }
// }

// ambilData()

// // Soal 12
// const teks1 = new Promise((resolve) =>
//   setTimeout(() => resolve("teks 1 selesai"), 2000)
// );

// const teks2 = new Promise((resolve) =>
//   setTimeout(() => resolve("teks 2 selesai"), 1000)
// );

// Promise.race([teks1, teks2])
//   .then((hasil) => console.log("Teks yang lebih cepat:", hasil))

// // Soal 13
// async function jalankan() {
//   const data1 = new Promise((resolve) =>
//     setTimeout(() => resolve("Data 1 sudah diambil"), 1000)
//   );

//   const data2 = new Promise((resolve) =>
//     setTimeout(() => resolve("Data 2 sudah diambil"), 2000)
//   );

//   const data3 = new Promise((_, reject) =>
//     setTimeout(() => reject("Data 3 sudah diambil"), 3000)
//   );

//   const hasil = await Promise.allSettled([data1, data2, data3]);

//   hasil.forEach((res, i) => {
//     if (res.status === "fulfilled") {
//       console.log(`Data ${i + 1}: sukses diambil`);
//     } else {
//       console.log(`Data ${i + 1}: gagal diambil`);
//     }
//   });
// }

// jalankan();

// // Soal 14
// async function ambilData() {
//   try {
//     const [surat, asmaulHusna, arbain] = await Promise.all([
//       fetch("https://equran.id/api/v2/surat"),
//       fetch("https://api.myquran.com/v2/husna/semua"),
//       fetch("https://api.myquran.com/v2/hadits/arbain/semua"),
//     ]);

//     const [data1, data2, data3] = await Promise.all([
//       surat.json(),
//       asmaulHusna.json(),
//       arbain.json(),
//     ]);

//     console.log("Data Surat :", data1.data.length);
//     console.log("Data Asmaul Husna :", data2.data.length);
//     console.log("Data Hadits Arbain :", data3.data.length);
//   } catch (error) {
//     console.error("Gagal mengambil data:", error);
//   }
// }

// ambilData();

// Soal 15
async function fetchSurat(id) {
  if (isNaN(id)) throw new Error("ID surat harus angka");
  const res = await fetch(`https://equran.id/api/v2/surat/${id}`);
  return res.json();
}

(async () => {
  try {
    const data = await fetchSurat(2); 
    console.log("Nama Surat:", data.data.namaLatin);
  } catch (err) {
    console.error("Terjadi error:", err.message);
  }
})();
