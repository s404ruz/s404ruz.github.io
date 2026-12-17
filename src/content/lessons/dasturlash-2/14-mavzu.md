---
title: "Zamonaviy GUI yaratish vositalari"
subtitle: "Freymvork va kutubxona tushunchasi"
course: "dasturlash-2"
kind: "mavzu"
number: 14
slug: "14-mavzu"
notionId: "34fbf1d8-d31f-8169-9f52-e320fd56cb21"
updated: "2026-12-16T12:37:00.000Z"
---

C++ dasturlash tilida **grafik foydalanuvchi interfeysi (GUI)** yaratish — bu dasturiy ta'minotni foydalanuvchilarga qulay va vizual tarzda taqdim etishning asosiy usullaridan biridir. Zamonaviy operatsion tizimlar, mobil ilovalar va veb-xizmatlar — barchasi GUI orqali ishlaydi. Ushbu qo'llanmada biz C++ da GUI yaratishning ikki asosiy texnologiyasi — **Qt freymvorki** (asosiy fokus) va **Windows Forms (C++/CLI)** ni batafsil ko'rib chiqamiz.

---

## 1-bob. GUI dasturlashga kirish

### 1.1. GUI nima? CLI vs GUI farqi

**GUI (Graphical User Interface)** — bu foydalanuvchi dastur bilan oynalar, tugmalar, menyular va boshqa vizual elementlar orqali muloqot qiladigan interfeys turi. **CLI (Command Line Interface)** dan farqli o'laroq, GUI da foydalanuvchi buyruqlarni yoddan yozishi shart emas — u sichqoncha bilan tugmalarni bosadi, menyulardan tanlaydi va ma'lumotlarni maxsus maydonlarga kiritadi.

Har ikki interfeys turining o'z afzalliklari bor. CLI tez ishlaydi, avtomatlashtirish uchun qulay va kam resurs talab qiladi. GUI esa intuitiv, o'rganish oson va vizual ma'lumotlarni ko'rsatishda juda samarali. Zamonaviy dasturlashda ko'pchilik foydalanuvchilarga mo'ljallangan ilovalar GUI asosida quriladi.

### 1.2. C++ da GUI yaratish vositalari

C++ tilida GUI yaratish uchun bir nechta freymvork va kutubxonalar mavjud:

| **Vosita**                  | **Platforma**                 | **Xususiyati**                            |
| --------------------------- | ----------------------------- | ----------------------------------------- |
| **Qt**                      | Windows, macOS, Linux, Mobile | Eng mashhur, kross-platform, boy ekotizim |
| **wxWidgets**               | Windows, macOS, Linux         | Native ko'rinish, bepul                   |
| **GTK+**                    | Linux (asosan), Windows       | GNOME ish stoli asosi                     |
| **FLTK**                    | Windows, macOS, Linux         | Juda yengil va tez                        |
| **Windows Forms (C++/CLI)** | Faqat Windows                 | .NET platformasi, faqat Microsoft         |
| **Dear ImGui**              | Barcha platformalar           | O'yin va vositalar uchun (Immediate Mode) |

### 1.3. Nima uchun Qt eng mashhur tanlov?

Qt bir nechta muhim sabablarga ko'ra C++ GUI dasturlashda **standart de-fakto** hisoblanadi:

- **Kross-platform:** Bitta kod bazasi bilan Windows, macOS, Linux, Android va iOS uchun ilova yaratish mumkin.
- **Boy ekotizim:** GUI dan tashqari tarmoq, ma'lumotlar bazasi, multimedia, 3D grafika va boshqa modullar mavjud.
- **Signal-Slot mexanizmi:** Ob'yektlar o'rtasidagi aloqani boshqarishning elegant va xavfsiz usuli.
- **Qt Creator IDE:** Kuchli integratsiyalashgan dasturlash muhiti vizual interfeys dizayni bilan birga keladi.
- **Katta jamoa:** Dunyodagi minglab kompaniyalar (Mercedes, LG, Bosch, AMD) Qt dan foydalanadi.
- **Ikki litsenziya:** Ochiq kodli (GPLv3/LGPLv3) va tijorat litsenziyasi mavjud.

### 1.4. Windows Forms (C++/CLI) qisqacha tavsifi

Windows Forms — Microsoft ning .NET platformasi uchun mo'ljallangan GUI freymvorki. C++/CLI (Common Language Infrastructure) orqali ishlatiladi. U faqat Windows da ishlaydi va zamonaviy loyihalarda kamroq qo'llaniladi. Biz uni 10-bobda qisqacha ko'rib chiqamiz.

---

## 2-bob. Qt freymvorkiga kirish

### 2.1. Qt nima?

