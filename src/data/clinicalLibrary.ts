// Original educational synthesis; not official UKMPPD items or individual treatment instructions.
export type ClinicalSource = { label: string; url: string };
export type Check = [prompt: string, correct: string, distractor1: string, distractor2: string, distractor3: string, distractor4: string, rationale: string];
export interface ClinicalChapter {
  id: string; systemId: string; title: string; source: ClinicalSource;
  sections: [title: string, body: string][];
  trap: string; checks: Check[];
}
const src = (label: string, url: string): ClinicalSource => ({label,url});
export const CLINICAL_LIBRARY: ClinicalChapter[] = [
{
 id:'neonatus', systemId:'reproductive', title:'Neonatus: perawatan awal dan tanda bahaya',
 source:src('WHO · Essential newborn care','https://www.who.int/teams/maternal-newborn-child-adolescent-health-and-ageing/newborn-health/essential-newborn-care'),
 sections:[
 ['Dasar fisiologi','Bayi baru lahir menyesuaikan diri dengan pernapasan dan suhu di luar rahim. Kehilangan panas cepat terjadi melalui evaporasi, konduksi, konveksi, dan radiasi. Bayi prematur lebih rentan.'],
 ['Anamnesis dan pemeriksaan','Tanyakan umur dalam hari, usia gestasi, proses persalinan, riwayat infeksi ibu, pola menyusu, berkemih, serta perubahan aktivitas. Nilai napas, suhu, warna, tonus, perfusi dan kemampuan menyusu.'],
 ['Diagnosis banding dan penunjang','Bayi yang lemah menyusu dapat mengalami infeksi, hipoglikemia, gangguan napas atau masalah teknik menyusu. Pemeriksaan terarah mengikuti kondisi: glukosa, oksigenasi dan evaluasi infeksi berdasarkan temuan klinis.'],
 ['Prinsip penanganan dan rujukan','Pada bayi stabil: jaga kehangatan, kontak kulit ke kulit, dukungan menyusu dan pemeriksaan rutin. Pada bayi dengan gangguan napas, kejang, lemah menyusu atau suhu abnormal, lakukan evaluasi segera, stabilisasi dan rujuk sesuai kemampuan fasilitas.'],
 ],
 trap:'Jangan menenangkan orang tua hanya berdasarkan bayi belum demam. Neonatus dengan infeksi dapat mengalami suhu rendah atau hanya perubahan perilaku.',
 checks:[
 ['Bayi usia 4 hari mulai menolak menyusu dan tampak lebih lemas dari biasanya. Orang tua menyebut tidak ada demam. Langkah terbaik?','Evaluasi segera tanda bahaya dan stabilisasi sesuai temuan','Tunggu jadwal imunisasi berikutnya','Berikan air gula di rumah sebagai satu-satunya tindakan','Anggap normal karena sedang tidur','Sarankan mengganti merek popok','Kesulitan menyusu dan penurunan aktivitas pada neonatus merupakan tanda bahaya meskipun tanpa demam.'],
 ['Bayi cukup bulan yang stabil baru lahir. Mengapa pengeringan dan kontak kulit ke kulit dilakukan dini?','Membantu mencegah kehilangan panas dan mendukung adaptasi','Mencegah seluruh infeksi neonatal','Menggantikan penilaian napas','Menunda inisiasi menyusu','Menggantikan pemeriksaan suhu','Kehilangan panas akibat kulit basah dan lingkungan dapat dikurangi dengan pengeringan dan kontak kulit ke kulit pada bayi stabil.'],
 ['Bayi 2 hari mengalami napas cepat dan retraksi, sulit menyusu. Pemeriksaan awal yang paling bernilai?','Penilaian pernapasan, oksigenasi, suhu dan keadaan umum','Uji alergi makanan','Audiometri','Pemeriksaan tajam penglihatan','Pemeriksaan kolesterol','Gangguan napas pada neonatus memerlukan penilaian segera terhadap oksigenasi dan stabilitas, bukan pemeriksaan rutin yang tidak terkait.'],
 ]},
{
 id:'eclampsia',systemId:'reproductive',title:'Preeklamsia dan eklamsia',
 source:src('WHO · Pre-eclampsia','https://www.who.int/news-room/fact-sheets/detail/pre-eclampsia'),
 sections:[
 ['Mekanisme','Disfungsi vaskular terkait plasentasi dapat menyebabkan hipertensi dan gangguan berbagai organ setelah pertengahan kehamilan. Eklamsia adalah kejang terkait kondisi tersebut, setelah penyebab lain dipertimbangkan.'],
 ['Petunjuk klinis','Tekanan darah baru meningkat setelah 20 minggu, dengan proteinuria atau bukti disfungsi organ. Nyeri kepala berat, gangguan visual, nyeri epigastrium, sesak dan penurunan kesadaran merupakan petunjuk berat.'],
 ['Pemeriksaan','Ukur ulang tekanan darah secara tepat. Pertimbangkan pemeriksaan protein urin, trombosit, fungsi ginjal dan hati, serta penilaian janin sesuai kondisi. Hipertensi yang sudah ada sebelum kehamilan menjadi bagian diagnosis banding.'],
 ['Tata laksana prinsip','Kasus berat perlu penilaian maternal-fetal segera, pengendalian tekanan darah dan pencegahan atau penanganan kejang menurut protokol. Magnesium sulfat digunakan sesuai indikasi; persalinan dan rujukan ditentukan oleh tim obstetri berdasarkan kondisi ibu dan janin.'],
 ],
 trap:'Tidak semua edema pada ibu hamil berarti preeklamsia; tidak adanya proteinuria juga tidak menyingkirkan bila ada disfungsi organ.',
 checks:[
 ['Ibu hamil 32 minggu memiliki hipertensi baru, nyeri kepala berat dan pandangan kabur. Prioritas?','Evaluasi segera kemungkinan preeklamsia dengan fitur berat','Kontrol rutin satu bulan lagi','Anggap keluhan migrain tanpa penilaian','Batasi semua cairan tanpa pemeriksaan','Hanya cek berat badan','Gejala neurologis bersama hipertensi baru pada trimester akhir menuntut evaluasi obstetri segera.'],
 ['Ibu hamil hipertensi mengalami kejang tanpa riwayat epilepsi. Obat antikejang yang khas untuk eklamsia?','Magnesium sulfat sesuai protokol','Antibiotik profilaksis','Antihistamin','Antasida','Diuretik sebagai satu-satunya terapi','Magnesium sulfat merupakan terapi antikejang khusus yang diutamakan untuk eklamsia; stabilisasi dan bantuan obstetri tetap diperlukan.'],
 ['Pasien dengan hipertensi dalam kehamilan dicurigai mengalami gangguan organ. Panel mana paling relevan?','Trombosit, kreatinin, enzim hati dan protein urin','Kolesterol total saja','Tes alergi kulit','Pemeriksaan refraksi mata','Kultur tinja rutin','Parameter tersebut mendukung penilaian keterlibatan hematologis, ginjal dan hati pada gangguan hipertensi kehamilan.'],
 ]},
{
 id:'pph',systemId:'reproductive',title:'Perdarahan pascapersalinan',
 source:src('WHO · Penanganan awal perdarahan pascapersalinan','https://cdn.who.int/media/docs/default-source/integrated-health-services-%28ihs%29/csy/pph-quick-card.pdf'),
 sections:[
 ['Kerangka 4T','Tone: kontraksi uterus tidak adekuat. Trauma: robekan atau cedera jalan lahir. Tissue: jaringan plasenta tertinggal. Thrombin: gangguan koagulasi. Beberapa penyebab dapat bersamaan.'],
 ['Penilaian cepat','Nilai perdarahan secara objektif bila tersedia, tanda vital, kesadaran, perfusi dan tonus uterus. Takikardia dan gejala syok penting; jangan menunggu tekanan darah turun.'],
 ['Pemeriksaan','Periksa kontraksi uterus, kelengkapan plasenta dan kemungkinan trauma melalui tim yang terlatih. Darah lengkap, golongan darah, dan koagulasi membantu persiapan terapi sesuai urgensi.'],
 ['Penanganan tim','Aktifkan bantuan/respons perdarahan. Resusitasi, uterotonik, traneksamat, pemeriksaan penyebab dan eskalasi dilakukan sesuai protokol serta indikasi. Bila atonia, masase uterus merupakan bagian respons awal. Rujuk sambil stabilisasi bila fasilitas terbatas.'],
 ],
 trap:'Perdarahan dengan uterus berkontraksi baik tidak menyingkirkan penyebab lain. Jangan hanya mengobati atonia tanpa mencari trauma atau jaringan tertinggal.',
 checks:[
 ['Setelah persalinan, perdarahan banyak dengan uterus terasa lembek. Mekanisme yang paling sesuai?','Atonia uteri','Ketuban pecah dini','Hiperemesis','Preeklamsia tanpa komplikasi','Diabetes gestasional','Kontraksi yang tidak adekuat mengurangi kompresi pembuluh darah di tempat implantasi plasenta.'],
 ['Perdarahan berlanjut, uterus keras dan berkontraksi baik. Penyebab yang perlu dinilai?','Cedera atau robekan jalan lahir','Gagal menyusui saja','Mual akibat kehamilan muda','Atonia sebagai satu-satunya kemungkinan','Kram kaki','Uterus berkontraksi baik mengarahkan penilaian ke trauma atau penyebab lain, bukan otomatis atonia.'],
 ['Ibu setelah melahirkan tampak pucat, takikardia dan terus berdarah. Tindakan pertama sebagai tim?','Aktifkan respons kegawatdaruratan, nilai ABC dan stabilisasi sambil mencari penyebab','Tunggu hasil hemoglobin sebelum bertindak','Minta pasien berjalan untuk melihat kondisi','Hanya dokumentasikan','Tunda sampai kunjungan dokter berikutnya','Respons terhadap perdarahan dan gangguan perfusi tidak boleh ditunda oleh pemeriksaan penunjang.'],
 ]},
{
 id:'child-pneumonia',systemId:'respiratory',title:'Pneumonia anak dan penilaian MTBS',
 source:src('WHO · IMCI Chart Booklet','https://cdn.who.int/media/docs/default-source/mca-documents/child/imci-integrated-management-of-childhood-illness/imci-in-service-training/imci-chart-booklet.pdf'),
 sections:[
 ['Konsep','Batuk dan kesulitan bernapas pada anak dapat disebabkan infeksi saluran napas atas, pneumonia, bronkiolitis, asma atau aspirasi. Klasifikasi MTBS memadukan umur, frekuensi napas dan tanda bahaya.'],
 ['Pemeriksaan klinis','Hitung napas satu menit ketika anak tenang; gunakan batas sesuai usia. Nilai tarikan dinding dada, stridor saat tenang, saturasi bila tersedia, kemampuan minum, kesadaran dan riwayat kejang.'],
 ['Diagnosis dan banding','Napas cepat mendukung pneumonia pada anak dengan batuk atau sulit bernapas setelah penilaian sesuai usia. Wheezing dapat mengarah ke obstruksi; demam dan hipoksemia memperkuat kebutuhan evaluasi. Jangan memakai satu temuan sebagai kepastian etiologi.'],
 ['Penanganan dan tindak lanjut','Gunakan klasifikasi MTBS/pedoman lokal untuk terapi sesuai tingkat keparahan. Anak dengan hipoksemia, tanda bahaya umum atau gangguan napas berat memerlukan stabilisasi serta evaluasi/rujukan segera. Edukasi keluarga kapan kembali.'],
 ],
 trap:'Frekuensi napas saat menangis dapat tinggi. Jangan memakai batas napas orang dewasa untuk anak.',
 checks:[
 ['Anak 18 bulan batuk. Perawat akan menilai frekuensi napas. Teknik yang lebih akurat?','Hitung selama satu menit saat anak tenang','Hitung lima detik saat anak menangis','Gunakan denyut nadi sebagai pengganti','Tanyakan frekuensi napas kepada orang tua','Hitung hanya saat anak batuk','Pengukuran satu menit saat tenang mengurangi bias dan dapat dibandingkan dengan batas sesuai umur.'],
 ['Anak dengan batuk tidak mampu minum dan tampak letargis. Mengapa tanda ini penting?','Tanda bahaya umum yang membutuhkan penilaian segera','Menunjukkan batuk ringan yang pasti viral','Merupakan indikasi pulang tanpa evaluasi','Memastikan pasti asma','Membuktikan infeksi telinga','Tidak mampu minum dan letargi termasuk tanda bahaya yang mengubah prioritas penanganan.'],
 ['Anak batuk dan sesak dengan saturasi sangat rendah pada pengukuran yang valid. Mana yang didahulukan?','Penilaian serta dukungan oksigenasi dan rujukan sesuai kondisi','Foto toraks sebelum menilai stabilitas','Anjurkan obat batuk bebas','Tunggu penilaian ulang pekan depan','Uji alergi rutin','Hipoksemia memerlukan respons mendesak; pemeriksaan etiologi tidak mendahului penanganan stabilitas.'],
 ]},
{
 id:'anaphylaxis',systemId:'hematology',title:'Anafilaksis dan respons kegawatdaruratan',
 source:src('CDC · Preventing and Managing Adverse Reactions','https://www.cdc.gov/vaccines/hcp/imz-best-practices/preventing-managing-adverse-reactions.html'),
 sections:[
 ['Mekanisme','Reaksi hipersensitivitas sistemik akut dapat menyebabkan bronkospasme, edema jalan napas dan vasodilatasi. Pemicu meliputi makanan, obat dan sengatan. Tidak semua kasus menunjukkan urtikaria.'],
 ['Kenali pola','Setelah pajanan, muncul kombinasi sesak, stridor, wheezing, hipotensi, gejala kulit atau cerna. Bedakan dari sinkop vasovagal yang sering disertai pucat dan bradikardia tanpa tanda obstruksi jalan napas.'],
 ['Evaluasi','Diagnosis awal bersifat klinis. Nilai ABC, kesadaran, nadi, tekanan darah dan saturasi. Tes alergi atau tryptase bukan alasan menunda respons akut.'],
 ['Penanganan prinsip','Panggil bantuan. Epinefrin intramuskular merupakan terapi awal untuk anafilaksis. Berikan dukungan jalan napas, sirkulasi, pemantauan dan rujukan sesuai protokol. Antihistamin tidak menggantikan epinefrin.'],
 ],
 trap:'Menunggu lesi kulit, atau hanya memberi antihistamin pada gangguan napas dan perfusi, dapat menunda tindakan yang diperlukan.',
 checks:[
 ['Beberapa menit setelah obat diberikan, pasien mengalami stridor dan hipotensi. Terapi lini pertama yang perlu disiapkan dalam protokol anafilaksis?','Epinefrin intramuskular','Antihistamin oral saja','Parasetamol','Antibiotik tambahan','Antasida','Epinefrin merupakan intervensi farmakologis awal yang penting pada anafilaksis; dukungan ABC tetap diperlukan.'],
 ['Pasien mengalami hipotensi dan wheezing segera setelah pajanan alergen, tanpa ruam. Interpretasi?','Anafilaksis tetap mungkin meskipun tidak ada ruam','Anafilaksis mustahil tanpa urtikaria','Pasti keluhan psikogenik','Pasti bronkitis kronis','Pasti hipoglikemia','Tidak semua episode anafilaksis memiliki manifestasi kulit. Pola akut dengan gangguan sirkulasi dan napas lebih penting.'],
 ['Pasien cepat membaik setelah respons awal anafilaksis. Rencana lanjutan paling tepat?','Observasi dan penilaian risiko reaksi berulang sesuai protokol','Langsung pulang tanpa edukasi','Ulang paparan pemicu untuk memastikan','Tidak perlu mencatat obat pemicu','Hentikan pemantauan begitu ruam hilang','Perbaikan awal tidak selalu berarti risiko telah hilang; pemantauan dan edukasi terkait pemicu diperlukan.'],
 ]},
{
 id:'rabies',systemId:'nervous',title:'Rabies: penilaian pajanan dan pencegahan',
 source:src('WHO · Rabies','https://www.who.int/news-room/fact-sheets/detail/rabies'),
 sections:[
 ['Patofisiologi','Virus rabies masuk melalui jaringan yang terkena saliva hewan terinfeksi, lalu dapat menyebar menuju sistem saraf. Pencegahan sebelum gejala muncul sangat penting.'],
 ['Kategori pajanan','Kategori I: menyentuh hewan atau jilatan pada kulit utuh. Kategori II: gigitan kecil atau abrasi tanpa perdarahan. Kategori III: gigitan/garukan menembus kulit atau saliva mengenai mukosa/kulit rusak.'],
 ['Penilaian','Tanyakan spesies, lokasi kejadian, status hewan bila diketahui, waktu dan lokasi luka, penanganan awal, serta riwayat vaksinasi sebelumnya. Lakukan evaluasi luka, tetanus dan risiko infeksi lain.'],
 ['Pencegahan pascapajanan','Pembersihan luka segera dengan air mengalir dan sabun, penilaian untuk vaksin rabies, serta imunoglobulin/antibodi bila diindikasikan. Tata cara disesuaikan kategori, riwayat vaksinasi dan protokol Indonesia. Jangan menunda evaluasi sampai gejala muncul.'],
 ],
 trap:'Luka kecil dan hewan tampak sehat pada awal kejadian tidak otomatis menghilangkan risiko; keputusan memakai algoritme pajanan.',
 checks:[
 ['Anak hanya menyentuh bulu anjing dan kulitnya utuh, tanpa luka atau saliva pada mukosa. Kategori pajanan WHO?','Kategori I','Kategori II','Kategori III','Rabies klinis','Eklamsia','Kontak melalui kulit utuh tidak termasuk pajanan yang membutuhkan profilaksis rabies menurut kategori WHO.'],
 ['Pasien belum pernah divaksin dan digigit hewan suspek rabies hingga kulit robek. Yang paling tepat dalam evaluasi PEP?','Cuci luka segera dan evaluasi vaksin serta imunoglobulin sesuai indikasi','Hanya perban tanpa cuci','Tunggu gejala hidrofobia','Hanya vaksin tetanus','Hanya analgesik','Pajanan menembus kulit adalah kategori III; penanganan luka, vaksin dan imunoglobulin sesuai indikasi diperlukan.'],
 ['Seseorang pernah menerima vaksin rabies sebelum pajanan, lalu kembali digigit. Apa yang menentukan tata laksana?','Riwayat vaksinasi dan kategori pajanan sesuai protokol','Vaksin sebelumnya berarti semua gigitan aman','Hanya ukuran hewan','Tidak pernah perlu perawatan luka','Hanya usia hewan','Vaksinasi sebelumnya memengaruhi regimen, tetapi tidak menghilangkan kebutuhan evaluasi setelah pajanan.'],
 ]},
{
 id:'snakebite',systemId:'hematology',title:'Gigitan ular dan envenomasi',
 source:src('WHO · Snakebite envenoming: treatment','https://www.who.int/teams/control-of-neglected-tropical-diseases/snakebite-envenoming/treatment'),
 sections:[
 ['Mekanisme','Venom dapat menimbulkan gangguan neuromuskular, koagulasi, kerusakan jaringan atau ginjal. Gigitan tidak selalu menyebabkan envenomasi; penilaian serial diperlukan.'],
 ['Anamnesis dan pemeriksaan','Tanyakan waktu/lokasi gigitan, gejala berkembang, pertolongan pertama dan riwayat penyakit. Periksa pembengkakan, perdarahan, ptosis, pernapasan, perfusi dan tanda cedera jaringan.'],
 ['Penunjang','Pemeriksaan koagulasi, fungsi ginjal dan parameter lain dipilih berdasarkan manifestasi dan fasilitas. Identifikasi spesies aman bila tersedia; jangan mengejar atau memegang ular.'],
 ['Penanganan','Kurangi gerakan, imobilisasi anggota tubuh dengan cara aman dan segera transportasi. Di fasilitas, utamakan ABC dan evaluasi indikasi antivenom serta dukungan organ sesuai protokol regional. Hindari sayatan, penyedotan, atau pemasangan torniket ketat.'],
 ],
 trap:'Tidak terlihat pembengkakan besar tidak membuktikan aman; manifestasi neurotoksik bisa dominan.',
 checks:[
 ['Korban gigitan ular mulai mengalami ptosis dan kelemahan napas. Gangguan mana paling perlu diantisipasi?','Kegagalan pernapasan akibat neurotoksisitas','Hipermetropia','Gagal menyusui','Diare fisiologis','Hipotiroidisme kronis','Ptosis dan kelemahan napas menunjukkan kemungkinan efek neuromuskular dengan risiko gagal napas.'],
 ['Korban gigitan ular meminta luka disayat agar racun keluar. Respons tepat?','Hindari sayatan; imobilisasi aman dan segera menuju fasilitas kesehatan','Sayatan lebar pada luka','Sedot luka dengan mulut','Pijat kuat dan suruh berlari','Tunggu hingga rasa sakit hilang','Tindakan sayat atau sedot tidak terbukti bermanfaat dan dapat menambah cedera; transportasi cepat lebih aman.'],
 ['Pasien gigitan ular menunjukkan perdarahan gusi baru. Pemeriksaan mana relevan?','Status koagulasi dan penilaian perdarahan','Audiometri','Pemeriksaan refraksi','Tes alergi makanan','Spirometri rutin sebagai satu-satunya tes','Manifestasi perdarahan mengarahkan evaluasi gangguan hemostasis akibat venom.'],
 ]},
{
 id:'scabies',systemId:'integumentary',title:'Skabies: infestasi, kontak dan kontrol penularan',
 source:src('WHO · Scabies','https://www.who.int/news-room/fact-sheets/detail/scabies'),
 sections:[
 ['Etiologi','Infestasi tungau Sarcoptes scabiei menimbulkan reaksi gatal. Penularan sering melalui kontak kulit yang erat dan berkepanjangan, terutama rumah tangga atau lingkungan padat.'],
 ['Manifestasi','Pruritus sering lebih berat malam hari, papul dan liang pada sela jari, pergelangan atau area khas lain. Lokasi dapat berbeda pada bayi. Skabies krustosa memiliki beban tungau tinggi dan mudah menular.'],
 ['Banding dan diagnosis','Pertimbangkan dermatitis kontak, eksim, gigitan serangga dan infeksi kulit. Anamnesis gatal pada kontak erat membantu; dermoskopi atau kerokan dapat mendukung bila tersedia.'],
 ['Penanganan dan edukasi','Terapi skabisida sesuai usia, kehamilan dan kondisi pasien. Pertimbangkan terapi kontak serumah secara serentak sesuai pedoman; tangani bahan pakaian dan sprei sesuai anjuran. Nilai infeksi sekunder bila ada.'],
 ],
 trap:'Gatal bisa menetap setelah terapi berhasil. Jangan langsung menyimpulkan resistensi tanpa menilai pengobatan, kontak, reinfestasi dan temuan kulit.',
 checks:[
 ['Mahasiswa tinggal di asrama, gatal menyolok pada malam hari di sela jari. Teman sekamar juga gatal. Diagnosis paling sesuai?','Skabies','Vitiligo','Melasma','Psoriasis kuku saja','Urtikaria akibat olahraga saja','Keluhan gatal malam, distribusi khas dan klaster kontak mendukung skabies.'],
 ['Mengapa kontak rumah tangga perlu dinilai meski belum gatal?','Kontak dapat terinfestasi sebelum gejala muncul dan menyebabkan reinfestasi','Skabies menular lewat darah saja','Kontak hanya menularkan bila demam','Terapi pasien selalu cukup','Kontak pasti mengalami alergi obat','Masa sebelum timbul gejala memungkinkan penularan, sehingga terapi serentak sesuai pedoman membantu memutus siklus.'],
 ['Setelah tata laksana skabies, gatal masih ada tetapi tidak terlihat lesi baru. Kesimpulan terbaik?','Gatal menetap sementara mungkin terjadi; nilai kepatuhan dan lesi baru','Pasti ada kegagalan obat','Pasti infeksi jamur berat','Pasti perlu antibiotik pada semua kasus','Pasti tungau sudah kebal','Respons imun dapat menyebabkan gatal pascainfestasi. Evaluasi ulang sebelum menyimpulkan kegagalan.'],
 ]},
{
 id:'stroke',systemId:'nervous',title:'Stroke: pengenalan dan alur awal',
 source:src('WHO · Stroke','https://www.who.int/news-room/fact-sheets/detail/stroke'),
 sections:[
 ['Konsep','Stroke iskemik terjadi karena aliran darah ke otak terganggu; stroke hemoragik terjadi karena perdarahan. Keduanya dapat menimbulkan defisit neurologis akut dan tidak dapat dibedakan pasti dari gejala saja.'],
 ['Petunjuk','Wajah asimetris, kelemahan satu sisi, gangguan bicara, gangguan penglihatan atau keseimbangan mendadak. Catat waktu terakhir pasien diketahui normal, termasuk pada stroke saat bangun tidur.'],
 ['Penunjang awal','Nilai stabilitas dan glukosa untuk menilai peniru stroke. Pencitraan otak segera dibutuhkan untuk klasifikasi perdarahan atau iskemia; pemeriksaan lebih lanjut bergantung pada fasilitas.'],
 ['Penanganan','Aktifkan jalur stroke dan evaluasi segera. Terapi reperfusi diberikan hanya pada kandidat yang sesuai kriteria, dengan waktu dan pencitraan berdasarkan protokol. Cegah komplikasi dan rencanakan rehabilitasi setelah stabil.'],
 ],
 trap:'Jangan memberikan antitrombotik secara otomatis sebelum perdarahan disingkirkan, dan jangan memberi asupan oral sebelum keamanan menelan dinilai.',
 checks:[
 ['Pasien bangun dengan hemiparesis. Informasi waktu paling penting untuk triase stroke?','Waktu terakhir diketahui dalam kondisi normal','Jam terakhir makan siang kemarin tanpa konteks','Tanggal kontrol dokter terakhir','Waktu terakhir minum vitamin','Lama bekerja di kantor','Waktu terakhir normal membantu menentukan jalur evaluasi dan kemungkinan kandidat terapi akut.'],
 ['Defisit sisi kanan dan bicara mendadak tidak jelas. Pemeriksaan untuk membedakan perdarahan dan iskemia?','Pencitraan otak segera sesuai jalur stroke','Foto ekstremitas','Tes fungsi pendengaran','Uji alergi kulit','Rontgen gigi','Pencitraan otak mendukung identifikasi perdarahan dan menentukan keputusan terapi.'],
 ['Pasien suspek stroke tampak berkeringat dan tingkat kesadaran berubah. Tes cepat untuk peniru stroke yang relevan?','Glukosa darah','Kolesterol puasa esok hari','Asam urat','Tes kehamilan sebagai satu-satunya pemeriksaan','Tes tinja','Gangguan glukosa termasuk diagnosis banding yang dapat meniru defisit neurologis dan harus dinilai segera.'],
 ]},
{
 id:'diabetes',systemId:'endocrine',title:'Diabetes: diagnosis, jenis, dan komplikasi',
 source:src('WHO · Diabetes: diagnosis and symptoms','https://www.who.int/news-room/questions-and-answers/item/diabetes'),
 sections:[
 ['Mekanisme','Hiperglikemia terjadi karena gangguan sekresi insulin, kerja insulin atau keduanya. Diabetes tipe 1 dan tipe 2 berbeda dalam patogenesis; tipe gestasional berkaitan dengan kehamilan.'],
 ['Gejala dan risiko','Poliuria, polidipsia, berat badan turun dan penglihatan kabur merupakan gejala klasik. Sebagian pasien tanpa gejala. Nilai riwayat keluarga, obat, kehamilan dan komorbid.'],
 ['Pemeriksaan','Glukosa plasma puasa, HbA1c atau tes toleransi glukosa digunakan sesuai kriteria. Hasil abnormal pada pasien tanpa gejala biasanya membutuhkan konfirmasi. Pada krisis, nilai hidrasi, keton, elektrolit dan keadaan asam basa sesuai indikasi.'],
 ['Prinsip pengelolaan','Sasaran individual, edukasi, aktivitas sesuai kemampuan, terapi berdasarkan jenis diabetes dan kondisi pasien, serta evaluasi komplikasi mata, ginjal, saraf dan kardiovaskular. Penurunan kesadaran atau dehidrasi berat perlu evaluasi segera.'],
 ],
 trap:'Tidak semua pasien diabetes tipe 2 mengalami gejala. Kriteria diagnosis kehamilan berbeda; jangan menyimpulkan tipe hanya berdasarkan umur.',
 checks:[
 ['Pasien mengeluh sering kencing, haus dan berat badan turun. Pemeriksaan pertama untuk menguji dugaan diabetes?','Pemeriksaan glukosa plasma','Kultur darah rutin','Tes rabies','Foto lutut','Spirometri','Gejala klasik hiperglikemia memerlukan pemeriksaan glukosa secara tepat untuk mendukung diagnosis.'],
 ['Pasien tanpa gejala memperoleh hasil glukosa skrining abnormal. Langkah tepat?','Konfirmasi sesuai kriteria diagnostik','Langsung tetapkan semua komplikasi','Abaikan selamanya karena tidak bergejala','Tentukan tipe hanya berdasarkan tinggi badan','Mulai semua obat sekaligus','Hasil abnormal tanpa gejala perlu penilaian konfirmasi sesuai kriteria dan konteks klinis.'],
 ['Pasien diabetes datang dengan muntah, dehidrasi, napas dalam dan perubahan kesadaran. Tujuan penilaian segera?','Identifikasi krisis metabolik melalui evaluasi glukosa, keton, elektrolit dan asam basa','Pemeriksaan kosmetik kulit','Kontrol rutin sebulan lagi','Menentukan golongan darah sebagai satu-satunya tes','Hanya menilai IMT','Kombinasi tanda tersebut dapat menunjukkan krisis hiperglikemik, sehingga evaluasi metabolik dan stabilisasi penting.'],
 ]},
{
 id:'safe-surgery',systemId:'musculoskeletal',title:'Keselamatan tindakan bedah dan persetujuan',
 source:src('WHO · High 5s: Correct Site Surgery','https://www.who.int/docs/default-source/patient-safety/high5s/css-guide.pdf'),
 sections:[
 ['Prinsip','Kesalahan pasien, sisi, lokasi dan prosedur dapat dicegah dengan verifikasi sebelum tindakan. Identifikasi aktif dan komunikasi tim adalah bagian keselamatan klinis.'],
 ['Persetujuan','Sampaikan tujuan, manfaat, risiko, alternatif dan kesempatan pasien bertanya. Pastikan pasien memahami dan keputusan bebas dari paksaan; dokumentasi tidak menggantikan komunikasi.'],
 ['Verifikasi','Cocokkan identitas, diagnosis, prosedur, lokasi/sisi dan dokumen. Penandaan sisi dilakukan oleh petugas yang berwenang sesuai kebijakan. Seluruh tim melakukan jeda verifikasi sebelum insisi.'],
 ['Jika ada perbedaan','Hentikan proses sampai ketidaksesuaian terselesaikan. Laporkan secara profesional dan perbaiki sistem. Kedaruratan yang tidak memungkinkan alur biasa ditangani berdasarkan ketentuan lokal dan kebutuhan keselamatan.'],
 ],
 trap:'Tanda tangan formulir saja bukan bukti pemahaman; verifikasi juga tidak boleh hanya mengandalkan nomor tempat tidur.',
 checks:[
 ['Pasien dijadwalkan operasi lutut kiri, tetapi dokumen lain bertuliskan kanan. Langkah paling aman?','Tunda tindakan sampai identitas, sisi dan prosedur dikonfirmasi','Ikuti dokumen yang paling baru tanpa pemeriksaan','Pilih sisi yang lebih mudah','Lanjutkan karena pasien sudah di kamar operasi','Minta keluarga menentukan secara acak','Ketidaksesuaian sisi harus dihentikan dan diselesaikan sebelum tindakan.'],
 ['Sebelum insisi, anggota tim melakukan time-out. Tujuan utamanya?','Konfirmasi bersama pasien, prosedur dan lokasi yang benar','Menunda semua operasi tanpa alasan','Mengganti penilaian anestesi','Menggantikan persetujuan tindakan','Menentukan jadwal kunjungan keluarga','Jeda bersama tim memungkinkan klarifikasi kesalahan identitas/prosedur sebelum tindakan dilakukan.'],
 ['Pasien menandatangani formulir tetapi tidak mampu menjelaskan apa yang akan dilakukan. Respons?','Ulangi penjelasan dengan bahasa mudah dan cek pemahaman','Anggap tanda tangan sudah cukup','Minta keluarga menandatangani tanpa alasan','Lanjutkan tanpa menjawab pertanyaan','Hilangkan semua penjelasan risiko','Persetujuan yang bermakna membutuhkan pemahaman, bukan hanya dokumen administratif.'],
 ]},
{
 id:'amr',systemId:'publichealth',title:'Farmakologi rasional dan resistensi antimikroba',
 source:src('WHO · Understanding antimicrobial resistance','https://www.who.int/europe/news-room/questions-and-answers/item/understanding-antimicrobial-resistance-%28amr%29'),
 sections:[
 ['Konsep','Resistensi terjadi pada mikroorganisme, bukan tubuh pasien. Penggunaan antimikroba yang tidak tepat menambah tekanan seleksi dan mengurangi pilihan terapi efektif.'],
 ['Sebelum meresepkan','Tentukan kemungkinan sindrom dan agen penyebab, tingkat berat, alergi, obat lain, kehamilan, usia, fungsi ginjal/hati serta temuan mikrobiologi bila relevan. Antibiotik tidak mengobati virus.'],
 ['Prinsip stewardship','Pilih terapi sesuai indikasi, spektrum dan durasi berdasarkan panduan lokal; tinjau kembali hasil kultur dan respons klinis. Infeksi berat tidak boleh terlambat ditangani hanya untuk menunggu hasil.'],
 ['Keamanan obat','Lakukan verifikasi identitas dan obat, hindari duplikasi, jelaskan cara pemakaian serta efek samping. Saat transisi perawatan, rekonsiliasi daftar obat untuk mencegah kesalahan.'],
 ],
 trap:'Antibiotik spektrum paling luas bukan selalu pilihan terbaik; jangan menyimpan atau membagi sisa obat untuk keluhan lain.',
 checks:[
 ['Pasien meminta antibiotik untuk pilek yang dinilai viral tanpa komplikasi. Penjelasan terbaik?','Antibiotik tidak mengobati virus; jelaskan terapi suportif dan kapan evaluasi kembali','Berikan antibiotik spektrum luas agar cepat sembuh','Obat sisa anggota keluarga selalu cukup','Antibiotik mencegah semua infeksi virus','Semua pilek menunjukkan resistensi','Antimikroba perlu indikasi; terapi yang tidak tepat menambah risiko efek samping dan resistensi.'],
 ['Kultur dan sensitivitas sudah tersedia pada pasien stabil yang mendapat antibiotik empiris. Apa prinsip stewardship yang sesuai?','Tinjau kebutuhan dan sesuaikan terapi berdasarkan hasil dan kondisi','Selalu tambah dua antibiotik','Abaikan semua hasil kultur','Ganti ke spektrum terluas tanpa alasan','Hentikan semua pengobatan tanpa penilaian','Penyesuaian berdasarkan data klinis dan mikrobiologi dapat mengurangi paparan spektrum yang tidak diperlukan.'],
 ['Pasien pindah layanan dan membawa dua daftar obat yang berbeda. Tindakan pencegahan kesalahan?','Rekonsiliasi obat dan konfirmasi alergi serta dosis dengan sumber terpercaya','Salin kedua daftar tanpa cek','Berikan keduanya sekaligus','Hapus semua obat secara otomatis','Gunakan nama warna tablet saja','Rekonsiliasi membantu mengenali duplikasi, penghilangan obat dan perbedaan dosis.'],
 ]},
{
 id:'ckd',systemId:'renal',title:'Penyakit ginjal kronik: kreatinin dan albuminuria',
 source:src('KDIGO · CKD Guideline 2024','https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf'),
 sections:[
 ['Konsep','Penyakit ginjal kronik adalah abnormalitas struktur atau fungsi ginjal yang bertahan setidaknya tiga bulan dan berdampak pada kesehatan. Cedera ginjal akut perlu dipertimbangkan pada penurunan fungsi yang baru.'],
 ['Penilaian risiko','Diabetes, hipertensi, riwayat penyakit ginjal dan obat berpotensi nefrotoksik adalah bagian anamnesis penting. Gejala awal dapat minimal.'],
 ['Pemeriksaan','Kreatinin dan estimasi laju filtrasi glomerulus (eGFR) menilai fungsi. Rasio albumin-kreatinin urin (ACR) menilai albuminuria. Ulang pemeriksaan abnormal untuk menentukan kronisitas; jangan mengandalkan satu hasil saja.'],
 ['Tata laksana','Klasifikasikan penyebab, GFR, dan albuminuria. Kendalikan faktor risiko, tinjau obat dan kebutuhan penyesuaian dosis, monitor progres serta komplikasi. Rujukan berdasarkan risiko dan temuan, terutama penurunan cepat atau gangguan berat.'],
 ],
 trap:'Kreatinin dalam rentang rujukan tidak selalu berarti fungsi ginjal normal; eGFR dan konteks massa otot penting.',
 checks:[
 ['Pasien hipertensi memiliki eGFR 52 pada satu pemeriksaan pertama. Apa yang masih diperlukan sebelum menyimpulkan CKD?','Bukti kronisitas atau pemeriksaan ulang serta evaluasi penyebab akut','CKD sudah pasti dari satu hasil','Hanya pemeriksaan kolesterol','Menunggu sampai anemia berat','Tes alergi kulit','Kronisitas adalah syarat CKD; satu eGFR rendah juga dapat disebabkan gangguan akut.'],
 ['Pasien diabetes dengan eGFR baik ingin skrining kerusakan ginjal dini. Pemeriksaan urin yang relevan?','Rasio albumin-kreatinin urin','Tes kehamilan saja','Tinja samar darah','Kultur urin pada semua pasien tanpa indikasi','Kadar bilirubin serum','Albuminuria dapat menunjukkan kerusakan ginjal meskipun eGFR masih baik.'],
 ['Pasien CKD membawa daftar berbagai obat termasuk obat bebas. Langkah keamanan yang tepat?','Tinjau obat untuk nefrotoksisitas dan kebutuhan penyesuaian dosis','Naikkan semua dosis','Hentikan semua obat resep tanpa evaluasi','Anggap fungsi ginjal tidak memengaruhi obat','Berikan tambahan obat berdasarkan warna tablet','Fungsi ginjal memengaruhi pembuangan sebagian obat dan risiko toksisitas; telaah obat secara individual.'],
 ]},
{
 id:'dengue-warning',systemId:'hematology',title:'Dengue: fase kritis dan penilaian perfusi',
 source:src('WHO · Dengue and severe dengue','https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue'),
 sections:[
 ['Fase penyakit','Dengue dapat berkembang dari fase demam ke fase kritis di sekitar turunnya demam, dan kemudian pemulihan. Tidak semua pasien mengalami kebocoran plasma.'],
 ['Tanda bahaya','Nyeri perut berat, muntah persisten, perdarahan mukosa, letargi/gelisah dan tanda penumpukan cairan memerlukan perhatian. Periksa perfusi, tekanan darah, nadi dan diuresis.'],
 ['Penunjang','Tes konfirmasi dipilih sesuai fase penyakit dan ketersediaan. Hematokrit serta trombosit serial dapat membantu penilaian bila dikaitkan dengan kondisi klinis.'],
 ['Prinsip penanganan','Pada kondisi ringan, pemantauan dan hidrasi sesuai kebutuhan penting. Tanda bahaya, syok atau gangguan organ memerlukan evaluasi segera dan terapi cairan hati-hati sesuai protokol. Hindari obat yang meningkatkan risiko perdarahan seperti aspirin atau ibuprofen.'],
 ],
 trap:'Turunnya suhu bukan jaminan pemulihan. Nilai perfusi dan tanda bahaya, bukan angka trombosit saja.',
 checks:[
 ['Puskesmas menangani peningkatan kasus dengue di satu lingkungan dengan banyak wadah air terbuka. Intervensi lingkungan yang paling sesuai?','Hilangkan tempat berkembang biak nyamuk dan tutup wadah air','Berikan antibiotik profilaksis massal','Isolasi kontak pernapasan seluruh warga','Hanya pemeriksaan darah warga tanpa pengendalian vektor','Penyemprotan sekali tanpa mengelola genangan','Aedes berkembang biak pada wadah berisi air. Pengendalian sumber perkembangbiakan membantu mengurangi risiko penularan.'],
 ['Pasien dengue dirawat. Hematokrit naik bersama nadi cepat dan ekstremitas dingin. Apa prioritas penilaian?','Perfusi dan kemungkinan kebocoran plasma/syok','Tajam penglihatan','Kadar kolesterol sebagai satu-satunya parameter','Tinggi badan','Status gigi','Kombinasi hemokonsentrasi dan tanda hipoperfusi membutuhkan evaluasi sirkulasi.'],
 ['Pasien yang telah didiagnosis dengue bertanya apakah ada antivirus rutin yang langsung menghilangkan infeksi. Jawaban paling tepat?','Belum ada terapi antivirus spesifik rutin; tata laksana terutama suportif dan pemantauan','Antibiotik eradikasi virus merupakan lini pertama','Seluruh pasien memerlukan antivirus influenza','Terapi hanya diperlukan jika demam di atas 40°C','Tidak perlu pemantauan kalau tes sudah positif','Perawatan dengue didasarkan pada dukungan klinis, pemantauan dan respons terhadap komplikasi, bukan antivirus spesifik rutin.'],
 ]},
];
