/* SORU BANKASI
   Çoktan seçmeli: {q, c:kod, a:[DOĞRU, yanlış, yanlış, yanlış], e:açıklama}   (şıklar oyunda karışır)
   Hata avı:       {t:"bug", q, c:kod, n:hatalı satır (0'dan başlar), e}
   Yağmur:         {t:"sort", q, b:[kovalar], i:[[metin, kova no], ...], e}
   Sıralama:       {t:"order", q, s:[doğru sırayla adımlar], e}   (kod:1 eklersen kod gibi görünür)
   Yeni soruyu her odanın SONUNA ekle; ilerleme kaydı sıra numarasına bağlı. */
const ODALAR = [
{ k:"temel", ad:"Java temelleri", boss:"Null Nuri", laf:"Ben yokum. Ama bana dokunursan patlarsın.", son:"NullPointerException... beni yakaladın.", renk:"#e07a4b", soru:[
{q:"JDK, JRE ve JVM iç içe nasıl durur?",a:["JDK, JRE'yi; JRE de JVM'i içerir","JVM, JRE'yi; JRE de JDK'yı içerir","JRE, JDK'yı; JDK da JVM'i içerir","Üçü aynı şeyin farklı sürümleridir"],e:"JVM bytecode'u çalıştırır. JRE = JVM + standart kütüphaneler. JDK = JRE + javac gibi geliştirme araçları."},
{q:"Ekrana ne yazar?",c:`Integer a = 127, b = 127;
Integer c = 128, d = 128;
System.out.println((a == b) + " " + (c == d));`,a:["true false","true true","false false","false true"],e:"-128 ile 127 arası Integer'lar önbellekten gelir, yani aynı nesnedir. 128 için iki ayrı nesne oluşur. Wrapper'ları hep `equals` ile karşılaştır."},
{q:"Ekrana ne yazar?",c:`String s1 = "kahve";
String s2 = "kahve";
String s3 = new String("kahve");
System.out.println((s1 == s2) + " " + (s1 == s3));`,a:["true false","true true","false false","false true"],e:"Literal'ler String pool'daki aynı nesneyi paylaşır. `new` ise heap'te her zaman yeni nesne açar. `==` referansı, `equals` içeriği karşılaştırır."},
{q:"Ekrana ne yazar?",c:`static void f(List<Integer> l) {
    l.add(1);
    l = new ArrayList<>();
    l.add(2);
}
// main içinde
List<Integer> x = new ArrayList<>();
f(x);
System.out.println(x);`,a:["[1]","[2]","[1, 2]","[]"],e:"Java her zaman pass-by-value'dur: referansın kopyası geçer. Kopyayla nesneyi değiştirebilirsin, ama kopyayı başka nesneye bağlamak dışarıyı etkilemez."},
{q:"Ekrana ne yazar?",c:`System.out.println(5 / 2 * 2.0);`,a:["4.0","5.0","4","2.5"],e:"Soldan sağa gider: 5/2 iki int olduğu için 2'dir. Sonra 2 * 2.0 = 4.0."},
{q:"Ekrana ne yazar?",c:`System.out.println('a' + 1);
System.out.println("a" + 1);`,a:["98 ve a1","b ve a1","a1 ve a1","98 ve 98"],e:"char aritmetikte int'e yükselir ('a' = 97). String ile + ise birleştirmedir."},
{q:"`final List<String> l = new ArrayList<>();` sonrasında hangisi doğru?",a:["l.add(\"x\") çalışır, l = null derlenmez","İkisi de derlenmez","l.add(\"x\") derlenmez, l = null çalışır","l.add(\"x\") çalışma anında hata fırlatır"],e:"`final` referansı kilitler, nesnenin içini değil. İçerik de değişmesin istiyorsan `List.of` veya `List.copyOf` kullan."},
{q:"Klasik `public static void main` neden `static`?",a:["JVM, sınıftan nesne üretmeden çağırabilsin diye","JVM metodu her thread'de ayrı ayrı çağırabilsin diye","Başka sınıflar onu ezebilsin diye","Bellekte tek thread kullanılsın diye"],e:"Static metot sınıfa aittir, nesne gerekmez. Bonus: Java 25 ile instance main metotları da kalıcı özellik oldu."},
{q:"Bu kod ne yapar?",c:`void f() {
    int x;
    System.out.println(x);
}`,a:["Derlenmez","0 yazar","null yazar","NullPointerException fırlatır"],e:"Yerel değişkenlerin varsayılan değeri yoktur. Varsayılan (0, false, null) yalnızca alanlara ve dizi elemanlarına verilir."},
{q:"Bir ödeme sisteminde para tutarı için hangisi uygun?",a:["BigDecimal","double","float","Double"],e:"double ikilik tabanda çalışır: 0.1 + 0.2, 0.3'e eşit çıkmaz. Para için BigDecimal ya da kuruş cinsinden long kullan."},
{q:"`final`, `finally`, `finalize` üçlüsünde doğru eşleşme hangisi?",a:["değiştirilemezlik, try sonrası blok, eski GC kancası","try sonrası blok, değiştirilemezlik, eski GC kancası","eski GC kancası, try sonrası blok, değiştirilemezlik","değiştirilemezlik, eski GC kancası, try sonrası blok"],e:"`finalize` Java 9'dan beri deprecated: ne zaman çalışacağı belirsizdir. Temizlik için try-with-resources kullan."},
{q:"Bu kod ne yapar?",c:`Integer x = null;
int y = x;`,a:["NullPointerException fırlatır","Unboxing null'ı 0'a çevirir, y = 0 olur","Derlenmez","y = null olur"],e:"Unboxing arka planda `x.intValue()` çağırır. x null olunca patlar."},
{t:"bug",q:"Kullanıcı girişten \"admin\" yazıyor ama kapı açılmıyor. Hatalı satırı vur!",c:`String rol = scanner.nextLine();
rol = rol.trim();
if (rol == "admin") {
    kapiyiAc();
}`,n:2,e:"Çalışma anında gelen String pool'daki nesne değildir. Doğrusu `\"admin\".equals(rol)`; böyle yazınca rol null olsa da patlamaz."},
{t:"bug",q:"Bu sınıf derlenmiyor. Suçlu satır hangisi?",c:`class Sayac {
    int adet = 0;
    static void artir() {
        adet++;
    }
}`,n:3,e:"Static metodun `this`'i yoktur, bu yüzden instance alana doğrudan erişemez."},
{t:"sort",q:"Tipi doğru kovaya at",b:["Primitive","Wrapper","Diğer nesne"],i:[["int",0],["Integer",1],["String",2],["char",0],["Character",1],["int[]",2],["boolean",0],["Double",1],["long",0],["Object",2]],e:"8 primitive var: byte, short, int, long, float, double, char, boolean. String primitive değildir, diziler de nesnedir."},
{t:"order",q:"Kod yazdın. Çalışana kadar ne olur?",s:["Kaynak .java dosyasına yazılır","javac bytecode üretir (.class)","ClassLoader sınıfı yükler","Bytecode doğrulanır","Yorumlayıcı çalıştırmaya başlar","JIT sıcak kodu makine koduna çevirir"],e:"Aynı .class her platformda çalışır, çünkü platforma özgü olan JVM'dir. JIT de sık çalışan kodu hızlandırır."}
]},
{ k:"oop", ad:"OOP ve SOLID", boss:"Kalıtım Kadir", laf:"Bu tacı babamdan extends ettim!", son:"Composition... keşke seni dinleseydim.", renk:"#c9563f", soru:[
{q:"Overloading ile overriding farkı ne?",a:["Overload aynı isim, farklı parametre; override alt sınıfta aynı imza","Overload alt sınıfta aynı imza; override aynı isim, farklı parametre","İkisi de çalışma anında seçilir","İkisi de sadece dönüş tipini değiştirir"],e:"Overload derleme anında, override çalışma anında nesnenin gerçek tipine göre çözülür."},
{q:"Ekrana ne yazar?",c:`class Hayvan { String ses() { return "..."; } }
class Kedi extends Hayvan {
    @Override String ses() { return "miyav"; }
}
Hayvan h = new Kedi();
System.out.println(h.ses());`,a:["miyav","...","Derlenmez","ClassCastException"],e:"Polymorphism: değişkenin tipi neyi çağırabileceğini, nesnenin tipi hangi gövdenin çalışacağını belirler."},
{q:"Ekrana ne yazar?",c:`class A { static String ad() { return "A"; } }
class B extends A { static String ad() { return "B"; } }
A x = new B();
System.out.println(x.ad());`,a:["A","B","Derlenmez","AB"],e:"Static metotlar override edilmez, gizlenir (hiding). Çağrı değişkenin tipine, yani A'ya bağlanır."},
{q:"Ne zaman interface yerine abstract class seçersin?",a:["Alt sınıflar ortak state ve constructor paylaşacaksa","Bir sınıfın aynı anda birden çok tipi uygulaması gerekiyorsa","Sadece sabitler tutulacaksa","Hiç gövdeli metot olmayacaksa"],e:"Interface'te instance alan ve constructor olmaz ama çoklu uygulanır, default metodu da olabilir. Abstract class tek kalıtımdır, state taşır."},
{q:"Encapsulation'ın asıl amacı ne?",a:["Nesnenin state'ini korumak ve değişimi kontrol etmek","Her alana public getter ve setter ekleyip erişimi açmak","Kodu farklı paketlere bölmek","Alt sınıf sayısını artırmak"],e:"Her alana körlemesine setter koymak encapsulation değildir. `yatir(tutar)` gibi kural içeren metotlar koymaktır."},
{q:"\"Composition over inheritance\" ne demek?",a:["Davranışı miras almak yerine başka nesneyi alan olarak kullan","Her sınıfı mutlaka final yap","Ortak kodu en üstteki abstract class'ta topla ve herkes türesin","Sınıfları tek dosyada birleştir"],e:"Kalıtım sıkı bağ kurar; üst sınıf değişince alt sınıf kırılabilir. \"X bir Y'dir\" diyemiyorsan composition kullan."},
{q:"Ekrana ne yazar?",c:`class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
new B();`,a:["AB","BA","B","A"],e:"Constructor'ın ilk işi `super()` çağırmaktır, yazmasan bile. Önce üst sınıf kurulur."},
{q:"Java neden sınıflarda çoklu kalıtımı desteklemez?",a:["Aynı metot iki üst sınıftan gelirse belirsizlik doğar","Bellek yetmediği için","ClassLoader bir sınıf için tek üst sınıf yükleyebildiği için","Constructor'lar static olduğu için"],e:"Buna diamond problem denir. İki interface aynı default metodu verirse derleyici seni override etmeye zorlar."},
{q:"`Kare extends Dikdortgen`: setGenislik yüksekliği de değiştiriyor. Hangi ilke bozuldu?",a:["Liskov Substitution","Single Responsibility","Interface Segregation","Dependency Inversion"],e:"Alt tip, üst tipin yerine geçtiğinde beklenen davranış bozulmamalı. Dikdörtgen bekleyen kod kareyle şaşırır."},
{q:"Yeni ödeme tipi için her seferinde dev if-else'i değiştiriyorsun. Hangi ilke çiğneniyor?",a:["Open/Closed","Liskov Substitution","Interface Segregation","DRY"],e:"Kod genişlemeye açık, değişikliğe kapalı olmalı. Çözüm: `Odeme` interface'i ve her tip için ayrı sınıf (Strategy)."},
{q:"Aynı paket dışındaki alt sınıfların görebildiği en dar erişim belirleyici hangisi?",a:["protected","private","package-private (belirteçsiz)","public"],e:"Dardan genişe: private, package-private, protected, public. protected = aynı paket + alt sınıflar."},
{q:"Dependency Inversion hangi cümledir?",a:["Üst seviye kod somut sınıfa değil soyutlamaya bağlı olsun","Bağımlılıklar ters sırada yüklensin","Üst sınıflar, alt sınıfların metotlarını doğrudan çağırsın","Her sınıfın tek bağımlılığı olsun"],e:"`SiparisServisi`, `MySqlRepo`'yu değil `SiparisRepo` interface'ini bilmeli. Spring'deki DI bu ilkeyi uygulamayı kolaylaştırır."},
{t:"bug",q:"equals hiç çağrılmıyor, HashSet kopya dolu. Hatalı satır?",c:`class Kart {
    final int no;
    Kart(int no) { this.no = no; }
    public boolean equals(Kart k) { return no == k.no; }
    @Override public int hashCode() { return no; }
}`,n:3,e:"Parametre `Object` olmalı. Bu haliyle override değil overload. `@Override` yazılsaydı derleyici yakalardı."},
{t:"bug",q:"Derleyici kızdı. Hangi satıra?",c:`class Hayvan { public void ye() {} }
class Kedi extends Hayvan {
    @Override
    void ye() {}
}`,n:3,e:"Override ederken erişim daraltılamaz. public metot, alt sınıfta da public olmalı."},
{t:"sort",q:"Özellik kime ait?",b:["Sadece interface","Sadece abstract class","İkisi de"],i:[["Çoklu uygulanabilir",0],["Constructor'ı var",1],["Soyut metot içerir",2],["Instance alan tutar",1],["Alanları hep public static final",0],["new ile üretilemez",2],["Gövdeli metodu olabilir",2],["implements ile kullanılır",0],["protected metodu olabilir",1]],e:"Java 8'den beri interface'te default ve static, 9'dan beri private metot da olabilir. Temel fark: state, constructor ve çoklu uygulama."},
{t:"order",q:"SOLID'i harf sırasıyla diz",s:["Tek sorumluluk (Single Responsibility)","Genişlemeye açık, değişime kapalı (Open/Closed)","Alt tip üst tipin yerine geçer (Liskov)","Küçük, odaklı interface'ler (Interface Segregation)","Soyutlamaya bağımlılık (Dependency Inversion)"],e:"Mülakatta sadece saymak yetmez, her harf için bir cümlelik örnek hazırla."},
{q:"`final` sınıfta, metotta ve alanda ne anlama gelir?",a:["Miras alınamaz, override edilemez, yeniden atanamaz","Nesnesi üretilemez, çağrılamaz, okunamaz","Miras alınamaz, overload edilemez, içeriği değişemez","Static olur, tek kez çalışır, null olamaz"],e:"String ve Integer final sınıflardır: kimse alt sınıf yazıp immutable davranışı bozamasın diye."},
{q:"Immutable sınıf yazarken hangisi GEREKMEZ?",a:["Her alan için setter yazmak","Sınıfı final yapmak ya da kalıtımı engellemek","Alanları private final yapmak","Liste gibi alanların kopyasını almak"],e:"`final List` tek başına yetmez: referans sabittir ama içi değişir. Constructor'da `List.copyOf` ile kopyala."}
]},
{ k:"hata", ad:"String ve exception'lar", boss:"Exception Ebru", laf:"Beni catch edebileceğini mi sandın?", son:"Tamam... finally bitti.", renk:"#d8433b", soru:[
{q:"String neden immutable?",a:["Pool paylaşımı, güvenlik, thread safety ve sabit hash için","Daha az metot içersin diye","Heap yerine stack'te tutulup GC'den tamamen muaf olsun diye","char dizileri değiştirilemediği için"],e:"Değişebilseydi pool'daki tek nesneyi değiştiren herkesi etkilerdi. HashMap key'i olarak da güvenlidir; hash'i saklanabilir."},
{q:"Ekrana ne yazar?",c:`String s = "java";
s.toUpperCase();
System.out.println(s);`,a:["java","JAVA","Java","null"],e:"String metotları yeni String döner. Sonucu atamadın: `s = s.toUpperCase();` olmalıydı."},
{q:"Tek thread'li bir döngüde 100.000 parça birleştireceksin. Seçimin?",a:["StringBuilder","String ile +=","StringBuffer","String.concat"],e:"+= her turda yeni nesne ve kopya üretir: O(n²). StringBuffer synchronized olduğu için tek thread'de gereksiz maliyet getirir."},
{q:"Bu metot ne döner?",c:`int f() {
    try { return 1; }
    finally { return 2; }
}`,a:["2","1","Derlenmez","Önce 1, sonra 2"],e:"finally'deki return, try'ın dönüşünü ezer. Fırlatılan exception'ı bile yutar. Bu yüzden finally'de return yazılmaz."},
{q:"Checked ve unchecked exception farkı ne?",a:["Checked'i derleyici yakalatır ya da throws ister","Unchecked'i derleyici yakalatır, checked serbesttir","Unchecked asla yakalanamaz","Checked daha hızlı fırlatılır"],e:"RuntimeException, Error ve alt sınıfları unchecked'tir. Geri kalan Throwable'lar checked'tir."},
{q:"`throw` ile `throws` farkı ne?",a:["throw fırlatır, throws imzada bildirir","throw imzada bildirir, throws fırlatır","throw sadece Error içindir","Fark yoktur"],e:"`throw new X()` gövdede bir eylemdir. `void f() throws X` çağırana uyarıdır."},
{q:"try-with-resources için kaynak neyi uygulamalı?",a:["AutoCloseable","Serializable","Cloneable","Runnable"],e:"Kaynaklar açılışın ters sırasıyla kapanır. close da hata atarsa asıl hataya suppressed olarak eklenir."},
{q:"finally hangi durumda çalışmaz?",a:["System.exit çağrılırsa","try içinde return varsa","catch içinde yeni exception fırlarsa","Exception hiç yakalanmazsa"],e:"System.exit JVM'i kapatır. JVM çökerse de çalışmaz. Return ve exception durumlarında çalışır."},
{q:"OutOfMemoryError ve StackOverflowError hangi ailedendir?",a:["Error","RuntimeException","IOException","Checked exception"],e:"Error, uygulamanın genelde toparlayamayacağı sorunlardır. Yakalamak yerine sebebini düzeltirsin."},
{q:"Yakaladığın exception'ı özel exception'a sarıyorsun. En doğrusu?",a:["throw new SiparisException(\"...\", e);","throw new SiparisException(e.getMessage());","e.printStackTrace(); return null;","catch bloğunu boş bırakmak"],e:"Asıl sebebi (cause) geçmezsen stack trace kaybolur ve gece 3'te production'da kör kalırsın."},
{q:"`\" \".isEmpty()` ve `\" \".isBlank()` ne döner?",a:["false ve true","true ve true","true ve false","false ve false"],e:"isEmpty uzunluk 0 mı diye bakar. isBlank (Java 11) sadece boşluk mu diye bakar."},
{t:"bug",q:"Bu kod derlenmiyor. Suçlu satır?",c:`try {
    dosyaOku();
} catch (Exception e) {
    log(e);
} catch (IOException e) {
    tekrarDene();
}`,n:4,e:"Exception, IOException'ı zaten yakalar; ikinci catch'e ulaşılamaz. Dar olan önce yazılır."},
{t:"bug",q:"Hata oluyor ama log'da iz yok. Katil satır?",c:`try {
    odemeAl(siparis);
} catch (OdemeException e) {
    // sonra bakarım
}
siparis.onayla();`,n:3,e:"Exception yutuldu: para alınmadan sipariş onaylandı. En azından logla ve yeniden fırlat."},
{t:"sort",q:"Exception yağmuru! Kovalara ayır",b:["Checked","Unchecked","Error"],i:[["IOException",0],["NullPointerException",1],["StackOverflowError",2],["SQLException",0],["IllegalArgumentException",1],["OutOfMemoryError",2],["ClassNotFoundException",0],["ClassCastException",1],["InterruptedException",0],["NoClassDefFoundError",2]],e:"Klasik tuzak: ClassNotFoundException checked'tir, NoClassDefFoundError ise Error'dur (derlerken vardı, çalışırken bulunamadı)."},
{t:"order",q:"try-with-resources içinde hata fırladı. Sıra?",s:["Kaynak açılır","try gövdesi çalışır ve hata fırlar","Kaynağın close() metodu çağrılır","catch bloğu çalışır","finally bloğu çalışır"],e:"Dikkat: kaynak, catch'ten önce kapanır. catch içinde kaynağı artık kullanamazsın."}
]},
{ k:"koleksiyon", ad:"Collections", boss:"HashMap Hüsnü", laf:"16 çekmecem var. Seni hangisine koysam?", son:"Load factor'üm doldu... resize!", renk:"#b8447a", soru:[
{q:"HashMap'te `get(key)` ortalama kaç adımda bulur?",a:["O(1)","O(n)","O(log n)","O(n log n)"],e:"hashCode bucket'ı, equals doğru kaydı bulur. Kötü hash'te bucket dolar: ağaca dönüşmüşse O(log n), en kötü O(n)."},
{q:"İki farklı key aynı bucket'a düştü. HashMap ne yapar?",a:["Aynı bucket'ta zincirler, uzarsa ağaca çevirir","Eski değeri siler","Exception fırlatır","Boş bucket bulana kadar yandaki bucket'lara bakar"],e:"Bucket'ta zincir 8 düğümü aşarsa ve tablo en az 64 genişlikteyse red-black tree'ye dönüşür (Java 8+). Tablo küçükse önce büyür."},
{q:"equals'ı ezdin, hashCode'u unuttun. HashMap'te ne olur?",a:["Eşit nesneyle ararsın, kayıt bulunmayabilir","Kod derlenmez","Map hash yerine otomatik olarak equals kullanır","Her put exception fırlatır"],e:"Kural: equals true ise hashCode'lar aynı olmalı. Tersi şart değildir; aynı hash farklı nesnelerde olabilir."},
{q:"HashMap'in varsayılan kapasitesi ve load factor'ü?",a:["16 ve 0.75","10 ve 0.5","32 ve 1.0","8 ve 0.75"],e:"16 × 0.75 = 12. Eleman sayısı bunu aşınca tablo ikiye katlanır ve kayıtlar yeniden dağıtılır."},
{q:"Ortadan sık okuma, sona ekleme yapıyorsun. ArrayList mi LinkedList mi?",a:["ArrayList: index erişimi O(1), cache dostu","LinkedList: ortadaki elemana erişim O(1), daha hızlı","LinkedList: daha az bellek kullanır","Fark etmez, ikisi de dizi tutar"],e:"LinkedList'te get(i) O(n)'dir ve her düğüm fazladan bellek harcar. Pratikte neredeyse hep ArrayList; kuyruk için ArrayDeque."},
{q:"Bu kod ne yapar?",c:`List<Integer> l = new ArrayList<>(List.of(1, 2, 3, 4));
for (Integer x : l) {
    if (x == 2) l.remove(x);
}`,a:["ConcurrentModificationException fırlatır","2'yi siler, sonra sorunsuz 3 ve 4 ile devam eder","Derlenmez","Sonsuz döngüye girer"],e:"Fail-fast iterator, liste dışarıdan değişince patlar. Doğrusu `l.removeIf(x -> x == 2)` veya `iterator.remove()`."},
{q:"Elemanları her zaman sıralı (sorted) tutan Map hangisi?",a:["TreeMap","LinkedHashMap","HashMap","ConcurrentHashMap"],e:"TreeMap red-black tree'dir, işlemler O(log n). LinkedHashMap ekleme sırasını korur, sıralama yapmaz."},
{q:"Comparable ile Comparator farkı?",a:["Comparable sınıfın doğal sırası, Comparator dışarıdan verilen sıra","Comparable dışarıdan verilen sıra, Comparator sınıfın doğal sırası","Comparable sadece sayılar içindir","Comparator tek sefer kullanılabilir"],e:"`compareTo` sınıfın içinde bir tanedir. Comparator'dan istediğin kadar yazarsın: `Comparator.comparing(Kisi::yas).reversed()`."},
{q:"Birçok thread aynı map'e yazıyor. Seçimin?",a:["ConcurrentHashMap","HashMap","TreeMap","LinkedHashMap"],e:"ConcurrentHashMap bucket düzeyinde kilitler ve CAS kullanır. Hashtable ve synchronizedMap tüm map'i kilitler."},
{q:"HashMap ve ConcurrentHashMap'te null key?",a:["HashMap bir tane kabul eder, Concurrent etmez","İkisi de kabul eder","İkisi de etmez","Concurrent bir tane kabul eder, HashMap etmez"],e:"Eşzamanlı ortamda get'in null dönmesi \"yok\" mu, \"değeri null\" mu belli olmazdı. Bu yüzden yasak."},
{q:"Bu kod ne yapar?",c:`List<String> l = Arrays.asList("a", "b");
l.set(0, "x");
l.add("c");`,a:["set çalışır, add UnsupportedOperationException fırlatır","İkisi de çalışır","set UnsupportedOperationException fırlatır, add'e hiç gelinmez","Derlenmez"],e:"Arrays.asList sabit boyutludur ve diziyi sarar. List.of ise tamamen immutable'dır: set de patlar."},
{q:"HashSet kopyaları nasıl engeller?",a:["Elemanı içteki HashMap'e key olarak koyar","Listeyi baştan sona tarar","Elemanları sıralı tutar ve komşusuna bakar","Sadece == ile karşılaştırır"],e:"HashSet aslında bir HashMap'tir. Bu yüzden equals ve hashCode'un doğru yazılması şart."},
{t:"bug",q:"map.get(k) aniden null dönmeye başladı. Hangi satır yüzünden?",c:`Map<Kisi, String> map = new HashMap<>();
Kisi k = new Kisi("Ali");   // hashCode ada göre
map.put(k, "VIP");
k.setAd("Veli");
System.out.println(map.get(k));`,n:3,e:"Key map'teyken hash'i değişti; artık başka bucket'ta aranıyor. Key'ler immutable olmalı: String ya da record gibi."},
{t:"bug",q:"Büyük sayılarda sıralama bozuluyor. Hatalı satır?",c:`List<Integer> l = getir();
l.sort((a, b) ->
    a - b
);
yazdir(l);`,n:2,e:"Çıkarma taşabilir (overflow): çok büyük eksi çok küçük negatife döner. `Integer.compare(a, b)` kullan."},
{t:"sort",q:"Sınıf hangi aileden?",b:["List","Set","Map"],i:[["ArrayList",0],["TreeMap",2],["HashSet",1],["LinkedHashMap",2],["CopyOnWriteArrayList",0],["TreeSet",1],["Hashtable",2],["Vector",0],["EnumMap",2],["LinkedHashSet",1]],e:"Tuzak bilgi: Map, Collection interface'ini genişletmez. List, Set ve Queue genişletir."},
{t:"order",q:"`map.put(k, v)` içeride ne yapar?",s:["key.hashCode() hesaplanır","Hash bitleri karıştırılır","Bucket indeksi bulunur","Bucket'ta equals ile aynı key aranır","Varsa değer güncellenir, yoksa düğüm eklenir","Eşik aşıldıysa tablo büyür"],e:"En çok sorulan sorulardan biri. İndeks `(n - 1) & hash` ile bulunur; kapasite bu yüzden 2'nin kuvvetidir."}
]},
{ k:"stream", ad:"Generics, lambda, stream", boss:"Lambda Lale", laf:"Sekiz kolum var, hepsi anonim!", son:"collect()... beni topladın.", renk:"#8f4b9b", soru:[
{q:"Functional interface ne demek?",a:["Tek soyut metodu olan interface","Hiç metodu olmayan interface","Sadece static metotlu interface","Generic tip alan interface"],e:"Default ve static metotları istediği kadar olabilir. Lambda, o tek soyut metodun gövdesidir. `@FunctionalInterface` derleyiciye kontrol ettirir."},
{q:"Ekrana ne yazar?",c:`Stream.of(1, 2, 3)
    .peek(System.out::print);`,a:["Hiçbir şey","123","1","321"],e:"Stream tembeldir (lazy). Terminal işlem (collect, forEach, count...) yoksa hat hiç çalışmaz."},
{q:"map ile flatMap farkı?",a:["flatMap iç içe stream'leri tek stream'e düzleştirir","map elemanları paralel, flatMap ise sırayla dönüştürür","flatMap sadece sayılarla çalışır","map eleman siler, flatMap ekler"],e:"Siparişlerden ürün listesi: `siparisler.stream().flatMap(s -> s.urunler().stream())`. map kullansan `Stream<List<Urun>>` türü bir şey kalırdı."},
{q:"Bu kod ne yapar?",c:`Stream<String> s = Stream.of("a", "b");
s.forEach(System.out::print);
s.forEach(System.out::print);`,a:["ab yazar, sonra IllegalStateException","abab yazar","ab yazar, ikinci satır sessiz geçer","Derlenmez"],e:"Stream tek kullanımlıktır. Terminal işlemden sonra tükenir, yenisini açman gerekir."},
{q:"orElse ile orElseGet farkı?",a:["orElse değeri hep hesaplar, orElseGet sadece boşsa","orElseGet değeri hep hesaplar, orElse sadece boşsa","orElse null dönemez","orElseGet exception fırlatır"],e:"`orElse(dbdenGetir())` Optional dolu olsa bile veritabanına gider. Pahalı işte orElseGet kullan."},
{q:"Optional'ı nerede kullanmak en uygunu?",a:["Sonucu olmayabilecek metotların dönüş tipi","Entity alanları","Metot parametreleri","Null olabilecek bütün alanlar ve parametreler"],e:"Optional \"sonuç olmayabilir\" demenin yoludur. Serializable değildir; alan ve parametre için tasarlanmadı."},
{q:"Bu kod neden derlenmez?",c:`int toplam = 0;
List.of(1, 2).forEach(x -> toplam += x);`,a:["Lambda'daki yerel değişken effectively final olmalı","forEach int kabul etmez","List.of immutable olduğu için forEach ile gezilemez","x'in tipi yazılmadığı için"],e:"Çözüm: `mapToInt(Integer::intValue).sum()`. Değişkeni AtomicInteger yapmak çalışır ama asıl fikir yan etkiden kaçmaktır."},
{q:"Type erasure ne demek?",a:["Generic tip bilgisi derlemeden sonra büyük ölçüde silinir","Kullanılmayan sınıflar silinir","Cast işlemi yasaklanır","Generic sınıfın her tip için ayrı bir .class kopyası üretilir"],e:"Bu yüzden `new T()` veya `x instanceof List<String>` gibi şeyler (x Object ise) çalışmaz; çalışma anında ikisi de sadece List'tir."},
{q:"PECS kuralına göre listeden sadece OKUYACAKSAN?",a:["List<? extends T>","List<? super T>","List<Object>","List<T[]>"],e:"Producer Extends, Consumer Super. Liste sana veri üretiyorsa extends, sen ona yazıyorsan super."},
{q:"`List<Object> l = new ArrayList<String>();` ne olur?",a:["Derlenmez","Çalışır","Uyarı verir ama çalışır","Çalışma anında patlar"],e:"Generics invariant'tır: String bir Object'tir ama List<String> bir List<Object> değildir. Diziler ise covariant'tır."},
{q:"Kişileri şehre göre gruplayan hangisi?",a:["collect(Collectors.groupingBy(Kisi::sehir))","sorted(Kisi::sehir).toList()","collect(Collectors.joining(Kisi::sehir))","reduce(Kisi::sehir)"],e:"Sonuç `Map<String, List<Kisi>>` olur. Sayı istersen ikinci parametreye `Collectors.counting()` ver."},
{q:"parallelStream ne zaman mantıklı?",a:["Çok veri, CPU ağırlıklı ve bağımsız işlemlerde","Her zaman, çünkü daha hızlıdır","Her elemanda veritabanına giden yavaş işlemlerde","10 elemanlık listelerde"],e:"Ortak ForkJoinPool'u kullanır; içinde blocking I/O yaparsan tüm uygulamayı yavaşlatabilirsin. Önce ölç."},
{t:"bug",q:"Kişiler id'ye göre map'leniyor, bazen patlıyor. Hangi satır?",c:`var map = siparisler.stream()
    .filter(s -> s.aktif())
    .collect(Collectors.toMap(
        s -> s.musteriId(),
        s -> s));`,n:2,e:"Aynı müşteride iki sipariş varsa toMap `IllegalStateException: Duplicate key` atar. Üçüncü parametre olarak birleştirme ver ya da groupingBy kullan."},
{t:"bug",q:"NoSuchElementException geliyor. Hangi satır?",c:`Optional<Kisi> k = repo.bul(id);
log("aranıyor");
String ad = k.get().ad();
return ad;`,n:2,e:"Boş Optional'da get() patlar. `k.map(Kisi::ad).orElse(\"misafir\")` ya da `orElseThrow(...)` yaz."},
{t:"sort",q:"Stream işlemi hangi türden?",b:["Ara işlem (lazy)","Terminal işlem"],i:[["filter",0],["collect",1],["map",0],["forEach",1],["sorted",0],["count",1],["distinct",0],["reduce",1],["flatMap",0],["anyMatch",1],["limit",0]],e:"Ara işlem yine Stream döner ve bekler. Terminal işlem hattı çalıştırır ve bitirir."},
{t:"order",q:"Aktif kişilerin adlarını alfabetik listele",s:["kisiler.stream()",".filter(Kisi::aktif)",".map(Kisi::ad)",".sorted()",".toList();"],e:"map'ten önce filter: ad'a çevirdikten sonra aktif bilgisi kaybolur. sorted() da burada String'leri sıralar."}
]},
{ k:"jvm", ad:"JVM, bellek ve GC", boss:"Çöpçü Cemal", laf:"Referansın yoksa seni toplarım!", son:"Stop... the... world...", renk:"#6b4a9e", soru:[
{q:"Yerel değişkenler ve nesneler nerede durur?",a:["Yerel değişkenler stack'te, nesneler heap'te","Yerel değişkenler heap'te, nesneler stack'te","İkisi de Metaspace'te","İkisi de stack'te"],e:"Stack'teki değişken, heap'teki nesnenin referansını tutar. Her thread'in kendi stack'i vardır, heap ortaktır."},
{q:"Bir nesne ne zaman GC'ye aday olur?",a:["GC root'lardan ulaşılamadığında","Değişkenine null atandığı an","Referans sayacı sıfırlandığında","Bulunduğu metot bittiğinde mutlaka"],e:"Java referans saymaz, erişilebilirliğe bakar. Bu yüzden birbirini gösteren iki yetim nesne de toplanır."},
{q:"`System.gc()` ne yapar?",a:["GC için bir rica gönderir, garanti yok","GC'yi anında ve zorla çalıştırır, bitene kadar bekler","Tüm heap'i boşaltır","GC'yi kapatır"],e:"JVM isteği görmezden gelebilir. Production kodunda çağırmak genellikle kötü işarettir."},
{q:"Java 9'dan beri sunucularda varsayılan GC?",a:["G1","Serial","Parallel","CMS"],e:"G1 heap'i bölgelere (region) ayırır ve hedef duraklama süresine çalışır. ZGC çok düşük duraklama içindir. CMS Java 14'te kaldırıldı."},
{q:"GC varken memory leak olur mu?",a:["Evet, gereksiz nesneye referans tutulursa","Hayır, GC kullanılmayan her nesneyi bulur","Sadece native kodda olur","Sadece finalize kullanılırsa"],e:"Klasik suçlular: büyüyen static koleksiyonlar, sınırsız cache, kaldırılmayan listener'lar, temizlenmeyen ThreadLocal."},
{q:"StackOverflowError'ın en yaygın sebebi?",a:["Sonu gelmeyen recursion","Çok büyük bir ArrayList","Çok fazla sınıf yüklenmesi","Kapatılmayan dosyalar"],e:"Her çağrı stack'e bir frame koyar. Heap dolarsa hata OutOfMemoryError: Java heap space olur."},
{q:"Metaspace'te ne tutulur?",a:["Sınıf meta verileri","Yerel değişkenler","Yeni oluşturulan nesneler","String literal'leri"],e:"Java 8'de PermGen'in yerini aldı ve native bellekte durur. String pool ise heap'tedir."},
{q:"Generational GC hangi gözleme dayanır?",a:["Nesnelerin çoğu genç yaşta ölür","Büyük nesneler hızlı ölür","Eski nesneler daha küçüktür","Her nesne eşit süre yaşar"],e:"Bu yüzden Young bölge sık ve ucuz (minor GC), Old bölge seyrek temizlenir."},
{q:"\"Stop-the-world\" ne demek?",a:["GC sırasında uygulama thread'lerinin durması","JVM'in kapanması","Bütün thread'lerin birbirini bekleyip deadlock'a girmesi","İşletim sisteminin yeniden başlaması"],e:"Uzun duraklama = kullanıcıya gecikme. ZGC ve Shenandoah işin çoğunu uygulama çalışırken yapar."},
{q:"JIT compiler ne iş yapar?",a:["Sık çalışan bytecode'u makine koduna derler","Java kaynak kodunu bytecode'a derler, .class üretir","Kullanılmayan nesneleri siler","Sınıfları diskten okur"],e:"Bu yüzden Java uygulaması ısındıkça hızlanır. .java'dan bytecode'a çeviren javac'tır."},
{q:"-Xms ve -Xmx neyi ayarlar?",a:["Heap'in başlangıç ve en büyük boyutu","Stack'in en küçük ve en büyük boyutu","Metaspace boyutu","Thread sayısı"],e:"Thread stack boyutu -Xss'tir. Container'da -XX:MaxRAMPercentage da kullanışlıdır."},
{q:"WeakReference ne işe yarar?",a:["GC'nin nesneyi toplamasını engellemez","Nesneyi doğrudan Old bölgeye taşır","Nesneyi thread-safe yapar","Nesneyi diske yazar"],e:"Sadece weak referansı kalan nesne toplanabilir. SoftReference bellek sıkışınca bırakılır. WeakHashMap bu fikri key'lerde kullanır."},
{t:"bug",q:"Heap günlerdir şişiyor. Sızıntı hangi satırda başlıyor?",c:`class Oturumlar {
    private static final Map<String, byte[]> CACHE = new HashMap<>();
    void giris(String id) {
        byte[] veri = yukle(id);
        CACHE.put(id, veri);
    }
}`,n:4,e:"Static map'e sürekli ekleniyor, hiç silinmiyor. Sınırlı ve süreli cache (örneğin Caffeine) kullan. Teşhis: heap dump + MAT."},
{t:"bug",q:"StackOverflowError! Hangi satır?",c:`int faktoriyel(int n) {
    int alt = n - 1;
    return n * faktoriyel(alt);
}`,n:2,e:"Durma koşulu yok: `if (n <= 1) return 1;` eksik. Her çağrı stack'e yeni frame koyar."},
{t:"sort",q:"Bu nerede yaşar?",b:["Stack","Heap","Metaspace"],i:[["new Kisi()",1],["Yerel int değişken",0],["Sınıf tanımı",2],["String pool",1],["Metot çağrı frame'i",0],["Dizi içeriği",1],["Metot bytecode'u",2],["Yerel referans değişkeni",0],["Instance alanı",1]],e:"Instance alanı primitive bile olsa nesnesiyle birlikte heap'tedir. Mülakatçıların sevdiği tuzak budur."},
{t:"order",q:"Bir nesnenin hayatı (klasik generational GC)",s:["Eden'da doğar","Minor GC'den sağ çıkar","Survivor alanına taşınır","Yaşı her GC'de artar","Eşiği geçince Old bölgeye terfi eder","Ulaşılamaz olunca Old temizliğinde toplanır"],e:"Çoğu nesne Eden'dan hiç çıkmaz. Old'a çok nesne sızıyorsa pahalı GC'ler artar."}
]},
{ k:"thread", ad:"Multithreading", boss:"Deadlock Deniz", laf:"Sen beni bekle, ben seni. Sonsuza kadar.", son:"Kilidi... bıraktım...", renk:"#4d4fa3", soru:[
{q:"`t.run()` ile `t.start()` farkı?",a:["start yeni thread açar, run aynı thread'de çalışır","run yeni thread açar, start aynı thread'de çalışır","İkisi de yeni thread açar","run iki kez, start sınırsız çağrılabilir"],e:"run() sıradan metot çağrısıdır. Aynı thread'e ikinci kez start() dersen IllegalThreadStateException alırsın."},
{q:"İki thread `sayac++` yapıyor, sonuç eksik çıkıyor. Neden?",a:["++ atomik değil: oku, artır, yaz","int thread'ler arasında paylaşılamaz","JVM ikinci thread'i iptal eder","Thread'ler farklı heap kullanır"],e:"Buna race condition denir. Çözümler: AtomicInteger, synchronized, Lock ya da yoğun yazmada LongAdder."},
{q:"`volatile` neyi garanti eder?",a:["Görünürlüğü ve sıralamayı, ama atomik ++ sağlamaz","Okuma, artırma ve yazmanın tek atomik adım olmasını","Sadece tek thread'in erişmesini","Değişkenin hiç değişmemesini"],e:"Bir thread'in yazdığını diğerleri görür (happens-before). `volatile boolean calis` bayrağı için idealdir, sayaç için değil."},
{q:"`wait()` ile `Thread.sleep()` farkı?",a:["wait kilidi bırakır, sleep bırakmaz","sleep kilidi bırakır, wait bırakmaz","İkisi de kilidi bırakır","İkisi de sadece main thread'de çalışır"],e:"wait, synchronized blok içinde çağrılır ve notify ile uyanır. Koşulu hep while içinde kontrol et (spurious wakeup)."},
{q:"Deadlock'u önlemenin en pratik yolu?",a:["Kilitleri her yerde aynı sırayla almak","Daha çok thread açmak","Paylaşılan her değişkeni volatile yapmak","Thread priority yükseltmek"],e:"tryLock ile zaman aşımı da işe yarar. Teşhis için `jstack` ile thread dump al, deadlock'u kendisi yazar."},
{q:"Neden `new Thread()` yerine ExecutorService?",a:["Thread'leri tekrar kullanır, sayıyı ve kuyruğu yönetir","Race condition'ları kendisi çözer","Ortak veriyi korur, synchronized yazmaya gerek bırakmaz","synchronized gereksiz hale gelir"],e:"Platform thread pahalıdır, sınırsız açmak uygulamayı devirir. Havuz ortak veriyi korumaz; o hâlâ senin işin."},
{q:"Runnable ile Callable farkı?",a:["Callable değer döner ve checked exception atabilir","Runnable değer döner, Callable ise sadece exception atar","Callable sadece virtual thread'de çalışır","Runnable senkron, Callable asenkrondur"],e:"submit(callable) sana Future verir; future.get() sonucu bekler."},
{q:"CompletableFuture'ın Future'a göre artısı?",a:["Adımları bloklamadan zincirleyip birleştirebilirsin","get() çağrısı bloklamaz, sonuç hazır değilse null döner","Exception fırlatmasını engeller","Thread kullanmadan çalışır"],e:"thenApply, thenCompose, thenCombine, exceptionally. Örnek: iki API'yi paralel çağır, sonucu thenCombine ile birleştir."},
{q:"`synchronized` instance metot neyi kilitler?",a:["this nesnesini","Class nesnesini","Sadece o metodu","Tüm heap'i"],e:"static synchronized ise Class nesnesini kilitler. Yani ikisi birbirini beklemez: klasik tuzak."},
{q:"ReentrantLock'un synchronized'a göre artısı?",a:["tryLock, zaman aşımı ve adil sıra sunar","Metot bitince kilidi otomatik bırakır","Hiçbir zaman beklemez","Deadlock'u imkânsız kılar"],e:"Bedeli: unlock'u finally içinde sen çağırmalısın."},
{q:"CountDownLatch ile CyclicBarrier farkı?",a:["Latch tek kullanımlık, Barrier yeniden kullanılabilir","Barrier tek kullanımlık, Latch yeniden kullanılabilir","Latch sadece 2 thread destekler","Aynı sınıfın iki adıdır"],e:"Latch: \"5 servis hazır olunca başla\". Barrier: \"herkes bu noktaya gelince hep birlikte devam\"."},
{q:"Thread havuzunda ThreadLocal kullandın, remove yapmadın. Risk?",a:["Veri sonraki isteğe sızar ve bellek birikir","Thread hemen ölür","Kod derlenmez","Değer o anda çalışan diğer thread'lere de görünür"],e:"Havuz thread'leri tekrar kullanılır. Bir kullanıcının verisi diğerine görünebilir. finally içinde remove() çağır."},
{t:"bug",q:"Exception olunca herkes sonsuza dek bekliyor. Hangi satır yanlış yerde?",c:`lock.lock();
try {
    kasa.guncelle();
    lock.unlock();
} catch (KasaException e) {
    log(e);
}`,n:3,e:"guncelle() patlarsa unlock hiç çalışmaz. unlock her zaman finally bloğunda olmalı."},
{t:"bug",q:"Double-checked locking singleton. Eksik olan satır?",c:`class Tek {
    private static Tek ornek;
    static Tek al() {
        if (ornek == null) {
            synchronized (Tek.class) {
                if (ornek == null) ornek = new Tek();
            }
        }
        return ornek;
    }
}`,n:1,e:"Alan `volatile` olmalı; yoksa başka thread yarım kurulmuş nesneyi görebilir. En temiz çözüm: enum singleton."},
{t:"sort",q:"Kod thread-safe mi?",b:["Thread-safe","Değil"],i:[["ConcurrentHashMap",0],["ArrayList",1],["AtomicInteger",0],["HashMap",1],["String",0],["StringBuilder",1],["SimpleDateFormat",1],["StringBuffer",0],["BlockingQueue uygulamaları",0],["LocalDate",0]],e:"Immutable nesneler (String, LocalDate) bedavadan thread-safe'tir. SimpleDateFormat meşhur tuzaktır, yerine DateTimeFormatter."},
{t:"order",q:"Deadlock nasıl doğar?",s:["T1, A kilidini alır","T2, B kilidini alır","T1, B kilidini ister ve bekler","T2, A kilidini ister ve bekler","İkisi de sonsuza kadar bekler"],e:"Döngüsel bekleme. İki thread de önce A sonra B alsaydı bu döngü hiç oluşmazdı."}
]},
{ k:"modern", ad:"Modern Java (8'den 25'e)", boss:"Record Rıza", laf:"Hâlâ getter mı yazıyorsun, ihtiyar?", son:"Plak... takıldı... takıldı...", renk:"#2f6d9c", soru:[
{q:"`record Nokta(int x, int y) {}` sana ne verir?",a:["Constructor, x() ve y(), equals, hashCode, toString","Constructor, getX() ve setX(), equals, hashCode, toString","Sadece constructor","Serileştirme ve veritabanı eşlemesi"],e:"Record'lar final'dır, alanları değişmez. DTO ve map key'i için biçilmiş kaftan."},
{q:"Record ile hangisi YAPILAMAZ?",a:["Başka sınıftan extends etmek","Interface uygulamak","Constructor'da doğrulama yapmak","Static metot eklemek"],e:"Record gizlice java.lang.Record'dan türer. Ek instance alan da tanımlayamazsın."},
{q:"Sealed class ne sağlar?",a:["Kimlerin alt sınıf olabileceğini sınırlar","Sınıftan doğrudan nesne üretmeyi yasaklar","Alanları şifreler","Sınıfı thread-safe yapar"],e:"`sealed interface Sekil permits Daire, Kare {}`. switch tüm tipleri kapsıyorsa default gerekmez; yeni tip eklenince derleyici seni uyarır."},
{q:"Virtual thread'ler hangi iş için parlar?",a:["Çok sayıda, çoğu bekleyen I/O işi","Ağır matematik hesabı","GPU işlemleri","Çekirdekleri dolduran görüntü işleme"],e:"Java 21 ile kalıcı oldu. Beklerken taşıyıcı thread'i bırakır. CPU işini hızlandırmaz, orada çekirdek sayısı belirleyicidir."},
{q:"Virtual thread'leri nasıl kullanmalısın?",a:["Her iş için yeni bir tane aç, havuzlama","Pahalı oldukları için sabit havuzda tut","Sadece synchronized içinde aç","Uygulama başına bir tane aç"],e:"`Executors.newVirtualThreadPerTaskExecutor()`. Kaynağı sınırlamak için Semaphore kullan. Java 21-23'te synchronized içinde bloklama pinning yapar, 24 bunu büyük ölçüde çözdü."},
{q:"`var` hakkında doğru olan?",a:["Tip derleme anında belli olur, sonra değişmez","Java'yı dinamik tipli yapar","Alan ve parametre tipi olarak kullanılabilir","null ile başlatılabilir"],e:"Java 10. Sadece başlangıç değeri olan yerel değişkenlerde (lambda parametresi istisnası Java 11'de geldi)."},
{q:"Ekrana ne yazar?",c:`Object o = "kahve";
if (o instanceof String s && s.length() > 3)
    System.out.println(s.toUpperCase());`,a:["KAHVE","kahve","Derlenmez, cast eksik","ClassCastException"],e:"Pattern matching for instanceof (Java 16): kontrol ve cast tek adımda."},
{q:"Yeni `switch` ifadesinin (->) eski switch'ten farkı?",a:["Fall-through yok ve değer dönebilir","Sadece int ve enum değerleriyle çalışır","break yazmak zorunlu","default her zaman yasak"],e:"`int g = switch (gun) { case PZT -> 1; default -> 0; };` Java 14. Java 21'de tip ve record pattern'leri de geldi."},
{q:"Default metotlar Java 8'de neden eklendi?",a:["Interface'e metot eklerken eski uygulamaları kırmamak için","Abstract class'ı kaldırmak için","Interface'lerin de state ve constructor sahibi olabilmesi için","Lambda'ları hızlandırmak için"],e:"Collection'a `stream()` böyle eklendi. Yoksa dünyadaki tüm Collection uygulamaları derlenmezdi."},
{q:"`java.util.Date` yerine neden `java.time`?",a:["Immutable, thread-safe ve anlaşılır","Daha eski sistemlerde de çalışır","Sadece UTC destekler","Veritabanına yazılamaz"],e:"LocalDate tarih, Instant zaman noktası, ZonedDateTime bölgeli zaman. Kayıtlarda Instant sakla, gösterirken bölgeye çevir."},
{q:"Text block nasıl yazılır?",a:["Üç çift tırnak arasında","Üç tek tırnak arasında","Ters tırnak arasında","@Text annotation'ı ile"],e:"Java 15. JSON ve SQL'i kaçış karakteri olmadan yazarsın."},
{q:"Hangisi LTS sürümlerin doğru listesi?",a:["8, 11, 17, 21, 25","8, 10, 14, 18, 22","9, 12, 16, 20, 24","7, 9, 13, 19, 23"],e:"LTS'ler Java 17'den beri iki yılda bir geliyor. \"Hangi sürümü kullandın, neden?\" sorusuna hazır ol."},
{t:"bug",q:"Derlenmeyen satır?",c:`record Kisi(String ad, int yas) {}
var k = new Kisi("Ada", 30);
System.out.println(k.ad());
k.yas = 31;`,n:3,e:"Record alanları private final'dır. Değişiklik için yeni nesne: `new Kisi(k.ad(), 31)`."},
{t:"bug",q:"Record \"immutable\" diye güvendik ama içi değişti. Hangi satır değiştirdi?",c:`record Takim(List<String> uyeler) {}
var liste = new ArrayList<>(List.of("Ada"));
var t = new Takim(liste);
liste.add("Can");
System.out.println(t.uyeler());`,n:3,e:"Record yüzeysel (shallow) immutable'dır. Constructor'da `uyeler = List.copyOf(uyeler);` yap."},
{t:"sort",q:"Özellik hangi sürümde kalıcı oldu?",b:["Java 8","9 ile 17 arası","Java 21"],i:[["Lambda",0],["Record",1],["Virtual thread",2],["Stream API",0],["var",1],["switch'te tip pattern'i",2],["Optional",0],["Sealed class",1],["Sequenced Collections",2],["Text block",1]],e:"Sürüm hikâyesi anlatmak mülakatta güven verir: 8 fonksiyonel, 17 record ve sealed, 21 virtual thread."},
{t:"order",q:"Özellikleri çıkış sırasına diz",s:["Lambda ve Stream (8)","Modül sistemi (9)","var (10)","Text block (15)","Record (16)","Sealed class (17)","Virtual thread (21)"],e:"Parantezdekiler kalıcı oldukları sürümler. Çoğu daha önce preview olarak denendi."}
]},
{ k:"spring", ad:"Spring Boot", boss:"Bean Bahar", laf:"Ben container'ın gözde bean'iyim!", son:"@PreDestroy... çağrıldı...", renk:"#23756f", soru:[
{q:"Dependency Injection'ı bir cümleyle anlat",a:["Nesne bağımlılığını kendi üretmez, dışarıdan alır","Her sınıf kendi bağımlılığını new ile üretir","Kütüphaneleri Maven otomatik olarak projeye indirir","Sınıflar birbirini static çağırır"],e:"Kontrolün container'a geçmesi IoC'dir, DI bunun uygulanma şeklidir. Kazancın: gevşek bağ ve kolay test."},
{q:"Hangi injection türü öneriliyor?",a:["Constructor injection","Field injection (@Autowired alan)","Setter injection","Static injection"],e:"Alanlar final olabilir, eksik bağımlılık açılışta patlar, testte Spring'e gerek kalmaz. Tek constructor varsa @Autowired bile gerekmez."},
{q:"Spring bean'inin varsayılan scope'u?",a:["singleton","prototype","request","session"],e:"Container başına tek nesne. Bu yüzden bean'de değişken state tutma: tüm istekler aynı nesneyi paylaşır."},
{q:"@SpringBootApplication hangi üçünü birleştirir?",a:["@Configuration, @EnableAutoConfiguration, @ComponentScan","@Controller, @Service, @Repository","@Bean, @Autowired, @Value","@Configuration, @EnableWebMvc, @EnableTransactionManagement"],e:"(Tam adı @SpringBootConfiguration'dır, o da bir @Configuration'dır.) Tarama ana sınıfın paketinden aşağı iner."},
{q:"Auto-configuration nasıl karar verir?",a:["Classpath, mevcut bean'ler ve property'lere bakar","Her kütüphaneyi koşulsuz açar","main metodunda yazdığın bean listesini sırayla okur","Annotation'ları rastgele dener"],e:"@ConditionalOnClass, @ConditionalOnMissingBean gibi koşullar. Kendi bean'ini yazarsan genelde otomatik olan geri çekilir."},
{q:"@Controller ile @RestController farkı?",a:["@RestController, @ResponseBody'yi de içerir","@RestController sadece GET isteklerini destekler","@Controller daha hızlıdır","@Controller JSON dönemez"],e:"@Controller varsayılan olarak view adı döner, @RestController dönüşü gövdeye (JSON) yazar."},
{q:"@Transactional varsayılan olarak ne zaman rollback yapar?",a:["RuntimeException ve Error'da","Her exception'da","Sadece SQLException'da","Hiçbir zaman, elle yapılır"],e:"Checked exception'da commit eder! İstersen `rollbackFor = Exception.class` ver."},
{q:"@Component, @Service, @Repository farkı?",a:["Hepsi bean; @Repository ayrıca DB hatalarını çevirir","@Service her public metotta otomatik transaction açar","@Component singleton, diğerleri prototype olur","Hiçbiri taranmaz, elle eklenir"],e:"@Service sadece niyeti anlatır. @Repository, veri katmanı hatalarını DataAccessException'a çevirir."},
{q:"Aynı interface'ten iki bean var, Spring şaşırdı. Çözüm?",a:["@Primary veya @Qualifier","@Lazy veya @DependsOn","@Scope(\"singleton\")","@Value"],e:"@Primary varsayılanı seçer, @Qualifier ismen ister. Hiçbiri yoksa NoUniqueBeanDefinitionException gelir."},
{q:"Tüm controller'ların hatalarını tek yerden yönetmek için?",a:["@RestControllerAdvice + @ExceptionHandler","Her metoda try-catch","@Transactional","@ControllerAdvice + @InitBinder"],e:"Tutarlı hata cevabı için ProblemDetail (Spring 6) dönebilirsin."},
{q:"Dev ve prod için farklı ayar nasıl yönetilir?",a:["Profile: application-prod.yml + spring.profiles.active","Koda if (ortam.equals(\"prod\")) koşulları yazarak","İki ayrı repo tutarak","Her deploy'da kodu değiştirerek"],e:"Şifreler repoya girmez: environment variable veya secret manager'dan gelir."},
{q:"@SpringBootTest ile @WebMvcTest farkı?",a:["İlki tüm context'i, ikincisi sadece web katmanını kurar","İlki sadece web'i, ikincisi hepsini kurar","İlki sadece JUnit ile, ikincisi sadece Mockito ile çalışır","İkincisi veritabanını test eder"],e:"Dilim testleri hızlıdır. @DataJpaTest de JPA dilimidir. Saf iş mantığını ise Spring'siz JUnit + Mockito ile test et."},
{t:"bug",q:"Transaction hiç açılmıyor! Sorun hangi satırda?",c:`@Service class SiparisServisi {
    public void hepsiniIsle(List<Siparis> l) {
        l.forEach(s -> this.isle(s));
    }
    @Transactional
    public void isle(Siparis s) { repo.save(s); }
}`,n:2,e:"Self-invocation: this üzerinden çağrı proxy'yi atlar, @Transactional çalışmaz. Metodu başka bean'e taşı. Çok sevilen bir mid-level sorusu."},
{t:"bug",q:"Kullanıcılar birbirinin sepetini görüyor. Hangi satır?",c:`@Service
class SepetServisi {
    private final UrunRepo repo;
    private List<Urun> sepet = new ArrayList<>();
    SepetServisi(UrunRepo repo) { this.repo = repo; }
}`,n:3,e:"Bean singleton'dır: tek liste herkese ortak. State'i veritabanında, cache'te ya da session'da tut."},
{t:"sort",q:"Annotation hangi işe yarar?",b:["Web katmanı","Bean tanımı","Veri / JPA"],i:[["@GetMapping",0],["@Service",1],["@Entity",2],["@RequestBody",0],["@Bean",1],["@OneToMany",2],["@PathVariable",0],["@Configuration",1],["@Id",2],["@RequestParam",0]],e:"/users/5 için @PathVariable, /users?sayfa=2 için @RequestParam, gövdedeki JSON için @RequestBody."},
{t:"order",q:"Bean'in yaşam döngüsü",s:["Constructor çağrılır","Setter ve alan bağımlılıkları verilir","@PostConstruct çalışır","Bean kullanıma hazırdır","Uygulama kapanırken @PreDestroy çalışır"],e:"Constructor içinde @Autowired alanlar henüz null'dır. Başlangıç işlerini @PostConstruct'ta yap."}
]},
{ k:"veri", ad:"JPA, SQL, REST ve pattern'ler", boss:"N+1 Necla", laf:"Bir sorgu mu attın? Ben yüz tane daha atarım!", son:"JOIN FETCH... tek vuruşta...", renk:"#1d5a52", soru:[
{q:"N+1 problemi ne?",a:["1 liste sorgusu + her kayıt için ayrı ilişki sorgusu","Tabloya fazladan bir kolon eklenmesi","Her sayfa isteğinde aynı sorgunun bir kez fazla çalışması","Index sayısının tablo sayısını aşması"],e:"100 sipariş için 101 sorgu. Çözümler: JOIN FETCH, @EntityGraph, batch size, DTO projection. Teşhis: SQL logunu aç."},
{q:"JPA'de varsayılan fetch tipi?",a:["@OneToMany LAZY, @ManyToOne EAGER","@OneToMany EAGER, @ManyToOne LAZY","Hepsi LAZY","Hepsi EAGER"],e:"\"ToOne\" EAGER, \"ToMany\" LAZY. Pratikte ToOne'ları da LAZY yapmak önerilir."},
{q:"LazyInitializationException neden olur?",a:["Session kapandıktan sonra lazy ilişkiye erişilirse","Tabloda primary key yoksa","Sorgu çok yavaşsa","Lazy ilişki aynı transaction içinde iki kez okunursa"],e:"İhtiyacın olanı transaction içinde JOIN FETCH ile çek veya DTO'ya çevir. Her yeri EAGER yapmak çözüm değildir."},
{q:"ACID'deki I ne demek?",a:["Isolation: eşzamanlı transaction'lar birbirini bozmaz","Index: sorgular hızlı çalışır","Integrity: her satır geçerli bir foreign key'e bağlı olur","Idempotency: tekrar aynı sonucu verir"],e:"Atomicity, Consistency, Isolation, Durability. Isolation seviyeleri dirty read, non-repeatable read ve phantom read'e karşı korur."},
{q:"Optimistic locking JPA'de nasıl yapılır?",a:["@Version alanıyla","@Lock olmadan yapılamaz","synchronized metotla","Tabloyu kilitleyerek"],e:"Güncellerken sürüm değişmişse OptimisticLockException gelir. Çakışma nadirse idealdir, sıksa pessimistic lock (SELECT ... FOR UPDATE)."},
{q:"Index neyi hızlandırır, neyi yavaşlatır?",a:["Okumayı hızlandırır, yazmayı yavaşlatır","Yazmayı hızlandırır, okumayı yavaşlatır","İkisini de hızlandırır","Sadece diski küçültür"],e:"Her INSERT ve UPDATE index'i de günceller. Sorgunun index kullanıp kullanmadığını EXPLAIN ile gör."},
{q:"WHERE ile HAVING farkı?",a:["WHERE satırları, HAVING grupları filtreler","HAVING satırları, WHERE grupları filtreler","HAVING sadece JOIN'de kullanılır","Fark yoktur"],e:"`GROUP BY sehir HAVING COUNT(*) > 5`. WHERE gruplamadan önce, HAVING sonra çalışır."},
{q:"INNER JOIN ile LEFT JOIN farkı?",a:["LEFT, eşleşmeyen sol satırları da null'larla getirir","INNER, eşleşmeyen satırları iki taraftan da getirir","LEFT sadece ilk satırı getirir","INNER daha çok satır getirir"],e:"\"Hiç sipariş vermemiş müşteriler\" = LEFT JOIN + WHERE siparis.id IS NULL. Bu soru canlı kodlamada çok çıkar."},
{q:"PreparedStatement neden önemli?",a:["Parametreyi ayırır, SQL injection'ı önler","Sorguyu şifreler","Transaction'ı otomatik açar","Veritabanı bağlantısını gereksiz kılar"],e:"String birleştirerek sorgu yazma. JPQL'de de `:ad` gibi parametre kullan."},
{q:"Yeni kayıt başarıyla oluşturuldu. En uygun HTTP kodu?",a:["201 Created","200 OK","204 No Content","302 Found"],e:"Location başlığıyla yeni kaynağın adresini de ver. 400 hatalı istek, 401 kimlik yok, 403 yetki yok, 404 yok, 409 çakışma."},
{q:"Hangi HTTP metodu idempotent DEĞİL?",a:["POST","PUT","DELETE","GET"],e:"PUT'u 5 kez atsan sonuç aynıdır, POST 5 kayıt açabilir. Ödemelerde Idempotency-Key bu yüzden var."},
{q:"Çalışma anında algoritma değiştiriyorsun (kargo hesabı: hızlı, ucuz). Hangi pattern?",a:["Strategy","Singleton","Observer","Adapter"],e:"Spring'de çok doğal: her strateji bir bean, `Map<String, KargoStratejisi>` ile enjekte et ve seç."},
{t:"bug",q:"Güvenlik ekibi kapıda! Hangi satır?",c:`String ad = request.getParameter("ad");
String sql = "SELECT * FROM kisi WHERE ad = '" + ad + "'";
Statement st = con.createStatement();
ResultSet rs = st.executeQuery(sql);`,n:1,e:"SQL injection. `WHERE ad = ?` yazıp PreparedStatement ile setString kullan."},
{t:"bug",q:"Sayfa 101 sorgu atıyor (ilişki LAZY). Hangi satır tetikliyor?",c:`List<Siparis> l = repo.findAll();
for (Siparis s : l) {
    int adet = s.getUrunler().size();
    yaz(s.getId(), adet);
}`,n:2,e:"Her turda ürünler için ayrı sorgu gider. Repo'ya `JOIN FETCH s.urunler` içeren bir sorgu yaz."},
{t:"sort",q:"Pattern hangi aileden?",b:["Oluşturucu","Yapısal","Davranışsal"],i:[["Singleton",0],["Adapter",1],["Observer",2],["Builder",0],["Decorator",1],["Strategy",2],["Factory Method",0],["Proxy",1],["Template Method",2],["Facade",1]],e:"Java'dan örnek ver: BufferedReader = Decorator, StringBuilder = Builder benzeri, Spring AOP = Proxy, JdbcTemplate = Template."},
{t:"order",q:"SQL'in mantıksal çalışma sırası",s:["FROM ve JOIN","WHERE","GROUP BY","HAVING","SELECT","ORDER BY","LIMIT"],e:"SELECT'te verdiğin alias'ı WHERE'de kullanamamanın sebebi budur: WHERE daha önce çalışır."}
]},
{ k:"canli", ad:"Canlı kodlama ve SQL", boss:"Ada Palindrom", laf:"Adımı tersten oku. Yine ben!", son:"Adil bir yenilgi... yani lida.", renk:"#a8433f", soru:[
{q:"Klasik live coding: cümlede kaç tane \"not\" var? Ekrana ne yazar?",c:`String s = "This is not not";
int adet = 0, i = 0;
while ((i = s.indexOf("not", i)) != -1) {
    adet++;
    i += 3;
}
System.out.println(adet);`,a:["2","1","3","Sonsuz döngüye girer"],e:"indexOf bulamayınca -1 döner. `i += 3` olmasaydı hep aynı \"not\"u bulur, sonsuz döngüye girerdi."},
{q:"\"nothing is not easy\" içinde yalnızca KELİME olarak \"not\" sayılacak. Hangisi doğru?",a:["split ile kelimelere böl, equals ile say","indexOf ile \"not\" geçen her yeri say","contains(\"not\") true dönerse 1 yaz, bitir","Harfleri say, n, o ve t'nin en küçüğünü al"],e:"indexOf, \"nothing\" içindeki not'u da sayar. Kodlamaya başlamadan sor: \"Kelime mi, alt metin mi? Büyük küçük harf önemli mi?\" Bu soru artı puan getirir."},
{q:"İki metin anagram mı? İkisini sıralayıp karşılaştırdın. Zaman karmaşıklığı?",a:["O(n log n)","O(n)","O(n²)","O(log n)"],e:"Maliyeti sıralama belirler. Harfleri `int[26]` ya da Map ile sayarsan O(n) olur. Mülakatçının \"optimize et\" derken beklediği cevap budur."},
{q:"Palindrome'u iki ucundan ortaya gelen iki index ile kontrol ettin. Maliyet?",a:["O(n) zaman, O(1) ek bellek","O(n) zaman, O(n) ek bellek","O(n²) zaman, O(1) ek bellek","O(log n) zaman, O(1) ek bellek"],e:"StringBuilder.reverse() de O(n) zamandır ama metnin kopyası için O(n) bellek ister."},
{q:"Bu kodun zaman karmaşıklığı ne?",c:`for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        if (a[i] == a[j]) return true;
return false;`,a:["O(n²)","O(n)","O(n log n)","O(2n)"],e:"Yaklaşık n²/2 karşılaştırma yapar, sabit çarpan atılır. En kötü durum: hiç kopya olmaması."},
{q:"Aynı kopya arama kodunu nasıl optimize edersin?",a:["Gezerken HashSet'e ekle, add false dönerse kopya var","İçteki döngüyü ayrı bir metoda taşı","Diziyi LinkedList'e çevirip contains ile ara","İki döngüyü de parallelStream ile aynı anda çalıştır"],e:"O(n) zamana iner, karşılığında O(n) bellek harcarsın. Bu takası (trade-off) sesli söyle."},
{q:"Bu döngünün zaman karmaşıklığı ne?",c:`for (int i = 1; i < n; i *= 2)
    System.out.println(i);`,a:["O(log n)","O(n)","O(n/2)","O(n²)"],e:"i her turda ikiye katlanıyor: 1 milyon için yaklaşık 20 tur. Binary search de aynı mantıkla O(log n)'dir."},
{q:"4 thread aynı sayacı artırıyor, hepsi join edildi. Ne yazar?",c:`static int sayac = 0;
// 4 thread'in her biri:
for (int i = 0; i < 1000; i++) sayac++;
// hepsi bitince:
System.out.println(sayac);`,a:["En fazla 4000, sonuç değişebilir","Her zaman tam 4000","Her zaman 1000","4000'den büyük de çıkabilir, değişir"],e:"`sayac++` oku, artır, yaz adımlarıdır; thread'ler birbirinin artışını ezebilir. Buna race condition denir."},
{q:"4 thread'li sayacı düzeltmenin en uygun yolu?",a:["AtomicInteger ve incrementAndGet()","Alanı volatile yapmak","Her artıştan sonra Thread.sleep(1)","Thread sayısını 2'ye düşürmek"],e:"volatile görünürlük sağlar ama ++ yine atomik olmaz. synchronized da doğru çalışır. Çok yoğun yazmada LongAdder daha hızlıdır."},
{q:"Bu kod sonunda hangi hatayı verir?",c:`List<byte[]> l = new ArrayList<>();
while (true) {
    l.add(new byte[1024 * 1024]);
}`,a:["OutOfMemoryError","StackOverflowError","ConcurrentModificationException","ArrayIndexOutOfBoundsException"],e:"Liste her diziye referans tuttuğu için GC hiçbirini toplayamaz. StackOverflowError ise genelde bitmeyen recursion'dan gelir."},
{q:"En çok EFT yapan ilk 5 isteniyor. 5. sırada eşitlik varsa hepsi gelsin. Hangisi?",a:["RANK() OVER (...) ile sıra <= 5","ORDER BY ... LIMIT 5","ROW_NUMBER() OVER (...) ile sıra <= 5","SELECT DISTINCT ... LIMIT 5"],e:"LIMIT ve ROW_NUMBER eşitlerden birini rastgele eler. RANK eşitlere aynı sırayı verir."},
{t:"bug",q:"Anagram kontrolü hep false dönüyor. Hatalı satır?",c:`static boolean anagram(String a, String b) {
    char[] x = a.toCharArray(), y = b.toCharArray();
    Arrays.sort(x);
    Arrays.sort(y);
    return x.equals(y);
}`,n:4,e:"Dizilerde equals referans karşılaştırır. Doğrusu `Arrays.equals(x, y)`."},
{t:"bug",q:"\"kabak\" bile palindrome çıkmıyor! Hatalı satır?",c:`static boolean palindrom(String s) {
    var ters = new StringBuilder(s).reverse();
    return ters.equals(s);
}`,n:2,e:"StringBuilder, equals'ı ezmez ve zaten String ile aynı tip değildir. `ters.toString().equals(s)` yaz."},
{t:"bug",q:"En çok kullanılan uygulamalar sorgusu hata veriyor. Hangi satır?",c:`SELECT uygulama, COUNT(*) AS acilis
FROM kullanim
WHERE COUNT(*) > 10
GROUP BY uygulama
ORDER BY acilis DESC;`,n:2,e:"WHERE gruplamadan önce çalışır, COUNT'u göremez. GROUP BY'dan sonra `HAVING COUNT(*) > 10` yaz."},
{t:"sort",q:"İşlemi zaman karmaşıklığına at",b:["O(1)","O(log n)","O(n)","O(n²)"],i:[["ArrayList.get(i)",0],["Binary search",1],["LinkedList.get(i)",2],["Bubble sort",3],["HashMap.get (ortalama)",0],["TreeMap.get",1],["ArrayList.contains",2],["İç içe iki tam döngü",3],["Metni ters çevirme",2]],e:"\"Karmaşıklığı ne, nasıl iyileştirirsin?\" sorusu live coding'in değişmez ikinci yarısıdır."},
{t:"order",kod:1,q:"Son 3 ayda en çok EFT yapan ilk 5 müşteri. Sorguyu kur!",s:["SELECT musteri_id, COUNT(*) AS adet","FROM eft","WHERE tarih >= CURRENT_DATE - INTERVAL '3 months'","GROUP BY musteri_id","ORDER BY adet DESC","LIMIT 5;"],e:"PostgreSQL yazımı. Oracle'da `ADD_MONTHS(SYSDATE, -3)` ve `FETCH FIRST 5 ROWS ONLY` kullanılır. Önce sor: \"En çok derken adet mi, tutar mı?\" Tutarsa SUM(tutar)."},
{t:"order",kod:1,q:"Metinde kelimeyi sayan metodu kur (\"This is not not\" → 2)",s:["static int say(String s, String k) {","  int adet = 0, i = 0;","  while ((i = s.indexOf(k, i)) != -1) {","    adet++; i += k.length(); }","  return adet; }"],e:"Kısa alternatif: `Arrays.stream(s.split(\" \")).filter(\"not\"::equals).count()`. İkisini de bil, farkını anlat."},
{t:"order",kod:1,q:"Palindrome kontrolünü iki index ile kur",s:["static boolean palindrom(String s) {","  int i = 0, j = s.length() - 1;","  while (i < j)","    if (s.charAt(i++) != s.charAt(j--)) return false;","  return true; }"],e:"Sınır durumlarını kendin söyle: boş metin, tek harf, büyük küçük harf, boşluklar, null."},
{t:"order",kod:1,q:"Anagram'ı O(n) ile kur (yalnızca a-z)",s:["static boolean anagram(String a, String b) {","  if (a.length() != b.length()) return false;\n  int[] say = new int[26];","  for (int i = 0; i < a.length(); i++) {\n    say[a.charAt(i) - 'a']++; say[b.charAt(i) - 'a']--; }","  for (int n : say) if (n != 0) return false;","  return true; }"],e:"Bir metin sayacı artırır, diğeri azaltır; anagramsa hepsi 0 kalır. Türkçe karakter gelecekse dizi yerine `Map<Character, Integer>` kullan."}
]},
{ k:"sistem", ad:"Sistem ve mimari", boss:"Kafka Kâzım", laf:"Bir sabah uyandım, partition olmuşum.", son:"Offset'im... commit edilemedi...", renk:"#5b6b2f", soru:[
{q:"İki ayrı bean, ikisi de `@Transactional`. İçteki RuntimeException attı, dıştaki yakalayıp devam etti. Sonuç?",a:["Hepsi geri alınır, UnexpectedRollbackException gelir","Dıştaki commit olur, sadece içteki geri alınır","İkisi de commit olur, çünkü hata yakalandı","İçteki commit olur, dıştaki geri alınır"],e:"Varsayılan REQUIRED'da ikisi tek transaction'dır. İçteki onu rollback-only işaretler, dıştaki commit edemez."},
{q:"Sipariş geri alınsa bile denetim kaydı kalmalı. Kayıt metodunun propagation'ı?",a:["REQUIRES_NEW","REQUIRED","SUPPORTS","MANDATORY"],e:"Dıştaki transaction askıya alınır, yenisi kendi başına commit olur. Dikkat: ikinci bir bağlantı harcar ve metot başka bean'de olmalıdır."},
{q:"gRPC nedir?",a:["HTTP/2 üzerinde Protobuf ile çalışan RPC framework'ü","JSON mesajlarını kuyrukta saklayan bir message broker","REST API'leri belgelemek için bir standart","Spring'in dahili HTTP istemcisi"],e:"Sözleşme .proto dosyasıdır, kod ondan üretilir. Servisler arası hızlı iletişim ve streaming için iyidir; tarayıcıdan doğrudan çağırmak için ara katman gerekir."},
{q:"Kafka'da topic'ler neye göre oluşturulur?",a:["İş olayının türüne göre, örneğin siparis-olusturuldu","Her consumer için ayrı bir topic olacak şekilde","Her müşteri için ayrı bir topic olacak şekilde","Sunucu sayısı kadar, eşit bölünerek"],e:"Aynı anlam ve şemadaki olaylar bir topic'tedir. Partition sayısını ise hedef hız ve paralel consumer sayısı belirler."},
{q:"Kafka'da bir müşterinin mesajları sırayla işlenmeli. Ne yaparsın?",a:["Mesaj key'i olarak müşteri id'sini verirsin","Consumer sayısını partition sayısından fazla yaparsın","Mesajlara tarih ekler, topic'e güvenirsin","Her mesajı bütün partition'lara yazarsın"],e:"Sıra yalnızca partition içinde garantidir. Aynı key aynı partition'a gider (partition sayısı değişmedikçe)."},
{q:"NoSQL'de ACID nasıl sağlanır?",a:["Birlikte değişen veriyi tek dokümanda tut, gerekirse transaction aç","Hiçbir şekilde sağlanamaz, ilişkisel veritabanı şarttır","Her yazmayı bütün replica'lara aynı anda gönderip onay beklemeyerek","Replica sayısını tek sayıda tutarak"],e:"MongoDB'de tek doküman yazımı atomiktir, 4.0'dan beri çok dokümanlı transaction da var. Servisler arasında ise Saga ve outbox pattern konuşulur."},
{q:"Eventual consistency ne demek?",a:["Yeni yazma olmazsa kopyalar bir süre sonra aynı değere ulaşır","Her okuma en son yazılan değeri kesin görür","Bütün kopyalar aynı anda güncellenir, okuma o sırada bekletilir","Hatalı yazmalar otomatik geri alınır"],e:"Beğeni sayısı için uygun, hesap bakiyesi için risklidir. CAP: ağ bölünmesinde tutarlılık ile erişilebilirlik arasında seçim yaparsın."},
{q:"Son kalan konser biletine binlerce kişi aynı anda basıyor. Çakışma çok sık. Hangi kilit?",a:["Pessimistic: satırı SELECT ... FOR UPDATE ile kilitle","Optimistic: @Version ekle, çakışma olunca hata zaten hiç oluşmaz","Kilit gerekmez, son yazan kazansın","Sadece Java'da synchronized kullan"],e:"Çakışma seyrekse optimistic iyidir; sıksa sürekli hata ve tekrar deneme üretir. synchronized tek JVM'i korur, uygulama birden çok kopyaysa yetmez."},
{q:"\"Şifremi unuttum\" token'ı veritabanında nasıl saklanmalı?",a:["Hash'li, kısa süreli ve tek kullanımlık","Düz metin, kullanıcı tekrar istesin diye","Kullanıcının eski şifresiyle birlikte","Süresiz, her seferinde aynı token"],e:"Veritabanı sızarsa düz token ile hesap ele geçirilir. Token'ı şifre gibi düşün."},
{q:"\"Şifremi unuttum\"a kayıtlı olmayan e-posta yazıldı. Ne dersin?",a:["\"Kayıtlıysa bağlantı gönderdik\", her durumda aynı mesaj","\"Bu e-posta sistemde kayıtlı değil\"","404 dönüp kayıt sayfasına yönlendiririm","Yine de o adrese şifre sıfırlama bağlantısı atarım"],e:"Farklı mesaj verirsen saldırgan kimin üye olduğunu öğrenir (user enumeration). İstek sayısını da sınırla."},
{q:"QR ile ATM'den para çekerken QR'ın içinde ne olmalı?",a:["ATM kimliği ve tek kullanımlık, kısa ömürlü oturum kodu","Müşterinin kart numarası ve şifresi","Müşterinin adı, güncel bakiyesi ve günlük çekim limiti","ATM'nin yönetici şifresi"],e:"Telefon bu kodu bankaya yollar, banka da doğru ATM ile giriş yapmış müşteriyi eşler. Kısa ömür, QR'ın fotoğrafının sonradan kullanılmasını önler."},
{t:"bug",q:"Güvenlik testi bu şifre sıfırlamadan geçmedi. Hangi satır?",c:`Kisi k = repo.emaileGoreBul(email);
String token = "" + new Random().nextInt(9999);
repo.tokenKaydet(k.id(), hash(token), DK_15);
mail.gonder(email, baglanti(token));`,n:1,e:"10 bin ihtimal saniyeler içinde denenir, Random da tahmin edilebilir. SecureRandom ile en az 128 bit üret."},
{t:"bug",q:"Uygulama çökünce ödeme mesajları kayboluyor. Suçlu satır?",c:`var kayitlar = consumer.poll(Duration.ofSeconds(1));
consumer.commitSync();
for (var k : kayitlar) {
    odemeyiIsle(k.value());
}`,n:1,e:"Offset işlemeden önce commit edildi: çökersen mesajlar okunmuş sayılır. İşledikten sonra commit et. Mesaj iki kez gelebileceği için işlemi idempotent yap."},
{t:"sort",q:"Hangi teknolojiyi anlatıyor?",b:["REST","gRPC","Kafka"],i:[["GET /users/5",0],[".proto sözleşmesi",1],["Consumer group",2],["Tarayıcıdan kolay çağrı",0],["İkili Protobuf verisi",1],["Olayı birçok servise yayma",2],["201 Created",0],["İki yönlü streaming",1],["Eski mesajları tekrar okuma",2]],e:"REST ve gRPC'de çağıran cevap bekler. Kafka'da üretici mesajı bırakır, kimin ne zaman okuduğunu bilmez."},
{t:"order",q:"Şifremi unuttum nasıl çalışır?",s:["Kullanıcı e-postasını yazar","Sunucu rastgele, tek kullanımlık token üretir","Token'ın hash'i son kullanma tarihiyle kaydedilir","Token'lı bağlantı e-postayla gider","Kullanıcı bağlantıdan yeni şifresini yollar","Token'ın hash'i ve süresi kontrol edilir","Yeni şifre hash'lenir, token ve oturumlar iptal edilir"],e:"Şifre için BCrypt veya Argon2 kullan. Eski şifre asla e-postayla gönderilmez; gönderilebiliyorsa düz metin saklanıyordur."},
{t:"order",q:"QR ile ATM'den para çekme nasıl çalışır?",s:["ATM, kimliği ve tek kullanımlık kodla QR gösterir","Mobil uygulama QR'ı okur","Uygulama kodu müşterinin oturumuyla bankaya yollar","Banka ATM ile müşteriyi eşler","Müşteri tutarı girip onaylar","Banka limiti ve bakiyeyi kontrol eder","Banka ATM'ye \"parayı ver\" komutu yollar"],e:"Bu tipik bir tasarım, bankadan bankaya değişir. Artı puan: ATM parayı veremezse işlem geri alınır, aynı istek iki kez gelirse para bir kez çekilir."}
]}
];
const FINAL = { k:"final", ad:"Son mülakat", boss:"CTO Cengiz", laf:"Demek buraya kadar indin. Kendinden bahset biraz...", son:"İşe alındın. Pazartesi başlıyorsun.", renk:"#7d2c48", soru:[] };
