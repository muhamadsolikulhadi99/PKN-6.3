let suaraBenar = new Audio("audio/benar.mp3");
let suaraSalah = new Audio("audio/salah.mp3");

let statusJawaban = []; // null = belum, true = benar, false = salah


function ucapkan(teks){
    if(!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    setTimeout(()=>{
        let u = new SpeechSynthesisUtterance(teks);
        u.lang = 'id-ID';
        u.rate = 0.9;
        speechSynthesis.speak(u);
    }, 300);
}

// Daftar soal PKn
const soalPKn = [
  {"t":"Arti semboyan Bhinneka Tunggal Ika adalah …","p":["Berbeda-beda tetapi tetap satu","Sama dalam segala hal","Bersatu karena paksaan"],"k":0},
  {"t":"Bhinneka Tunggal Ika menggambarkan kondisi bangsa Indonesia yang …","p":["Seragam","Beragam tetapi bersatu","Terpisah-pisah"],"k":1},
  {"t":"Contoh penerapan Bhinneka Tunggal Ika di sekolah adalah …","p":["Berteman dengan kelompok sendiri","Menghindari teman berbeda agama","Menghormati perbedaan teman"],"k":2},
  {"t":"Menghargai teman yang berbeda agama dapat dilakukan dengan cara …","p":["Mengganggu ibadahnya","Mengejek keyakinannya","Menghormati cara ibadahnya"],"k":2},
  {"t":"Sikap tidak mengejek budaya atau fisik teman termasuk …","p":["Intoleransi","Diskriminasi","Toleransi"],"k":2},
  {"t":"Perbedaan suku dan budaya seharusnya disikapi sebagai …","p":["Ancaman","Masalah","Kekayaan bangsa"],"k":2},
  {"t":"Menolong teman tanpa membedakan agama atau suku mencerminkan sikap …","p":["Diskriminatif","Adil dan toleran","Egois"],"k":1},
  {"t":"Perilaku yang mencerminkan sikap adil di sekolah adalah …","p":["Memilih teman tertentu","Berteman dengan siapa saja","Menghindari teman baru"],"k":1},
  {"t":"Bullying dapat merusak …","p":["Persatuan","Kedisiplinan","Nilai pelajaran"],"k":0},
  {"t":"Contoh bullying di sekolah adalah …","p":["Menolong teman","Mengejek logat bicara teman","Bekerja kelompok"],"k":1},
  {"t":"Cara mencegah bullying di sekolah adalah …","p":["Membalas ejekan","Menjauhi semua teman","Menghargai perbedaan"],"k":2},
  {"t":"Tidak membeda-bedakan teman menunjukkan sikap …","p":["Diskriminasi","Intoleransi","Persatuan"],"k":2},
  {"t":"Menjaga ketenangan saat istirahat menunjukkan sikap …","p":["Acuh","Toleran","Egois"],"k":1},
  {"t":"Tidak berisik saat belajar bertujuan untuk …","p":["Mengganggu teman","Menjaga kenyamanan bersama","Menarik perhatian"],"k":1},
  {"t":"Tidak mau bekerja kelompok dengan teman berbeda latar belakang merupakan contoh …","p":["Toleransi","Kerja sama","Intoleransi"],"k":2},
  {"t":"Intoleransi dapat menyebabkan …","p":["Persatuan","Kerukunan","Konflik dan perpecahan"],"k":2},
  {"t":"Cara menghilangkan intoleransi di sekolah adalah …","p":["Menutup diri","Menjalin pertemanan dengan semua teman","Memilih kelompok sendiri"],"k":1},
  {"t":"Menghargai pendapat teman saat diskusi termasuk sikap …","p":["Intoleran","Egois","Sopan dan toleran"],"k":2},
  {"t":"Menghindari diskriminasi berarti …","p":["Membeda-bedakan","Bersikap adil kepada semua","Memihak"],"k":1},
  {"t":"Sikap toleransi perlu diterapkan sejak …","p":["Dewasa","Kecil","Lulus sekolah"],"k":1},
  {"t":"Menghargai keberagaman membantu menciptakan …","p":["Perselisihan","Kerukunan","Permusuhan"],"k":1},
  {"t":"Berteman dengan semua siswa menunjukkan sikap …","p":["Egois","Persatuan","Intoleransi"],"k":1},
  {"t":"Saling menghormati perbedaan akan memperkuat …","p":["Konflik","Persatuan bangsa","Persaingan"],"k":1},
  {"t":"Perbedaan agama di Indonesia harus disikapi dengan …","p":["Paksaan","Toleransi","Penolakan"],"k":1},
  {"t":"Menghargai perbedaan adalah sikap yang mencerminkan nilai …","p":["Persatuan","Egoisme","Individualisme"],"k":0},
  {"t":"Menjaga kerukunan di sekolah merupakan tanggung jawab …","p":["Guru saja","Kepala sekolah","Semua warga sekolah"],"k":2},
  {"t":"Bhinneka Tunggal Ika mengajarkan kita untuk …","p":["Memecah belah","Bersatu dalam perbedaan","Menyamakan semua"],"k":1},
  {"t":"Sikap toleran perlu diterapkan dalam kehidupan …","p":["Sekolah saja","Rumah saja","Sehari-hari"],"k":2},
  {"t":"Rumah adat berfungsi sebagai …","p":["Tempat bermain","Tempat tinggal dan simbol budaya","Tempat berdagang"],"k":1},
  {"t":"Rumah Gadang berasal dari daerah …","p":["Jambi","Sumatra Barat","Jawa Tengah"],"k":1},
  {"t":"Ciri khas Rumah Gadang adalah …","p":["Atap datar","Atap seperti tanduk kerbau","Tidak berdinding"],"k":1},
  {"t":"Rumah Joglo berasal dari …","p":["Jawa Tengah dan DIY","Sumatra Selatan","Papua"],"k":0},
  {"t":"Rumah adat Tongkonan berasal dari …","p":["Maluku","Papua","Sulawesi Selatan"],"k":2},
  {"t":"Rumah Honai memiliki bentuk …","p":["Persegi","Bulat","Segitiga"],"k":1},
  {"t":"Rumah adat Sasadu berasal dari …","p":["Maluku Utara","Jawa Barat","Sumatra Barat"],"k":0},
  {"t":"Angklung merupakan alat musik tradisional dari …","p":["Jawa Tengah","Jawa Barat","Papua"],"k":1},
  {"t":"Alat musik Sasando berasal dari …","p":["Papua","Sumatra Barat","Nusa Tenggara Timur"],"k":2},
  {"t":"Tifa adalah alat musik tradisional dari …","p":["Betawi","Papua","Jawa Barat"],"k":1},
  {"t":"Kolintang berasal dari daerah …","p":["Sulawesi Utara","Jawa Tengah","Sumatra Selatan"],"k":0},
  {"t":"Tehyan merupakan alat musik tradisional dari daerah …","p":["Betawi","Bali","Aceh"],"k":0},
  {"t":"Gamelan berkembang di daerah …","p":["Papua","DI Yogyakarta","Sumatra Barat"],"k":1},
  {"t":"Saluang berasal dari …","p":["Jawa Barat","Sumatra Barat","Kalimantan"],"k":1},
  {"t":"Keragaman rumah adat menunjukkan bahwa Indonesia adalah negara yang …","p":["Seragam","Beragam","Tertutup"],"k":1},
  {"t":"Faktor penyebab keragaman suku bangsa di Indonesia adalah …","p":["Negara kecil","Letak geografis kepulauan","Bahasa yang sama"],"k":1},
  {"t":"Kondisi alam yang berbeda menyebabkan masyarakat memiliki …","p":["Budaya yang sama","Budaya yang beragam","Pekerjaan yang sama"],"k":1},
  {"t":"Perpindahan penduduk dapat menyebabkan …","p":["Hilangnya budaya","Bertambahnya keragaman","Budaya seragam"],"k":1},
  {"t":"Keragaman budaya perlu dijaga agar …","p":["Tidak menimbulkan perpecahan","Mudah dilupakan","Hilang tertelan zaman"],"k":0},
  {"t":"Mengapresiasi budaya daerah lain berarti …","p":["Merendahkan budaya sendiri","Menghormati perbedaan budaya","Menolak budaya asing"],"k":1},
  {"t":"Tidak memaksakan budaya sendiri kepada orang lain menunjukkan sikap …","p":["Egois","Toleran","Intoleran"],"k":1},
  {"t":"Keragaman budaya Indonesia merupakan …","p":["Kelemahan","Masalah","Kekayaan bangsa"],"k":2},
  {"t":"Menghargai budaya dapat memperkuat …","p":["Persatuan","Persaingan","Konflik"],"k":0},
  {"t":"Menjalin silaturahmi dengan warga sekitar mencerminkan sikap …","p":["Egois","Individualis","Sosial"],"k":2},
  {"t":"Sikap ramah terhadap tetangga yang berbeda budaya menunjukkan …","p":["Diskriminasi","Toleransi","Permusuhan"],"k":1},
  {"t":"Menghargai tradisi daerah lain berarti …","p":["Menghilangkan budaya sendiri","Menjaga persatuan","Menyamakan budaya"],"k":1},
  {"t":"Keragaman budaya harus disikapi dengan …","p":["Penolakan","Toleransi","Permusuhan"],"k":1},
  {"t":"Menghargai budaya orang lain menunjukkan sikap …","p":["Beradab","Egois","Curang"],"k":0},
  {"t":"Budaya daerah harus dijaga agar tidak …","p":["Berkembang","Hilang","Dipelajari"],"k":1},
  {"t":"Budaya adalah hasil … manusia dalam kehidupan bermasyarakat","p":["Kekuasaan","Pikiran, perasaan, dan tindakan","Aturan negara"],"k":1},
  {"t":"Menurut Selo Soemardjan, budaya terdiri dari karya, rasa, dan …","p":["Karsa","Cipta","Aturan"],"k":1},
  {"t":"Contoh karya dalam budaya adalah …","p":["Nilai dan norma","Rumah dan pakaian","Adat istiadat"],"k":1},
  {"t":"Rasa dalam budaya berkaitan dengan …","p":["Alat","Nilai dan norma","Bangunan"],"k":1},
  {"t":"Cipta berkaitan dengan …","p":["Kehendak","Ilmu pengetahuan dan ide","Perasaan"],"k":1},
  {"t":"Menurut Koentjaraningrat, budaya adalah …","p":["Kebiasaan sederhana","Daya dan kegiatan manusia mengolah alam","Aturan tertulis"],"k":1},
  {"t":"Contoh budaya menurut Koentjaraningrat adalah …","p":["Bertani","Bermain","Bertengkar"],"k":0},
  {"t":"Linton menyatakan bahwa budaya diwariskan melalui …","p":["Paksaan","Pola perilaku dan pengetahuan","Hukuman"],"k":1},
  {"t":"Unsur budaya yang berkaitan dengan kemampuan berpikir adalah …","p":["Rasa","Karsa","Cipta"],"k":2},
  {"t":"Karsa berarti …","p":["Perasaan","Kehendak manusia","Pikiran"],"k":1},
  {"t":"Rumah adat termasuk budaya …","p":["Tidak berwujud","Berwujud","Modern"],"k":1},
  {"t":"Bahasa daerah termasuk budaya …","p":["Berwujud","Tidak berwujud","Benda"],"k":1},
  {"t":"Tari tradisional termasuk budaya …","p":["Berwujud","Tidak berwujud","Modern"],"k":1},
  {"t":"Senjata tradisional termasuk budaya …","p":["Tidak berwujud","Berwujud","Abstrak"],"k":1},
  {"t":"Budaya merupakan jati diri …","p":["Individu","Bangsa","Sekolah"],"k":1},
  {"t":"Budaya perlu dilestarikan agar …","p":["Hilang","Tidak dikenal","Tidak punah"],"k":2},
  {"t":"Salah satu cara melestarikan budaya adalah …","p":["Melupakan budaya","Mempelajari budaya sendiri","Menolak budaya daerah"],"k":1},
  {"t":"Mempelajari bahasa daerah termasuk upaya …","p":["Menghilangkan budaya","Melestarikan budaya","Menolak budaya"],"k":1},
  {"t":"Mengikuti kegiatan seni tradisional merupakan bentuk …","p":["Pengabaian budaya","Pelestarian budaya","Penolakan budaya"],"k":1},
  {"t":"Mempromosikan budaya Indonesia dapat dilakukan melalui …","p":["Media sosial","Ejekan","Penolakan"],"k":0},
  {"t":"Menghargai budaya lain menunjukkan sikap …","p":["Toleransi","Egois","Acuh"],"k":0},
  {"t":"Budaya diwariskan dari generasi ke …","p":["Sekarang","Dulu","Generasi berikutnya"],"k":2},
  {"t":"Budaya yang tidak dilestarikan dapat …","p":["Berkembang","Hilang","Bertambah"],"k":1},
  {"t":"Melestarikan budaya berarti menjaga … bangsa","p":["Kekayaan","Permusuhan","Persaingan"],"k":0},
  {"t":"Menghargai budaya orang lain dapat mempererat …","p":["Konflik","Persatuan","Permusuhan"],"k":1},
  {"t":"Sikap terbuka terhadap budaya lain menunjukkan …","p":["Intoleransi","Toleransi","Diskriminasi"],"k":1},
  {"t":"Tidak memaksakan kehendak dalam perbedaan budaya adalah sikap …","p":["Demokratis","Egois","Curang"],"k":0},
  {"t":"Mau belajar budaya lain menunjukkan sikap …","p":["Tertutup","Terbuka","Egois"],"k":1},
  {"t":"Budaya membantu manusia dalam …","p":["Bermusuhan","Beradaptasi","Bertengkar"],"k":1},
  {"t":"Budaya menjadi pedoman dalam …","p":["Bertingkah laku","Berkelahi","Bermalas-malasan"],"k":0},
  {"t":"Keberagaman budaya harus disikapi dengan …","p":["Penolakan","Toleransi","Kekerasan"],"k":1},
  {"t":"Menghargai budaya berarti juga menjaga …","p":["Kepentingan pribadi","Persatuan bangsa","Kekuasaan"],"k":1},
  {"t":"Budaya daerah mencerminkan identitas …","p":["Bangsa lain","Daerah","Negara asing"],"k":1},
  {"t":"Mengamalkan budaya berarti …","p":["Menghafal saja","Melakukan dalam kehidupan","Menolak budaya"],"k":1},
  {"t":"Budaya asing boleh diterima jika …","p":["Menghilangkan budaya sendiri","Tidak bertentangan dengan nilai bangsa","Dipaksakan"],"k":1},
  {"t":"Sikap saling menghormati perbedaan budaya mencerminkan nilai …","p":["Persatuan","Permusuhan","Persaingan"],"k":0},
  {"t":"Melestarikan budaya dapat dilakukan oleh …","p":["Pemerintah saja","Semua masyarakat","Guru saja"],"k":1},
  {"t":"Rumah adat dan pakaian tradisional termasuk budaya …","p":["Tidak berwujud","Berwujud","Modern"],"k":1},
  {"t":"Bahasa, adat istiadat, dan tradisi termasuk budaya …","p":["Berwujud","Tidak berwujud","Material"],"k":1},
  {"t":"Menghormati perbedaan adat istiadat teman termasuk sikap …","p":["Egois","Toleran","Intoleran"],"k":1},
  {"t":"Kegiatan gotong royong di lingkungan mencerminkan nilai …","p":["Individualis","Sosial dan persatuan","Permusuhan"],"k":1},
  {"t":"Menjaga lingkungan sekitar merupakan bentuk …","p":["Egoisme","Tanggung jawab sosial","Acuh"],"k":1},
  {"t":"Budaya lokal harus dilestarikan agar …","p":["Hilang","Tetap hidup dan dikenal","Ditinggalkan"],"k":1}

];
// Fungsi acak soal agar total 100
function acakSoal(daftarSoal, total=100){
    let hasil=[];
    while(hasil.length<total){
        let s=daftarSoal[Math.floor(Math.random()*daftarSoal.length)];
        if(!hasil.includes(s)) hasil.push(s);
        if(hasil.length===daftarSoal.length) break;
    }
    while(hasil.length<total){
        hasil.push(daftarSoal[Math.floor(Math.random()*daftarSoal.length)]);
    }
    return hasil;
}

let soal=[]; // nanti berisi 100 soal acak
let totalSoal=100;
let i=0, benar=0, salah=0;
let waktuMulai, namaSiswa="";
let kotakSoal=[];

// ===== Mulai Kuis =====
document.getElementById("mulaiBtn").addEventListener("click", function(){
    const input = document.getElementById("namaSiswaInput");
    if(input.value.trim()===""){ 
        alert("Masukkan nama siswa!"); 
        return; 
    }
    namaSiswa = input.value.trim();
    document.getElementById("namaSertifikat").textContent = namaSiswa;

    const teksSambutan = `Assalamualaikum ${namaSiswa}! Mari Belajar PKn Bersama Pak Solihul.Tentang Bhinneka Tunggal Ika dan Budaya. Semoga belajar dengan semangat dan menyenangkan!..Aamiin`;
    
    document.getElementById("kataSambutan").textContent = teksSambutan;
    ucapkan(teksSambutan);

    document.getElementById("halaman1").style.display="none";
    document.getElementById("halaman2").style.display="flex";

    i = 0; benar = 0; salah = 0;
    waktuMulai = new Date();
    soal = acakSoal(soalPKn, totalSoal);
    statusJawaban = new Array(totalSoal).fill(null);


    buatProgressTracker();
    tampilSoal();
});

// ===== Tampil Soal =====
function tampilSoal(){
    document.getElementById("soal").textContent = `${i+1}. ${soal[i].t}`;
    const tombol = document.querySelectorAll("#pilihan button");

    tombol.forEach((btn,index)=>{
        btn.textContent = soal[i].p[index];
        btn.disabled = false;
        btn.classList.remove("blink-green","blink-red"); 
    });

    document.getElementById("feedback").textContent="";
    document.getElementById("infoSkor").textContent =
        `Soal: ${i+1} / ${totalSoal} | Benar: ${benar} | Salah: ${salah}`;

    updateProgress();
}

// ===== Cek Jawaban =====
function cekJawaban(btn){
    const semuaBtn = document.querySelectorAll("#pilihan button");
    semuaBtn.forEach(b => b.disabled = true);

    let jawabanAnak = btn.textContent;
    let jawabanBenar = soal[i].p[soal[i].k];
    if(statusJawaban[i] !== null) return; // cegah jawab ulang


    btn.classList.remove("blink-green","blink-red");

    if(jawabanAnak === jawabanBenar){
        benar++;
        statusJawaban[i] = true;
        if(suaraBenar) suaraBenar.play();
        document.getElementById("feedback").textContent="Benar! 🎉";
        document.getElementById("feedback").style.color="#00c853";
        void btn.offsetWidth;
        btn.classList.add("blink-green");
        updateProgressJawaban(i,true);
    }else{
        salah++;
        statusJawaban[i] = false;
        if(suaraSalah) suaraSalah.play();
        if(navigator.vibrate) navigator.vibrate(200);
        document.getElementById("feedback").textContent =
            `Salah 😢 Jawaban benar: ${jawabanBenar}`;
        document.getElementById("feedback").style.color = "#ffab00";
        void btn.offsetWidth;
        btn.classList.add("blink-red");

        document.querySelectorAll("#pilihan button").forEach(b=>{
            if(b.textContent === jawabanBenar){
                b.classList.add("blink-green");
            }
        });

        updateProgressJawaban(i,false);
    }

    document.getElementById("infoSkor").textContent =
        `Soal: ${i+1} / ${totalSoal} | Benar: ${benar} | Salah: ${salah}`;

    let next = statusJawaban.findIndex((v, idx) => v === null && idx > i);

    if(next !== -1){
        i = next;
        setTimeout(tampilSoal,1200);
    }else{
        setTimeout(selesaiUjian,1200);
    }
} // ← INI WAJIB (penutup cekJawaban)



// ===== Selesai Ujian =====
function selesaiUjian(){
    document.getElementById("halaman2").style.display="none";
    document.getElementById("halaman3").style.display="flex";

    let waktuSelesai = new Date();
    let durasiDetik = Math.floor((waktuSelesai - waktuMulai)/1000);
    let menit = Math.floor(durasiDetik/60);
    let detik = durasiDetik%60;
    let durasiText = `${menit} menit ${detik} detik`;

    let predikat;
    if(benar>=90) predikat="A (Sangat Baik)";
    else if(benar>=75) predikat="B (Baik)";
    else if(benar>=60) predikat="C (Cukup)";
    else predikat="D (Perlu Latihan)";

    document.getElementById("sertifBenar").textContent = benar;
    document.getElementById("sertifSalah").textContent = salah;
    document.getElementById("sertifSkor").textContent = `${benar} / ${totalSoal}`;
    document.getElementById("sertifPredikat").textContent = predikat;
    document.getElementById("durasiSertifikat").textContent = durasiText;
    document.getElementById("tanggalSertifikat").textContent = "Tanggal: " + waktuSelesai.toLocaleDateString('id-ID')+' '+waktuSelesai.toLocaleTimeString('id-ID');

    document.getElementById("sambutanSertifikat").textContent =
    `Selamat ya, ${namaSiswa}! 
    Kamu telah berhasil menyelesaikan pembelajaran dan mendapatkan Sertifikat Belajar. 
    Teruslah semangat belajar, patuh kepada guru dan orang tua, serta menjadi anak yang berakhlak baik dan berprestasi.Aamiin`;
    const teksSertifikat =
    `Selamat ya, ${namaSiswa}!
    Kamu telah berhasil menyelesaikan pembelajaran dan mendapatkan Sertifikat Belajar.
    Teruslah semangat belajar, patuh kepada guru dan orang tua, serta menjadi anak yang berakhlak baik dan berprestasi.`;

    document.getElementById("sambutanSertifikat").textContent = teksSertifikat;
    ucapkan(teksSertifikat);


}

// ===== Cetak Sertifikat =====
document.getElementById("cetakBtn").addEventListener("click",function(){
    this.style.display="none";
    window.print();
    this.style.display="inline-block";
});

// ===== Progress Tracker =====
function buatProgressTracker(){
    const progressDiv = document.getElementById("progress");
    progressDiv.innerHTML = "";
    kotakSoal = [];
    for(let idx=0; idx<soal.length; idx++){
        let box = document.createElement("div");
        box.className = "kotak-soal";
        box.textContent = idx + 1;
        box.addEventListener("click", ()=>gotoSoal(idx));
        progressDiv.appendChild(box);
        kotakSoal.push(box);
    }
}

function gotoSoal(idx){
    i = idx;
    tampilSoal();
}

function updateProgress(){
    kotakSoal.forEach((b,j)=>{
        b.classList.remove("saatIni");
        if(j===i) b.classList.add("saatIni");
    });
}

function updateProgressJawaban(idx, isBenar){
    const box = kotakSoal[idx];
    if(isBenar) box.classList.add("benar");
    else box.classList.add("salah");
}

// ===== Navigasi Next / Prev =====
document.getElementById("prevBtn").addEventListener("click", ()=>{
    if(i>0){ i--; tampilSoal(); }
});
document.getElementById("nextBtn").addEventListener("click", ()=>{
    if(i<soal.length-1){ i++; tampilSoal(); }
});