**Qt** ("kyut" deb o'qiladi) — bu 1991-yilda Norvegiyada Haavard Nord va Eirik Chambe-Eng tomonidan yaratilgan kross-platform dasturlash freymvorkidir. Hozirda Qt Group (Finlyandiya) tomonidan rivojlantirilmoqda.

Qt ning ikki asosiy versiyasi:

- **Qt 5** — uzoq vaqt davomida standart bo'lgan barqaror versiya.
- **Qt 6** — zamonaviy versiya (C++17 talab qiladi), yangilangan arxitektura va yaxshilangan ishlash tezligi.

### 2.2. Qt ning asosiy xususiyatlari

**Kross-platform:** Qt da yozilgan dastur turli operatsion tizimlarda qayta kompilyatsiya qilinib ishga tushiriladi. Bitta kod bazasi — ko'p platforma.

**Signal-Slot mexanizmi:** Qt ning eng muhim innovatsiyasi. Ob'yektlar o'rtasidagi aloqani boshqarishning xavfsiz va moslashuvchan usuli. Masalan, tugma bosilganda (`signal`) ma'lum bir funksiya (`slot`) avtomatik chaqiriladi.

**Meta-Object System:** Qt o'zining meta-ob'yekt tizimiga ega. Bu tizim C++ tiliga runtime da tip ma'lumotlarini olish (reflection), signal-slot mexanizmi va dinamik xususiyatlar kabi imkoniyatlarni qo'shadi.

### 2.3. Qt modullarining tuzilishi

Qt juda ko'p modullardan iborat. Eng muhimlari:

- **Qt Core** — asosiy sinflar (`QObject`, `QString`, `QList`, hodisalar davri).
- **Qt Widgets** — klassik GUI elementlari (tugma, matn maydoni, jadval).
- **Qt GUI** — past darajadagi grafika (rendering, shriftlar, rasmlar).
- **Qt Network** — tarmoq bilan ishlash (HTTP, TCP, UDP).
- **Qt SQL** — ma'lumotlar bazasi bilan ishlash.
- **Qt Multimedia** — audio va video.
- **Qt Quick/QML** — deklarativ UI yaratish tili (zamonaviy mobil ilovalar uchun).

### 2.4. Qt o'rnatish

Qt ni o'rnatish uchun rasmiy saytdan ([qt.io](http://qt.io/)) **Qt Online Installer** ni yuklab olish kerak. U o'z ichiga oladi:

- **Qt Creator** — integratsiyalashgan dasturlash muhiti (IDE).
- **Qt kutubxonalari** — kerakli versiya va modullar.
- **qmake yoki CMake** — loyihani qurish (build) tizimlari.
- **Qt Designer** — vizual interfeys yaratish vositasi.

Qt Creator da yangi loyiha yaratish:

1. `File → New Project → Application (Qt) → Qt Widgets Application`
2. Loyiha nomi va joylashuvini tanlash.
3. Build tizimini tanlash (qmake yoki CMake).
4. Kit (kompilyator) ni tanlash.

### 2.5. Birinchi Qt loyiha — "Salom Dunyo"

```cpp
#include <QApplication>
#include <QLabel>

int main(int argc, char *argv[]) {
    QApplication app(argc, argv);  // Qt dasturini yaratish

    QLabel label("Salom, Dunyo!");  // Matn yorlig'i
    label.setStyleSheet("font-size: 24px; padding: 20px;");
    label.show();  // Oynani ko'rsatish

    return app.exec();  // Hodisalar davrini boshlash
}
```

Bu dastur ekranda "Salom, Dunyo!" yozuvi bor kichik oyna ochadi. `app.exec()` hodisalar davrini (event loop) ishga tushiradi — bu oynani ochiq holda ushlab turadi va foydalanuvchi harakatlarini kuzatadi.

---

## 3-bob. Qt Core — asosiy tushunchalar

### 3.1. `QObject` — barcha Qt ob'yektlarning otasi

`QObject` — Qt ning eng asosiy sinfi. Deyarli barcha Qt sinflari undan meros oladi. U quyidagi imkoniyatlarni beradi:

- Signal-Slot mexanizmi.
- Parent-Child (ota-bola) ierarxiyasi va avtomatik xotira boshqaruvi.
- Ob'yekt nomi va dinamik xususiyatlar.
- Hodisalar (events) bilan ishlash.

### 3.2. Signal va Slot mexanizmi — Qt ning yuragi

Signal-Slot mexanizmi Qt ning eng muhim xususiyatidir. U ob'yektlar o'rtasidagi aloqani boshqaradi:

- **Signal** — ob'yektda biror hodisa sodir bo'lganda chiqariladigan xabar. Masalan, tugma bosildi (`clicked`), matn o'zgardi (`textChanged`).
- **Slot** — signalga javoban chaqiriladigan funksiya. U oddiy C++ funksiyasiga o'xshaydi.
- **`connect()`** — signal va slotni bir-biriga bog'laydi.

Bu mexanizmni hayotiy misolga o'xshatish mumkin: signal — bu qo'ng'iroq tugmasi, slot — eshikni ochadigan harakat. Tugma bosilganda (signal) eshik ochildi (slot).

### 3.3. `connect()` funksiyasining sintaksislari

**Zamonaviy sintaksis (C++11, tavsiya etiladi):**

```cpp
connect(sender, &SenderClass::signalName,
        receiver, &ReceiverClass::slotName);

// Misol:
connect(button, &QPushButton::clicked,
        this, &MainWindow::buttonBosildi);
```

**Lambda bilan (eng moslashuvchan):**

```cpp
connect(button, &QPushButton::clicked, [=]() {
    qDebug() << "Tugma bosildi!";
    label->setText("Bosildi!");
});
```

**Eski sintaksis (SIGNAL/SLOT makroslari):**

```cpp
// Eski usul — tavsiya etilmaydi (kompilyatsiya vaqtida tekshirilmaydi)
connect(button, SIGNAL(clicked()), this, SLOT(buttonBosildi()));
```

Zamonaviy sintaksis (funksiya ko'rsatkichi yoki lambda) afzalroq, chunki xatolar **kompilyatsiya vaqtida** aniqlanadi. Eski makros usulida esa xatolar faqat dastur ishlash vaqtida (runtime) aniqlanadi.

### 3.4. `Q_OBJECT` makrosi va MOC

Signal va slotlardan foydalanish uchun sinf deklaratsiyasida `Q_OBJECT` makrosini yozish **shart**:

```cpp
class MeningOynam : public QMainWindow {
    Q_OBJECT  // Bu makrosiz signal-slot ISHLAMAYDI!

public:
    MeningOynam(QWidget *parent = nullptr);

signals:
    void malumotniBerish(const QString &xabar);  // Signal

private slots:
    void tugmaBosildi();  // Slot
};
```

**MOC (Meta-Object Compiler)** — Qt ning maxsus kompilyatori. U `Q_OBJECT` makrosini o'z ichiga olgan sinflarni qayta ishlab, signal-slot mexanizmi uchun zarur qo'shimcha kodni avtomatik generatsiya qiladi. Bu jarayon oddiy C++ kompilyatsiyasidan oldin bajariladi.

### 3.5. Qt ning o'z ma'lumot turlari

Qt o'zining konteyner va ma'lumot turlariga ega. Ular STL turlari bilan bir qatorda ishlatilishi mumkin:

```cpp
// QString — Unicode matnlar uchun
QString ism = "Salom";
QString natija = QString("Baho: %1 ball").arg(95);

// QList — dinamik ro'yxat (vector ga o'xshash)
QList<int> sonlar = {10, 20, 30};
sonlar.append(40);

// QMap — kalit-qiymat lug'ati
QMap<QString, int> yoshlar;
yoshlar["Ali"] = 20;
yoshlar["Vali"] = 22;

// QStringList — satrlar ro'yxati
QStringList mevalar = {"Olma", "Banan", "Anor"};
```

### 3.6. Xotira boshqaruvi: Parent-Child ierarxiyasi

Qt da xotira boshqaruvining eng muhim xususiyati — **Parent-Child ierarxiyasi**. Agar ob'yektga "ota" (parent) berilsa, ota ob'yekt yo'q qilinganda uning barcha "bolalari" ham **avtomatik yo'q qilinadi**:

```cpp
QWidget *oyna = new QWidget;           // Ota
QPushButton *tugma = new QPushButton("Bos", oyna);  // Bola
QLabel *yorliq = new QLabel("Matn", oyna);           // Bola

delete oyna;  // tugma va yorliq ham avtomatik o'chiriladi!
```

Bu mexanizm tufayli Qt dasturlarida xotira sizishi (memory leak) xavfi ancha kam bo'ladi. `QWidget` lar doim parent bilan yaratiladi va faqat eng yuqori darajadagi oynani o'chirish kifoya.

### 3.7. Event Loop — hodisalar davri

`QApplication::exec()` **hodisalar davrini (event loop)** ishga tushiradi. Bu doimiy sikl bo'lib, u quyidagi ishlarni bajaradi:

1. Foydalanuvchi harakatlarini kuzatadi (sichqoncha, klaviatura).
2. Taymerlar va tarmoq hodisalarini boshqaradi.
3. Oynalarni qayta chizadi.
4. Signallarni slot larga yetkazadi.

Dastur `exec()` chaqirilganidan keyin shu siklda ishlaydi va foydalanuvchi oynani yopguncha davom etadi.

---

## 4-bob. Qt Widgets — asosiy UI elementlari

### 4.1. `QWidget` — barcha vizual elementlarning asosiy sinfi

Barcha ko'rinadigan UI elementlari `QWidget` sinfidan meros oladi. U elementning pozitsiyasi, o'lchami, ko'rinishi va hodisalarini boshqaradi.

### 4.2. Oyna yaratish

```cpp
#include <QApplication>
#include <QMainWindow>

int main(int argc, char *argv[]) {
    QApplication app(argc, argv);

    QMainWindow oyna;
    oyna.setWindowTitle("Mening dasturim");
    oyna.resize(800, 600);  // 800x600 piksel
    oyna.show();

    return app.exec();
}
```

Qt da uchta asosiy oyna turi mavjud:

- **`QWidget`** — eng oddiy oyna (bo'sh konteyner).
- **`QMainWindow`** — to'liq dastur oynasi (menyu, toolbar, statusbar bilan).
- **`QDialog`** — dialog oynasi (ma'lumot so'rash, tasdiqlash uchun).

### 4.3. Matn elementlari

```cpp
// QLabel — matn yorlig'i (faqat ko'rsatish uchun)
QLabel *yorliq = new QLabel("Ism kiriting:", this);

// QLineEdit — bir qatorli matn kiritish
QLineEdit *ismKiritish = new QLineEdit(this);
ismKiritish->setPlaceholderText("Ismingizni yozing...");

// QTextEdit — ko'p qatorli matn kiritish
QTextEdit *matn = new QTextEdit(this);
matn->setPlainText("Bu yerga yozing...");
```

### 4.4. Tugmalar

```cpp
// QPushButton — oddiy tugma
QPushButton *tugma = new QPushButton("Bosing", this);
connect(tugma, &QPushButton::clicked, [=]() {
    qDebug() << "Tugma bosildi!";
});

// QCheckBox — belgilash katakchasi
QCheckBox *belgi = new QCheckBox("Roziman", this);
connect(belgi, &QCheckBox::stateChanged, [=](int holat) {
    qDebug() << "Holat:" << (holat ? "Belgilangan" : "Belgilanmagan");
});

// QRadioButton — tanlash tugmasi (bir nechta variantdan biri)
QRadioButton *erkak = new QRadioButton("Erkak", this);
QRadioButton *ayol = new QRadioButton("Ayol", this);
```

### 4.5. Ro'yxatlar

```cpp
// QComboBox — tushuvchi ro'yxat
QComboBox *fakultet = new QComboBox(this);
fakultet->addItems({"Informatika", "Matematika", "Fizika", "Kimyo"});
connect(fakultet, &QComboBox::currentTextChanged, [=](const QString &matn) {
    qDebug() << "Tanlandi:" << matn;
});

// QListWidget — ko'rinadigan ro'yxat
QListWidget *royxat = new QListWidget(this);
royxat->addItems({"Ali", "Vali", "Sami"});

// QTableWidget — jadval
QTableWidget *jadval = new QTableWidget(3, 4, this);  // 3 qator, 4 ustun
jadval->setHorizontalHeaderLabels({"Ism", "Familiya", "Yosh", "GPA"});
jadval->setItem(0, 0, new QTableWidgetItem("Ali"));
jadval->setItem(0, 1, new QTableWidgetItem("Valiyev"));
```

### 4.6. Slayderlar va progressbar

```cpp
// QSlider — slayder
QSlider *slayder = new QSlider(Qt::Horizontal, this);
slayder->setRange(0, 100);
connect(slayder, &QSlider::valueChanged, [=](int qiymat) {
    qDebug() << "Qiymat:" << qiymat;
});

// QProgressBar — jarayon ko'rsatkichi
QProgressBar *progress = new QProgressBar(this);
progress->setValue(65);

// QSpinBox — sonli kiritish
QSpinBox *yosh = new QSpinBox(this);
yosh->setRange(16, 60);
yosh->setValue(20);
```

### 4.7. Menyu va toolbar

```cpp
// QMainWindow ichida menyu yaratish
QMenuBar *menyuBar = menuBar();
QMenu *faylMenu = menyuBar->addMenu("&Fayl");

QAction *yangiAction = new QAction("&Yangi", this);
yangiAction->setShortcut(QKeySequence::New);
faylMenu->addAction(yangiAction);

QAction *saqlashAction = new QAction("&Saqlash", this);
saqlashAction->setShortcut(QKeySequence::Save);
faylMenu->addAction(saqlashAction);

faylMenu->addSeparator();

QAction *chiqishAction = new QAction("&Chiqish", this);
faylMenu->addAction(chiqishAction);
connect(chiqishAction, &QAction::triggered, this, &QMainWindow::close);

// Toolbar
QToolBar *toolbar = addToolBar("Asosiy");
toolbar->addAction(yangiAction);
toolbar->addAction(saqlashAction);
```

### 4.8. Dialog oynalari

```cpp
// QMessageBox — xabar oynasi
QMessageBox::information(this, "Ma'lumot", "Saqlandi!");
QMessageBox::warning(this, "Ogohlantirish", "Ma'lumot to'liq emas!");

// Tasdiqlash oynasi
QMessageBox::StandardButton javob = QMessageBox::question(
    this, "Tasdiqlash", "Rostdan o'chirmoqchimisiz?",
    QMessageBox::Yes | QMessageBox::No
);
if (javob == QMessageBox::Yes) {
    qDebug() << "O'chirildi";
}

// QFileDialog — fayl tanlash
QString fayl = QFileDialog::getOpenFileName(
    this, "Faylni tanlang", "", "Matn fayllari (*.txt);;Barcha fayllar (*)"
);

// QInputDialog — ma'lumot so'rash
QString ism = QInputDialog::getText(
    this, "Kiritish", "Ismingizni kiriting:"
);
```

---

## 5-bob. Layout (Joylashtirish) tizimlari

### 5.1. Nima uchun layout kerak?

UI elementlarini oynaga joylashtirishning ikki usuli bor: **absolyut pozitsiya** (piksellar bilan) va **layout tizimlari**. Absolyut pozitsiya oyna o'lchami o'zgarganda elementlar joyidan qo'zg'almaydi va bir-birining ustiga tushib qolishi mumkin. Layout tizimlari esa elementlarni **avtomatik joylashtiradi va oyna o'lchamiga moslaydi**.

### 5.2. Asosiy layout turlari

```cpp
// QVBoxLayout — vertikal (yuqoridan pastga)
QVBoxLayout *vertikal = new QVBoxLayout;
vertikal->addWidget(new QLabel("Ism:"));
vertikal->addWidget(new QLineEdit);
vertikal->addWidget(new QLabel("Familiya:"));
vertikal->addWidget(new QLineEdit);
vertikal->addWidget(new QPushButton("Saqlash"));

// QHBoxLayout — gorizontal (chapdan o'ngga)
QHBoxLayout *gorizontal = new QHBoxLayout;
gorizontal->addWidget(new QPushButton("Bekor"));
gorizontal->addWidget(new QPushButton("OK"));

// QGridLayout — jadval shakli
QGridLayout *grid = new QGridLayout;
grid->addWidget(new QLabel("Ism:"), 0, 0);      // 0-qator, 0-ustun
grid->addWidget(new QLineEdit, 0, 1);            // 0-qator, 1-ustun
grid->addWidget(new QLabel("Familiya:"), 1, 0);  // 1-qator, 0-ustun
grid->addWidget(new QLineEdit, 1, 1);            // 1-qator, 1-ustun

// QFormLayout — forma uchun maxsus
QFormLayout *forma = new QFormLayout;
forma->addRow("Ism:", new QLineEdit);
forma->addRow("Familiya:", new QLineEdit);
forma->addRow("Yosh:", new QSpinBox);
forma->addRow("Fakultet:", new QComboBox);
```

### 5.3. Ichma-ich layoutlar

Murakkab interfeyslar yaratish uchun layoutlarni bir-birining ichiga joylashtirish mumkin:

```cpp
// Asosiy vertikal layout
QVBoxLayout *asosiy = new QVBoxLayout;

// Yuqori qism — forma
QFormLayout *forma = new QFormLayout;
forma->addRow("Ism:", new QLineEdit);
forma->addRow("Familiya:", new QLineEdit);
asosiy->addLayout(forma);

// Pastki qism — tugmalar gorizontal
QHBoxLayout *tugmalar = new QHBoxLayout;
tugmalar->addStretch();  // Chapga bo'sh joy
tugmalar->addWidget(new QPushButton("Bekor"));
tugmalar->addWidget(new QPushButton("Saqlash"));
asosiy->addLayout(tugmalar);

// Oynaga o'rnatish
QWidget *markaziy = new QWidget;
markaziy->setLayout(asosiy);
setCentralWidget(markaziy);
```

### 5.4. `QTabWidget` va `QSplitter`

```cpp
// QTabWidget — tabli oyna
QTabWidget *tablar = new QTabWidget(this);
tablar->addTab(new QWidget, "Asosiy");
tablar->addTab(new QWidget, "Sozlamalar");
tablar->addTab(new QWidget, "Yordam");

// QSplitter — o'lchamini o'zgartirish mumkin bo'lgan ajratgich
QSplitter *ajratgich = new QSplitter(Qt::Horizontal, this);
ajratgich->addWidget(new QListWidget);
ajratgich->addWidget(new QTextEdit);
```

---

## 6-bob. Signal-Slot mexanizmi (chuqur)

### 6.1. O'z signal va slotlarini yaratish

```cpp
// meningsinfim.h
class MeningSinfim : public QObject {
    Q_OBJECT

public:
    MeningSinfim(QObject *parent = nullptr) : QObject(parent) {}

    void ishBoshla() {
        emit jarayonBoshlandi();  // Signal chiqarish
        // ... biror ish bajarish ...
        emit jarayonTugadi(100);  // Parametrli signal
    }

signals:  // Signallar — faqat deklaratsiya, tanasi yo'q
    void jarayonBoshlandi();
    void jarayonTugadi(int natija);
    void xatoYuzBerdi(const QString &xabar);

public slots:  // Slotlar — oddiy funksiyalar
    void xabarniKorsat(const QString &xabar) {
        qDebug() << "Xabar:" << xabar;
    }
};
```

### 6.2. Bog'lash misollari

```cpp
MeningSinfim *ob = new MeningSinfim(this);

// Signal → Slot
connect(ob, &MeningSinfim::jarayonTugadi, [=](int natija) {
    qDebug() << "Jarayon tugadi. Natija:" << natija;
});

// Bir signal → ko'p slot
connect(tugma, &QPushButton::clicked, this, &MainWindow::saqlash);
connect(tugma, &QPushButton::clicked, this, &MainWindow::logYozish);
connect(tugma, &QPushButton::clicked, [=]() {
    statusBar()->showMessage("Saqlandi!", 3000);
});
```

### 6.3. `disconnect()` — bog'lanishni uzish

```cpp
// Ma'lum bir bog'lanishni uzish
disconnect(tugma, &QPushButton::clicked, this, &MainWindow::saqlash);

// Signalning barcha bog'lanishlarini uzish
disconnect(tugma, &QPushButton::clicked, nullptr, nullptr);
```

---

## 7-bob. Qt Designer — vizual interfeys yaratish

### 7.1. Qt Designer nima?

Qt Designer — bu **drag-and-drop** (sudrab tashlash) usulida grafik interfeys yaratish vositasidir. U Qt Creator IDE ichiga integratsiyalangan. Dasturchi UI elementlarini sichqoncha bilan joylashtiradi, xususiyatlarini o'zgartiradi va natija `.ui` fayliga saqlanadi.

### 7.2. `.ui` fayllarini kodda ishlatish

Designer da yaratilgan interfeys `.ui` faylida XML formatda saqlanadi. Bu fayl `uic` kompilyatori orqali C++ header fayliga (`ui_mainwindow.h`) aylantiriladi. Kodda uni quyidagicha ishlatish mumkin:

```cpp
// mainwindow.h
#include <QMainWindow>

namespace Ui { class MainWindow; }

class MainWindow : public QMainWindow {
    Q_OBJECT

public:
    MainWindow(QWidget *parent = nullptr);
    ~MainWindow();

private slots:
    void saqlashBosildi();

private:
    Ui::MainWindow *ui;  // Designer interfeysi
};

// mainwindow.cpp
#include "mainwindow.h"
#include "ui_mainwindow.h"

MainWindow::MainWindow(QWidget *parent)
    : QMainWindow(parent), ui(new Ui::MainWindow)
{
    ui->setupUi(this);  // Interfeysni o'rnatish

    // Designer da yaratilgan elementlarga murojaat
    connect(ui->saqlashButton, &QPushButton::clicked,
            this, &MainWindow::saqlashBosildi);
}

MainWindow::~MainWindow() {
    delete ui;
}

void MainWindow::saqlashBosildi() {
    QString ism = ui->ismLineEdit->text();
    QString familiya = ui->familiyaLineEdit->text();
    qDebug() << "Saqlandi:" << ism << familiya;
}
```

### 7.3. Designer vs qo'lda kod yozish

- **Designer** — tez prototiplash, murakkab formalar, vizual sozlash uchun qulay.
- **Qo'lda kod** — dinamik interfeyslar, dasturiy yaratilishi kerak bo'lgan elementlar uchun.

Amaliyotda ko'pchilik dasturchilar **ikkalasini birga** ishlatadi: asosiy oyna tuzilishi Designer da, dinamik qismlar esa kodda yaratiladi.

---

## 8-bob. Hodisalar bilan ishlash (Event Handling)

### 8.1. Hodisa (Event) tushunchasi

Qt da har bir foydalanuvchi harakati (sichqoncha bosish, klaviatura bosish, oyna o'lchamini o'zgartirish) **hodisa (event)** sifatida qayta ishlanadi. Hodisalar `QEvent` sinfining hosila sinflari orqali ifodalanadi.

### 8.2. Asosiy hodisalar

```cpp
class MeningOynam : public QMainWindow {
    Q_OBJECT

protected:
    // Sichqoncha bosilganda
    void mousePressEvent(QMouseEvent *event) override {
        if (event->button() == Qt::LeftButton) {
            qDebug() << "Chap tugma bosildi:" << event->pos();
        }
    }

    // Klaviatura bosilganda
    void keyPressEvent(QKeyEvent *event) override {
        if (event->key() == Qt::Key_Escape) {
            close();  // Oynani yopish
        }
        if (event->modifiers() & Qt::ControlModifier && event->key() == Qt::Key_S) {
            qDebug() << "Ctrl+S bosildi — Saqlash!";
        }
    }

    // Oyna yopilayotganda
    void closeEvent(QCloseEvent *event) override {
        QMessageBox::StandardButton javob = QMessageBox::question(
            this, "Chiqish", "Rostdan chiqmoqchimisiz?"
        );
        if (javob == QMessageBox::Yes) {
            event->accept();   // Yopishga ruxsat
        } else {
            event->ignore();   // Yopishni bekor qilish
        }
    }

    // Oyna o'lchami o'zgarganda
    void resizeEvent(QResizeEvent *event) override {
        qDebug() << "Yangi o'lcham:" << event->size();
    }
};
```

### 8.3. `QTimer` — vaqtga asoslangan hodisalar

```cpp
// Bir martalik taymer (3 soniyadan keyin)
QTimer::singleShot(3000, [=]() {
    qDebug() << "3 soniya o'tdi!";
});

// Takrorlanuvchi taymer (har 1 soniyada)
QTimer *taymer = new QTimer(this);
connect(taymer, &QTimer::timeout, [=]() {
    static int soniya = 0;
    qDebug() << "Vaqt:" << ++soniya << "soniya";
});
taymer->start(1000);  // 1000 ms = 1 soniya
```

---

## 9-bob. Stil va ko'rinish (Styling)

### 9.1. Qt Style Sheets (QSS)

Qt Style Sheets — bu CSS ga o'xshash stil tizimi. U orqali widget larning ko'rinishini to'liq o'zgartirish mumkin:

```cpp
// Bitta elementga stil berish
tugma->setStyleSheet("""
    QPushButton {
        background-color: #4CAF50;
        color: white;
        border: none;
        padding: 10px 20px;
        font-size: 16px;
        border-radius: 5px;
    }
    QPushButton:hover {
        background-color: #45a049;
    }
    QPushButton:pressed {
        background-color: #3d8b40;
    }
""");

// Butun dasturga stil berish
app.setStyleSheet("""
    QMainWindow {
        background-color: #2b2b2b;
    }
    QLabel {
        color: #ffffff;
        font-size: 14px;
    }
    QLineEdit {
        background-color: #3c3f41;
        color: #ffffff;
        border: 1px solid #555;
        padding: 5px;
        border-radius: 3px;
    }
""");
```

### 9.2. Qorong'i rejim (Dark Theme) misoli

```cpp
void qoronggiRejimOrnatish(QApplication &app) {
    app.setStyleSheet(R"(
        * {
            background-color: #1e1e2e;
            color: #cdd6f4;
            font-family: 'Segoe UI';
        }
        QPushButton {
            background-color: #45475a;
            border: 1px solid #585b70;
            padding: 8px 16px;
            border-radius: 6px;
        }
        QPushButton:hover { background-color: #585b70; }
        QLineEdit, QTextEdit, QComboBox {
            background-color: #313244;
            border: 1px solid #45475a;
            padding: 6px;
            border-radius: 4px;
        }
        QTableWidget {
            gridline-color: #45475a;
            background-color: #1e1e2e;
            alternate-background-color: #313244;
        }
        QHeaderView::section {
            background-color: #45475a;
            padding: 6px;
        }
    )");
}
```

---

## 10-bob. Windows Forms (C++/CLI) — qisqacha ko'rib chiqish

### 10.1. C++/CLI nima?

**C++/CLI** — bu Microsoft tomonidan yaratilgan C++ kengaytmasi bo'lib, u .NET Framework bilan ishlash imkonini beradi. "CLI" Common Language Infrastructure (Umumiy Til Infratuzilmasi) degan ma'noni anglatadi.

C++/CLI da ikkita dunyo birlashadi:

- **Managed kod** — .NET ning boshqariladigan xotirasi (garbage collector).
- **Unmanaged kod** — oddiy C++ kodi (qo'lda xotira boshqaruvi).

### 10.2. Windows Forms asoslari

Windows Forms — .NET platformasi uchun GUI freymvorki. Visual Studio da loyiha yaratish: `File → New Project → CLR Empty Project (.NET Framework)`.

```cpp
// Form1.h
#pragma once

namespace MeningDasturim {
    using namespace System;
    using namespace System::Windows::Forms;

    public ref class Form1 : public Form {
    public:
        Form1() {
            // Oyna sozlamalari
            this->Text = L"Salom Dastur";
            this->Size = System::Drawing::Size(400, 300);

            // Tugma yaratish
            Button^ tugma = gcnew Button();
            tugma->Text = L"Bosing";
            tugma->Location = System::Drawing::Point(150, 100);
            tugma->Size = System::Drawing::Size(100, 40);
            tugma->Click += gcnew EventHandler(this, &Form1::tugmaBosildi);
            this->Controls->Add(tugma);

            // Matn yorlig'i
            Label^ yorliq = gcnew Label();
            yorliq->Text = L"Salom, Dunyo!";
            yorliq->Location = System::Drawing::Point(140, 50);
            yorliq->AutoSize = true;
            this->Controls->Add(yorliq);
        }

    private:
        void tugmaBosildi(Object^ sender, EventArgs^ e) {
            MessageBox::Show(L"Tugma bosildi!", L"Xabar");
        }
    };
}
```

### 10.3. Qt va Windows Forms taqqoslashi

| **Xususiyat**         | **Qt**                            | **Windows Forms (C++/CLI)**       |
| --------------------- | --------------------------------- | --------------------------------- |
| **Platforma**         | Windows, macOS, Linux, Mobile     | Faqat Windows                     |
| **Til**               | Standart C++ (C++17)              | C++/CLI (Microsoft kengaytmasi)   |
| **Aloqa mexanizmi**   | Signal-Slot                       | Event-Delegate                    |
| **Xotira boshqaruvi** | Parent-Child ierarxiyasi          | Garbage Collector (.NET)          |
| **Vizual dizayner**   | Qt Designer (Qt Creator ichida)   | Visual Studio Designer            |
| **Stil tizimi**       | Qt Style Sheets (CSS ga o'xshash) | Cheklangan                        |
| **Zamonaviylik**      | Faol rivojlanmoqda (Qt 6)         | Eski texnologiya (.NET Framework) |
| **Litsenziya**        | Open Source + Tijorat             | Faqat Visual Studio bilan         |
| **Qo'llash sohasi**   | Desktop, Embedded, Mobile         | Faqat Windows desktop             |

---

## 11-bob. Amaliy loyiha — Talabalar boshqaruv tizimi (Qt)

### 11.1. Loyiha tuzilishi

Quyidagi dastur `QMainWindow` + `QTableWidget` + `QDialog` yordamida talabalar ro'yxatini boshqaradi:

```cpp
// main.cpp
#include <QApplication>
#include "mainwindow.h"

int main(int argc, char *argv[]) {
    QApplication app(argc, argv);

    // Qorong'i stil
    app.setStyleSheet(R"(
        * { background-color: #1e1e2e; color: #cdd6f4; font-size: 14px; }
        QPushButton {
            background-color: #89b4fa; color: #1e1e2e;
            border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold;
        }
        QPushButton:hover { background-color: #74c7ec; }
        QLineEdit, QSpinBox, QDoubleSpinBox, QComboBox {
            background-color: #313244; border: 1px solid #45475a;
            padding: 6px; border-radius: 4px;
        }
        QTableWidget {
            gridline-color: #45475a; background-color: #1e1e2e;
            alternate-background-color: #313244;
        }
        QHeaderView::section { background-color: #45475a; padding: 6px; }
    )");

    MainWindow oyna;
    oyna.show();
    return app.exec();
}

// mainwindow.h
#pragma once
#include <QMainWindow>
#include <QTableWidget>
#include <QJsonArray>

class MainWindow : public QMainWindow {
    Q_OBJECT

public:
    MainWindow(QWidget *parent = nullptr);

private slots:
    void talabaqoshish();
    void talabaOchirish();
    void qidirish(const QString &matn);
    void saqlash();
    void yuklash();

private:
    QTableWidget *jadval;
    QLineEdit *qidiruvMaydoni;
    QString faylNomi = "talabalar.json";
};

// mainwindow.cpp
#include "mainwindow.h"
#include <QVBoxLayout>
#include <QHBoxLayout>
#include <QPushButton>
#include <QLineEdit>
#include <QLabel>
#include <QDialog>
#include <QFormLayout>
#include <QSpinBox>
#include <QDoubleSpinBox>
#include <QComboBox>
#include <QMessageBox>
#include <QFile>
#include <QJsonDocument>
#include <QJsonObject>
#include <QJsonArray>
#include <QHeaderView>

MainWindow::MainWindow(QWidget *parent) : QMainWindow(parent) {
    setWindowTitle("Talabalar Boshqaruv Tizimi");
    resize(900, 600);

    QWidget *markaz = new QWidget(this);
    QVBoxLayout *asosiy = new QVBoxLayout(markaz);

    // Qidiruv paneli
    QHBoxLayout *panel = new QHBoxLayout;
    qidiruvMaydoni = new QLineEdit;
    qidiruvMaydoni->setPlaceholderText("Qidirish...");
    connect(qidiruvMaydoni, &QLineEdit::textChanged, this, &MainWindow::qidirish);
    panel->addWidget(qidiruvMaydoni);

    QPushButton *qoshishBtn = new QPushButton("+ Qo'shish");
    connect(qoshishBtn, &QPushButton::clicked, this, &MainWindow::talabaqoshish);
    panel->addWidget(qoshishBtn);

    QPushButton *ochirishBtn = new QPushButton("O'chirish");
    ochirishBtn->setStyleSheet("background-color: #f38ba8; color: #1e1e2e;");
    connect(ochirishBtn, &QPushButton::clicked, this, &MainWindow::talabaOchirish);
    panel->addWidget(ochirishBtn);
    asosiy->addLayout(panel);

    // Jadval
    jadval = new QTableWidget(0, 5, this);
    jadval->setHorizontalHeaderLabels({"Ism", "Familiya", "Yosh", "Fakultet", "GPA"});
    jadval->horizontalHeader()->setStretchLastSection(true);
    jadval->setAlternatingRowColors(true);
    jadval->setSelectionBehavior(QAbstractItemView::SelectRows);
    asosiy->addWidget(jadval);

    setCentralWidget(markaz);
    yuklash();
}

void MainWindow::talabaqoshish() {
    QDialog dialog(this);
    dialog.setWindowTitle("Yangi talaba");
    QFormLayout forma(&dialog);

    QLineEdit *ism = new QLineEdit;
    QLineEdit *familiya = new QLineEdit;
    QSpinBox *yosh = new QSpinBox; yosh->setRange(16, 60); yosh->setValue(20);
    QComboBox *fakultet = new QComboBox;
    fakultet->addItems({"Informatika", "Matematika", "Fizika", "Kimyo", "Biologiya"});
    QDoubleSpinBox *gpa = new QDoubleSpinBox;
    gpa->setRange(0, 4.0); gpa->setSingleStep(0.1); gpa->setValue(3.0);

    forma.addRow("Ism:", ism);
    forma.addRow("Familiya:", familiya);
    forma.addRow("Yosh:", yosh);
    forma.addRow("Fakultet:", fakultet);
    forma.addRow("GPA:", gpa);

    QPushButton *saqlash = new QPushButton("Saqlash");
    forma.addRow(saqlash);
    connect(saqlash, &QPushButton::clicked, &dialog, &QDialog::accept);

    if (dialog.exec() == QDialog::Accepted && !ism->text().isEmpty()) {
        int qator = jadval->rowCount();
        jadval->insertRow(qator);
        jadval->setItem(qator, 0, new QTableWidgetItem(ism->text()));
        jadval->setItem(qator, 1, new QTableWidgetItem(familiya->text()));
        jadval->setItem(qator, 2, new QTableWidgetItem(QString::number(yosh->value())));
        jadval->setItem(qator, 3, new QTableWidgetItem(fakultet->currentText()));
        jadval->setItem(qator, 4, new QTableWidgetItem(QString::number(gpa->value())));
        this->saqlash();
    }
}

void MainWindow::talabaOchirish() {
    int qator = jadval->currentRow();
    if (qator >= 0) {
        auto javob = QMessageBox::question(this, "Tasdiqlash", "O'chirilsinmi?");
        if (javob == QMessageBox::Yes) {
            jadval->removeRow(qator);
            saqlash();
        }
    }
}

void MainWindow::qidirish(const QString &matn) {
    for (int i = 0; i < jadval->rowCount(); i++) {
        bool mosKeladi = false;
        for (int j = 0; j < jadval->columnCount(); j++) {
            if (jadval->item(i, j) &&
                jadval->item(i, j)->text().contains(matn, Qt::CaseInsensitive)) {
                mosKeladi = true;
                break;
            }
        }
        jadval->setRowHidden(i, !mosKeladi);
    }
}

void MainWindow::saqlash() {
    QJsonArray massiv;
    for (int i = 0; i < jadval->rowCount(); i++) {
        QJsonObject obj;
        obj["ism"] = jadval->item(i, 0)->text();
        obj["familiya"] = jadval->item(i, 1)->text();
        obj["yosh"] = jadval->item(i, 2)->text().toInt();
        obj["fakultet"] = jadval->item(i, 3)->text();
        obj["gpa"] = jadval->item(i, 4)->text().toDouble();
        massiv.append(obj);
    }
    QFile fayl(faylNomi);
    if (fayl.open(QIODevice::WriteOnly)) {
        fayl.write(QJsonDocument(massiv).toJson());
    }
}

void MainWindow::yuklash() {
    QFile fayl(faylNomi);
    if (!fayl.open(QIODevice::ReadOnly)) return;
    QJsonArray massiv = QJsonDocument::fromJson(fayl.readAll()).array();
    for (const QJsonValue &val : massiv) {
        QJsonObject obj = val.toObject();
        int qator = jadval->rowCount();
        jadval->insertRow(qator);
        jadval->setItem(qator, 0, new QTableWidgetItem(obj["ism"].toString()));
        jadval->setItem(qator, 1, new QTableWidgetItem(obj["familiya"].toString()));
        jadval->setItem(qator, 2, new QTableWidgetItem(QString::number(obj["yosh"].toInt())));
        jadval->setItem(qator, 3, new QTableWidgetItem(obj["fakultet"].toString()));
        jadval->setItem(qator, 4, new QTableWidgetItem(QString::number(obj["gpa"].toDouble())));
    }
}
```

---

## 12-bob. Xulosa va tavsiyalar

### 12.1. Qt va Windows Forms — yakuniy qiyosiy jadval

| **Mezon**          | **Qt**                               | **Windows Forms**              |
| ------------------ | ------------------------------------ | ------------------------------ |
| **Kross-platform** | ✅ Ha (Win, Mac, Linux, Mobile)       | ❌ Faqat Windows                |
| **Zamonaviylik**   | ✅ Faol (Qt 6, 2024+)                 | ❌ Eski (.NET Framework)        |
| **C++ standarti**  | ✅ ISO C++17                          | ❌ C++/CLI (kengaytma)          |
| **Ekotizim**       | ✅ Juda boy (Network, SQL, QML)       | ⚠️ Cheklangan                  |
| **Stil tizimi**    | ✅ QSS (CSS ga o'xshash)              | ⚠️ Cheklangan                  |
| **Bozorda talab**  | ✅ Yuqori (embedded, desktop, mobile) | ⚠️ Past (faqat eski loyihalar) |

### 12.2. Qt ni o'rganish yo'l xaritasi (Roadmap)

1. **Boshlang'ich:** `QWidget`, asosiy elementlar, layout, signal-slot.
2. **O'rta:** Qt Designer, hodisalar, QSS, `QFile`/`QJsonDocument`.
3. **Ilg'or:** `QML`/Qt Quick, `Model/View`, `QThread`, `QNetwork`, `QSql`.
4. **Professional:** Custom widget yaratish, plugin arxitekturasi, Qt Test.

### 12.3. Eng ko'p yo'l qo'yiladigan xatolar

1. **`Q_OBJECT`** **makrosini unutish** — signal-slot mexanizmi ishlamaydi. Kompilyatsiya xatosi yoki runtime xatosi kelib chiqadi.
2. **Parent bermaslik** — `new QWidget` bilan yaratilgan ob'yektga parent berilmasa, xotira sizishi (memory leak) sodir bo'ladi.
3. **Eski** **`SIGNAL/SLOT`** **makroslarini ishlatish** — xatolar faqat runtime da aniqlanadi. Zamonaviy funksiya ko'rsatkichi sintaksisini ishlating.
4. **Layout ishlatmaslik** — absolyut pozitsiya bilan joylashtirilgan elementlar turli ekran o'lchamlarida buziladi.
5. **Event Loop ni bloklash** — uzoq davom etadigan amalni asosiy oqimda (main thread) bajarish interfeysni "muzlatadi". Bunday amallar uchun `QThread` yoki `QtConcurrent` ishlating.

### 12.4. Mustaqil mashqlar

**1-mashq (oson):** Oddiy kalkulyator yarating: ikkita `QLineEdit` (sonlar uchun), to'rtta `QPushButton` (+, -, *, /), va natija uchun `QLabel`. Layout bilan chiroyli joylashtiring.

**2-mashq (o'rta):** To-Do List (vazifalar ro'yxati) dasturini yarating. `QListWidget` da vazifalar ko'rsinadi. Yangi vazifa qo'shish, bajarilgan deb belgilash (`QCheckBox`) va o'chirish imkoniyati bo'lsin. JSON faylga saqlash va yuklash amalga oshirilsin.

**3-mashq (murakkab):** 11-bobdagi Talabalar tizimiga quyidagilarni qo'shing: `QMenuBar` bilan menyu (Fayl → Yangi/Saqlash/Chiqish), ustunlar bo'yicha saralash imkoniyati, va statistika oynasi (`QDialog` da o'rtacha GPA, talabalar soni va fakultet bo'yicha taqsimot).

**4-mashq (qo'shimcha):** Oddiy matn muharriri (Notepad) yarating: `QTextEdit`, menyu (Yangi, Ochish, Saqlash, Saqlash sifatida), `QFileDialog` bilan fayl tanlash, va `QStatusBar` da fayl nomi va satrlar sonini ko'rsating.
