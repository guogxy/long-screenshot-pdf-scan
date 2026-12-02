(() => {
  const ORDER = ["zh", "zh-Hant", "en", "fr", "it", "es", "de", "ru", "ja", "ko"];
  const NATIVE_SUBDIRS = { "zh": "", "zh-Hant": "zh-Hant", "en": "en", "ja": "ja", "ko": "ko", "es": "es" };
  const DICT = {
  "zh": {
    "shotDir": "zh-Hans",
    "storeUrl": "https://apps.apple.com/hk/app/id6838550403",
    "brand": "长截图与 PDF 扫描",
    "navHome": "官网",
    "navPrivacy": "隐私政策",
    "navSupport": "支持",
    "h1": "拼接长截图，<br>扫描纸面文档。",
    "heroP": "拼接连续截图，扫描多页文件，在同一份文档中保留原文和译文。适用于 iPhone 和 iPad。",
    "cta1": "前往 App Store 下载",
    "cta2": "看看应用如何工作",
    "storeNote": "需 iOS 18 或 iPadOS 18 及以上版本。下载链接打开港区 App Store，能否下载取决于 Apple 账户地区。",
    "screensH2": "看看应用如何工作",
    "figs": [
      "长截图接缝",
      "多页扫描",
      "双语预览"
    ],
    "feats": [
      [
        "长截图拼接",
        "从照片、文件或录屏选取画面，自动建议重叠位置，再点接缝微调。导出长图或分页 PDF。"
      ],
      [
        "多页 PDF 扫描",
        "连续拍摄或导入多页文档。自动找边，可手动调整四角和曲面，批量应用黑白、灰度或彩色增强。"
      ],
      [
        "整页翻译与双语排版",
        "识别整页或所选文字，可用 Apple 翻译或应用离线翻译。把译文放在对应原文下方，同时预览和导出。不同语种需要相应语言模型。"
      ],
      [
        "PDF 拆分与合并",
        "按页码拆分，调整文件顺序后合并。导出时可按用途选择原始大小、标准或小文件。"
      ],
      [
        "整理与备份",
        "用文件夹归类项目，重命名后继续编辑。可保留原件并导出可编辑备份。"
      ],
      [
        "订阅与恢复购买",
        "使用本 App 需要订阅 Scan Pro，可选月付或年付。符合资格的用户可免费试用全部功能 7 天。试用结束后按所选价格自动续费。可在 Apple 账户设置中取消，若不想续费，请在试用结束前至少 24 小时取消。"
      ]
    ],
    "subDir": "",
    "docNotice": ""
  },
  "zh-Hant": {
    "shotDir": "zh-Hant",
    "storeUrl": "https://apps.apple.com/tw/app/id6838550403",
    "brand": "長截圖與 PDF 掃描",
    "navHome": "官網",
    "navPrivacy": "隱私權政策",
    "navSupport": "支援",
    "h1": "拼接長截圖，<br>掃描紙本文件。",
    "heroP": "拼接連續截圖、掃描多頁文件，並在同一份文件中保留原文與譯文。適用於 iPhone 和 iPad。",
    "cta1": "前往 App Store 下載",
    "cta2": "看看 App 如何運作",
    "storeNote": "需要 iOS 18 或 iPadOS 18 以上版本。",
    "screensH2": "看看 App 如何運作",
    "figs": [
      "長截圖接縫",
      "多頁掃描",
      "雙語預覽"
    ],
    "feats": [
      [
        "長截圖拼接",
        "從照片、檔案或螢幕錄影選取畫面。自動建議重疊處，再點按接縫微調。可匯出長圖或分頁 PDF。"
      ],
      [
        "多頁 PDF 掃描",
        "連續拍攝或匯入多頁文件。自動找邊，可手動調整四角與曲面，並批次套用黑白、灰階或彩色增強。"
      ],
      [
        "整頁翻譯和雙語排版",
        "辨識整頁或選取的文字，可選 Apple 翻譯或 App 離線翻譯。譯文位於對應原文下方，可預覽及匯出。語言組合依已安裝的模型而定。"
      ],
      [
        "PDF 拆分與合併",
        "按頁碼拆分，調整檔案順序後合併。匯出時可選原始大小、標準或小檔案。"
      ],
      [
        "整理與備份",
        "使用資料夾整理專案，重新命名後繼續編輯。可保留原件並匯出可編輯備份。"
      ],
      [
        "訂閱與回復購買",
        "使用本 App 需要訂閱 Scan Pro，可選月繳或年繳。符合資格的使用者可免費試用全部功能 7 天。試用期滿後會依所選價格自動續訂。若不想續訂，請在試用結束前至少 24 小時到 Apple 帳號設定取消。"
      ]
    ],
    "subDir": "zh-Hant",
    "docNotice": ""
  },
  "en": {
    "shotDir": "en",
    "storeUrl": "https://apps.apple.com/us/app/id6838550403",
    "brand": "Long Screenshot &amp; PDF Scan",
    "navHome": "Home",
    "navPrivacy": "Privacy Policy",
    "navSupport": "Support",
    "h1": "Make one clear document from many pieces.",
    "heroP": "Stitch scrolling captures, scan multipage PDFs, and keep the original and translated text together. For iPhone and iPad.",
    "cta1": "Download on the App Store",
    "cta2": "See the app in action",
    "storeNote": "Requires iOS 18 or iPadOS 18 or later.",
    "screensH2": "See the app in action",
    "figs": [
      "Stitch seams",
      "Multipage scan",
      "Bilingual preview"
    ],
    "feats": [
      [
        "Stitch long screenshots",
        "Choose images, files or frames from a screen recording. Use suggested overlaps, adjust seams directly, and export a long image or paginated PDF."
      ],
      [
        "Scan multipage PDFs",
        "Capture or import several pages. Review automatic edge detection, adjust corners and curved pages, and batch-apply color, grayscale or black-and-white enhancement."
      ],
      [
        "Translate and keep both languages",
        "Recognize a whole page or selected text. Choose Apple Translation or the app’s offline engine. Preview and export translated text directly beneath the original. Availability depends on language models."
      ],
      [
        "Split and merge PDFs",
        "Split by page range or reorder files and merge them. Choose Original, Standard or Small File when exporting."
      ],
      [
        "Organize and back up",
        "Sort projects into folders, rename them and keep editing. Export an editable backup that retains the source files."
      ],
      [
        "Subscriptions and restoring purchases",
        "This app requires a Scan Pro subscription. Choose a monthly or annual plan. Eligible subscribers can try every feature free for seven days. Your subscription renews at the displayed price after the trial. To avoid renewal, cancel in Apple Account settings at least 24 hours before the trial ends."
      ]
    ],
    "subDir": "en",
    "docNotice": ""
  },
  "fr": {
    "shotDir": "en",
    "storeUrl": "https://apps.apple.com/us/app/id6838550403",
    "subDir": "en",
    "brand": "Long Screenshot & PDF Scan",
    "navHome": "Accueil",
    "navPrivacy": "Confidentialité",
    "navSupport": "Assistance",
    "h1": "Assemblez vos longues captures,<br>numérisez vos documents papier.",
    "heroP": "Fusionnez des captures continues, numérisez des PDF multipages et conservez texte original et traduction dans le même document. Pour iPhone et iPad.",
    "cta1": "Télécharger sur l’App Store",
    "cta2": "Voir comment l’app fonctionne",
    "storeNote": "Requiert iOS 18 ou iPadOS 18 et ultérieur. La disponibilité dépend de la région de votre compte Apple.",
    "screensH2": "Voir comment l’app fonctionne",
    "figs": [
      "Raccord de longue capture",
      "Numérisation multipage",
      "Aperçu bilingue"
    ],
    "feats": [
      [
        "Assemblage de longues captures",
        "Sélectionnez des images depuis Photos, Fichiers ou un enregistrement d’écran, ajustez chaque raccord avec précision et exportez en image longue ou PDF paginé."
      ],
      [
        "Numérisation PDF multipage",
        "Capturez ou importez plusieurs pages à la suite. Détection automatique des bords, ajustement manuel des coins et courbures, filtres noir et blanc, gris ou couleur par lot."
      ],
      [
        "Traduction de page entière et mise en page bilingue",
        "Reconnaissez toute une page ou un passage sélectionné via Apple Traduction ou la traduction hors ligne. Placez la traduction sous l’original, prévisualisez et exportez."
      ],
      [
        "Division et fusion de PDF",
        "Séparez par numéro de page, réorganisez les fichiers puis fusionnez-les. Choisissez la taille originale, standard ou compacte à l’export."
      ],
      [
        "Organisation et sauvegarde",
        "Classez vos projets dans des dossiers, renommez et reprenez l’édition à tout moment. Conservez les originaux et exportez des sauvegardes modifiables."
      ],
      [
        "Abonnement et restauration",
        "L’utilisation requiert un abonnement Scan Pro mensuel ou annuel. Les utilisateurs éligibles bénéficient d’un essai gratuit de 7 jours, renouvelé automatiquement sauf annulation au moins 24 h avant la fin."
      ]
    ],
    "docNotice": "La navigation est affichée en français. Le texte complet des pages d’assistance et de confidentialité est affiché en anglais comme version de référence."
  },
  "it": {
    "shotDir": "en",
    "storeUrl": "https://apps.apple.com/us/app/id6838550403",
    "subDir": "en",
    "brand": "Long Screenshot & PDF Scan",
    "navHome": "Home",
    "navPrivacy": "Privacy",
    "navSupport": "Supporto",
    "h1": "Unisci screenshot lunghi,<br>scansiona documenti cartacei.",
    "heroP": "Combina catture a scorrimento, scansiona PDF multipagina e mantieni testo originale e tradotto nello stesso documento. Per iPhone e iPad.",
    "cta1": "Scarica su App Store",
    "cta2": "Guarda come funziona",
    "storeNote": "Richiede iOS 18 o iPadOS 18 e successivi. La disponibilità dipende dall’area geografica del tuo account Apple.",
    "screensH2": "Guarda come funziona",
    "figs": [
      "Giunzione screenshot lungo",
      "Scansione multipagina",
      "Anteprima bilingue"
    ],
    "feats": [
      [
        "Unione di screenshot lunghi",
        "Scegli schermate da Foto, File o registrazioni schermo, perfeziona ogni giunzione ed esporta come immagine lunga o PDF suddiviso in pagine."
      ],
      [
        "Scansione PDF multipagina",
        "Acquisisci o importa più pagine di seguito. Rilevamento automatico dei bordi, regolazione manuale degli angoli e miglioramento in blocco."
      ],
      [
        "Traduzione pagina intera e layout bilingue",
        "Riconosci l’intera pagina o il testo selezionato con Apple Traduci o traduzione offline. Posiziona la traduzione sotto l’originale ed esporta insieme."
      ],
      [
        "Divisione e unione PDF",
        "Dividi per pagina, riordina i documenti e uniscili. Esporta in formato originale, standard o ridotto in base alle esigenze."
      ],
      [
        "Organizzazione e backup",
        "Organizza i progetti in cartelle, rinomina e continua a modificare quando vuoi. Conserva gli originali ed esporta backup modificabili."
      ],
      [
        "Abbonamento e ripristino acquisti",
        "L’app richiede l’abbonamento Scan Pro mensile o annuale. Gli utenti idonei possono provare tutte le funzioni gratis per 7 giorni, con rinnovo automatico salvo disdetta almeno 24 ore prima."
      ]
    ],
    "docNotice": "La navigazione è in italiano. Il testo completo delle pagine di supporto e privacy è visualizzato in inglese come riferimento."
  },
  "es": {
    "shotDir": "es",
    "storeUrl": "https://apps.apple.com/es/app/id6838550403",
    "brand": "Capturas largas y escáner PDF",
    "navHome": "Inicio",
    "navPrivacy": "Política de privacidad",
    "navSupport": "Soporte",
    "h1": "Reúne tus capturas y documentos.",
    "heroP": "Une capturas largas, escanea varias páginas y conserva el original y la traducción en el mismo documento. Para iPhone y iPad.",
    "cta1": "Descargar en el App Store",
    "cta2": "Descubre la app",
    "storeNote": "Requiere iOS 18 o iPadOS 18 o posterior.",
    "screensH2": "Descubre la app",
    "figs": [
      "Uniones de capturas",
      "Escaneo multipágina",
      "Vista bilingüe"
    ],
    "feats": [
      [
        "Capturas largas",
        "Elige imágenes, archivos o fotogramas de una grabación de pantalla. Revisa el solapamiento sugerido, ajusta las uniones y exporta una imagen larga o un PDF paginado."
      ],
      [
        "Escaneo PDF de varias páginas",
        "Captura o importa varias páginas. Revisa los bordes detectados, corrige esquinas y curvaturas y aplica mejoras de color, escala de grises o blanco y negro por lotes."
      ],
      [
        "Traducción y diseño bilingüe",
        "Reconoce una página entera o el texto seleccionado. Usa Traducción de Apple o la traducción sin conexión de la app. Previsualiza y exporta la traducción justo debajo del original. Los idiomas dependen de los modelos disponibles."
      ],
      [
        "Divide y combina PDF",
        "Divide por intervalos de páginas o reordena y combina archivos. Al exportar, elige el tamaño original, estándar o pequeño."
      ],
      [
        "Organiza y guarda copias",
        "Agrupa los proyectos en carpetas, cambia su nombre y sigue editando. Exporta una copia editable que conserva los archivos originales."
      ],
      [
        "Suscripciones y restauración de compras",
        "Para usar la app necesitas una suscripción mensual o anual a Scan Pro. Si cumples los requisitos, puedes probar todas las funciones gratis durante siete días. Al terminar la prueba, el plan se renueva automáticamente al precio indicado. Para evitar la renovación, cancela en tu cuenta de Apple al menos 24 horas antes de que termine la prueba."
      ]
    ],
    "subDir": "es",
    "docNotice": ""
  },
  "de": {
    "shotDir": "en",
    "storeUrl": "https://apps.apple.com/us/app/id6838550403",
    "subDir": "en",
    "brand": "Long Screenshot & PDF Scan",
    "navHome": "Startseite",
    "navPrivacy": "Datenschutz",
    "navSupport": "Support",
    "h1": "Lange Screenshots nahtlos verbinden,<br>Papierdokumente scannen.",
    "heroP": "Füge fortlaufende Screenshots zusammen, scanne mehrseitige PDFs und bewahre Originaltext und Übersetzung gemeinsam in einem Dokument. Für iPhone und iPad.",
    "cta1": "Im App Store laden",
    "cta2": "So funktioniert die App",
    "storeNote": "Erfordert iOS 18 oder iPadOS 18 und neuer. Die Verfügbarkeit hängt von der Region deines Apple Accounts ab.",
    "screensH2": "So funktioniert die App",
    "figs": [
      "Naht-Feinjustierung",
      "Mehrseitiger Scan",
      "Zweisprachige Vorschau"
    ],
    "feats": [
      [
        "Lange Screenshots zusammenfügen",
        "Wähle Bilder aus Fotos, Dateien oder Bildschirmaufnahmen, prüfe jede Nahtstelle und exportiere als langes Bild oder mehrseitiges PDF."
      ],
      [
        "Mehrseitiges PDF-Scannen",
        "Nimm mehrere Seiten hintereinander auf oder importiere sie. Automatische Kantenerkennung, manuelle Ecken- und Krümmungskorrektur sowie Stapelfilter."
      ],
      [
        "Ganzseitige Übersetzung & Zweisprach-Layout",
        "Erkenne ganze Seiten oder markierten Text mit Apple Übersetzen oder Offline-Übersetzung. Stelle Übersetzung direkt unter das Original und exportiere beides."
      ],
      [
        "PDF teilen und zusammenführen",
        "Nach Seitenzahlen trennen, Reihenfolge anpassen und kombinieren. Beim Export zwischen Originalgröße, Standard und kompakter Datei wählen."
      ],
      [
        "Ordnen und sichern",
        "Projekte in Ordnern strukturieren, umbenennen und später weiterbearbeiten. Originale behalten und bearbeitbare Backups exportieren."
      ],
      [
        "Abo & Käufe wiederherstellen",
        "Für die Nutzung ist ein monatliches oder jährliches Scan-Pro-Abo erforderlich. Berechtigte Nutzer können 7 Tage kostenlos testen; automatische Verlängerung, sofern nicht mindestens 24 Stunden vorher gekündigt."
      ]
    ],
    "docNotice": "Die Navigation wird auf Deutsch angezeigt. Der vollständige Text für Datenschutz und Support wird in der englischen Referenzfassung dargestellt."
  },
  "ru": {
    "shotDir": "en",
    "storeUrl": "https://apps.apple.com/us/app/id6838550403",
    "subDir": "en",
    "brand": "Long Screenshot & PDF Scan",
    "navHome": "Главная",
    "navPrivacy": "Приватность",
    "navSupport": "Поддержка",
    "h1": "Склеивайте длинные скриншоты,<br>сканируйте бумажные документы.",
    "heroP": "Объединяйте последовательные скриншоты, сканируйте многостраничные PDF и храните оригинал и перевод в одном документе. Для iPhone и iPad.",
    "cta1": "Скачать в App Store",
    "cta2": "Как работает приложение",
    "storeNote": "Требуется iOS 18 или iPadOS 18 и новее. Доступность зависит от региона вашей учётной записи Apple.",
    "screensH2": "Как работает приложение",
    "figs": [
      "Стык длинного скриншота",
      "Многостраничное сканирование",
      "Двуязычный просмотр"
    ],
    "feats": [
      [
        "Склейка длинных скриншотов",
        "Выбирайте кадры из Фото, Файлов или записи экрана, точно подправляйте стыки и экспортируйте длинное изображение или многостраничный PDF."
      ],
      [
        "Многостраничное сканирование PDF",
        "Снимайте или импортируйте страницы подряд. Автопоиск краёв, ручная правка углов и изгиба, пакетная обработка в Ч/Б, оттенках серого или цвете."
      ],
      [
        "Перевод всей страницы и двуязычная вёрстка",
        "Распознавайте всю страницу или выделенный фрагмент через Apple Перевод или офлайн-перевод, размещая перевод прямо под оригиналом."
      ],
      [
        "Разделение и объединение PDF",
        "Разбивайте по страницам, меняйте порядок и объединяйте файлы. При экспорте доступен исходный, стандартный или компактный размер."
      ],
      [
        "Организация и резервное копирование",
        "Группируйте проекты по папкам, переименовывайте и возвращайтесь к правке позже. Сохраняйте оригиналы и экспортируйте редактируемые резервные копии."
      ],
      [
        "Подписка и восстановление покупок",
        "Для работы требуется месячная или годовая подписка Scan Pro. Доступен 7-дневный бесплатный пробный период с автопродлением, если не отменить минимум за 24 часа до конца."
      ]
    ],
    "docNotice": "Навигация отображается на русском языке. Полный текст разделов поддержки и конфиденциальности представлен на английском языке."
  },
  "ja": {
    "shotDir": "ja",
    "storeUrl": "https://apps.apple.com/jp/app/id6838550403",
    "brand": "長いスクリーンショットとPDFスキャン",
    "navHome": "ホーム",
    "navPrivacy": "プライバシーポリシー",
    "navSupport": "サポート",
    "h1": "長いスクリーンショットも、紙の書類も。",
    "heroP": "スクリーンショットをつなぎ、書類をスキャンし、原文と訳文を一緒に残せます。iPhoneとiPadに対応。",
    "cta1": "App Storeでダウンロード",
    "cta2": "アプリの画面",
    "storeNote": "iOS 18またはiPadOS 18以降が必要です。",
    "screensH2": "アプリの画面",
    "figs": [
      "継ぎ目の調整",
      "複数ページスキャン",
      "対訳のプレビュー"
    ],
    "feats": [
      [
        "スクリーンショット結合",
        "写真やファイル、画面収録から画像を選択。自動で提案された重なりを確認し、継ぎ目を調整できます。長い画像や複数ページのPDFに書き出せます。"
      ],
      [
        "複数ページのPDFスキャン",
        "書類を続けて撮影、または読み込み。自動検出した輪郭、四隅やページの湾曲を調整し、カラー、グレースケール、白黒補正をまとめて適用できます。"
      ],
      [
        "ページ翻訳と対訳レイアウト",
        "ページ全体または選んだ文字を認識。Apple翻訳またはアプリのオフライン翻訳で、原文の直下に訳文を並べ、プレビューや書き出しができます。対応言語はモデルによって異なります。"
      ],
      [
        "PDFの分割と結合",
        "ページ範囲で分割し、ファイルの順序を整えて結合。書き出し時に元のサイズ、標準、小さいファイルを選べます。"
      ],
      [
        "整理とバックアップ",
        "フォルダで整理し、名前を変更して編集を継続。原本を含む編集可能なバックアップを書き出せます。"
      ],
      [
        "サブスクリプションと購入の復元",
        "アプリの利用には Scan Pro の月額または年額プランが必要です。対象の方はすべての機能を7日間無料でお試しいただけます。体験終了後は表示料金で自動更新されます。更新を希望しない場合は、体験終了の24時間以上前に Apple Account の設定で解約してください。"
      ]
    ],
    "subDir": "ja",
    "docNotice": ""
  },
  "ko": {
    "shotDir": "ko",
    "storeUrl": "https://apps.apple.com/kr/app/id6838550403",
    "brand": "긴 스크린샷 및 PDF 스캔",
    "navHome": "홈",
    "navPrivacy": "개인정보 처리방침",
    "navSupport": "지원",
    "h1": "흩어진 화면과 문서를 한 곳에.",
    "heroP": "스크린샷을 연결하고 여러 페이지를 스캔한 뒤 원문과 번역을 함께 보관하세요. iPhone과 iPad에서 사용할 수 있습니다.",
    "cta1": "App Store에서 다운로드",
    "cta2": "앱 화면 살펴보기",
    "storeNote": "iOS 18 또는 iPadOS 18 이상이 필요합니다.",
    "screensH2": "앱 화면 살펴보기",
    "figs": [
      "스크린샷 연결선",
      "여러 페이지 스캔",
      "이중 언어 미리보기"
    ],
    "feats": [
      [
        "긴 스크린샷 연결",
        "사진, 파일 또는 화면 기록에서 이미지를 선택합니다. 겹치는 위치를 확인해 연결선을 조절하고 긴 이미지나 여러 페이지의 PDF로 내보낼 수 있습니다."
      ],
      [
        "여러 페이지 PDF 스캔",
        "문서를 연속 촬영하거나 가져옵니다. 자동 감지한 테두리, 모서리와 휘어진 페이지를 조정하고 색상, 회색조, 흑백 보정을 한꺼번에 적용합니다."
      ],
      [
        "전체 페이지 번역과 이중 언어 배치",
        "페이지 전체 또는 선택한 문자를 인식합니다. Apple 번역 또는 앱의 오프라인 번역을 사용해 원문 아래 번역을 배치하고 미리 보거나 내보낼 수 있습니다. 지원 언어는 모델에 따라 달라집니다."
      ],
      [
        "PDF 분할 및 병합",
        "페이지 범위로 나누거나 순서를 조정해 합칩니다. 내보낼 때 원본 크기, 표준, 작은 파일을 선택할 수 있습니다."
      ],
      [
        "정리와 백업",
        "폴더로 프로젝트를 정리하고 이름을 바꿔 계속 편집하세요. 원본을 포함하는 편집 가능한 백업을 내보낼 수 있습니다."
      ],
      [
        "구독 및 구입 복원",
        "앱을 사용하려면 스캔 Pro 월간 또는 연간 구독이 필요합니다. 이용 자격을 충족하면 모든 기능을 7일간 무료로 체험할 수 있습니다. 체험이 끝나면 표시된 요금으로 자동 갱신됩니다. 갱신을 원하지 않으면 체험이 끝나기 최소 24시간 전에 Apple 계정 설정에서 취소하세요."
      ]
    ],
    "subDir": "ko",
    "docNotice": ""
  }
};

  function norm(raw) {
    if (!raw) return null;
    const s = String(raw).trim();
    if (ORDER.includes(s)) return s;
    const low = s.toLowerCase();
    if (low === "zh-tw" || low === "zh-hk" || low === "zh-mo" || low.includes("hant")) return "zh-Hant";
    if (low.startsWith("zh")) return "zh";
    for (const code of ["en", "fr", "it", "es", "de", "ru", "ja", "ko"]) {
      if (low.startsWith(code)) return code;
    }
    return null;
  }

  function pageInfo() {
    const html = document.documentElement;
    return {
      prefix: html.getAttribute("data-root-prefix") || "./",
      kind: html.getAttribute("data-page-kind") || "index",
      dirLocale: html.getAttribute("data-dir-locale") || "zh"
    };
  }

  function resolveInitial(info) {
    const params = new URLSearchParams(window.location.search);
    const q = norm(params.get("lang"));
    if (q) return q;
    if (info.dirLocale && info.dirLocale !== "zh") return info.dirLocale;
    try {
      const saved = norm(localStorage.getItem("lsps_lang"));
      if (saved) return saved;
    } catch (_) {}
    return norm(navigator.language || info.dirLocale) || info.dirLocale || "zh";
  }

  function buildPageHref(prefix, subDir, fileName, lang) {
    const base = prefix + (subDir ? subDir + "/" : "") + fileName;
    return base + "?lang=" + encodeURIComponent(lang);
  }

  function apply(lang, updateUrl) {
    const active = norm(lang) || "zh";
    const dict = DICT[active] || DICT.en;
    const info = pageInfo();
    const targetSub = (active in NATIVE_SUBDIRS) ? NATIVE_SUBDIRS[active] : "en";

    // On privacy/support pages, route to the exact localized legal/support page when needed
    if (info.kind !== "index") {
      const currentSub = NATIVE_SUBDIRS[info.dirLocale] !== undefined ? NATIVE_SUBDIRS[info.dirLocale] : "";
      if (updateUrl && currentSub !== targetSub) {
        try { localStorage.setItem("lsps_lang", active); } catch (_) {}
        window.location.href = buildPageHref(info.prefix, targetSub, info.kind + ".html", active);
        return;
      }
    }

    document.documentElement.lang = active === "zh" ? "zh-Hans" : active;
    document.documentElement.setAttribute("data-ui-lang", active);
    try { localStorage.setItem("lsps_lang", active); } catch (_) {}

    document.querySelectorAll("[data-lang-select]").forEach((sel) => {
      if (sel.value !== active) sel.value = active;
    });

    // Update header & footer brand + nav labels
    const brandSpan = document.querySelector("header .brand span");
    if (brandSpan) brandSpan.textContent = dict.brand;
    const footBrand = document.querySelector("footer .footer-top > span");
    if (footBrand) footBrand.textContent = dict.brand;

    document.querySelectorAll("header nav a, footer .footer-top nav a").forEach((a) => {
      const raw = a.getAttribute("data-base-href") || a.getAttribute("href") || "";
      a.setAttribute("data-base-href", raw);
      if (raw.includes("privacy.html")) {
        a.textContent = dict.navPrivacy;
        a.setAttribute("href", buildPageHref(info.prefix, targetSub, "privacy.html", active));
      } else if (raw.includes("support.html")) {
        a.textContent = dict.navSupport;
        a.setAttribute("href", buildPageHref(info.prefix, targetSub, "support.html", active));
      } else if (raw.includes("index.html")) {
        a.textContent = dict.navHome;
        a.setAttribute("href", buildPageHref(info.prefix, targetSub, "index.html", active));
      }
    });

    const brandLink = document.querySelector("header a.brand");
    if (brandLink) {
      brandLink.setAttribute("href", buildPageHref(info.prefix, targetSub, "index.html", active));
    }

    // Update homepage full content & localized screenshots in 0ms
    if (info.kind === "index") {
      document.title = dict.brand;
      const h1 = document.querySelector(".hero h1");
      if (h1) h1.innerHTML = dict.h1;
      const heroP = document.querySelector(".hero > div > p:not(.store-note)");
      if (heroP) heroP.textContent = dict.heroP;
      const cta1 = document.querySelector(".hero-actions a.primary");
      if (cta1) { cta1.textContent = dict.cta1; cta1.setAttribute("href", dict.storeUrl); }
      const cta2 = document.querySelector(".hero-actions a[href='#screens']");
      if (cta2) cta2.textContent = dict.cta2;
      const note = document.querySelector(".hero .store-note");
      if (note) note.textContent = dict.storeNote;

      const shotBase = info.prefix + "assets/" + dict.shotDir + "/";
      const heroImg = document.querySelector(".hero-preview img");
      if (heroImg) heroImg.setAttribute("src", shotBase + "01-home.webp");

      const screensH2 = document.getElementById("screens");
      if (screensH2) screensH2.textContent = dict.screensH2;

      const files = ["02-stitch.webp", "03-scan.webp", "04-bilingual.webp"];
      document.querySelectorAll(".gallery figure").forEach((fig, idx) => {
        const a = fig.querySelector("a");
        const img = fig.querySelector("img");
        const cap = fig.querySelector("figcaption");
        if (a && files[idx]) a.setAttribute("href", shotBase + files[idx]);
        if (img && files[idx]) {
          img.setAttribute("src", shotBase + files[idx]);
          if (dict.figs[idx]) img.setAttribute("alt", dict.figs[idx]);
        }
        if (cap && dict.figs[idx]) cap.textContent = dict.figs[idx];
      });

      document.querySelectorAll(".features li").forEach((li, idx) => {
        if (!dict.feats[idx]) return;
        const h3 = li.querySelector("h3");
        const p = li.querySelector("p");
        if (h3) h3.textContent = dict.feats[idx][0];
        if (p) p.textContent = dict.feats[idx][1];
      });
    } else {
      const prose = document.querySelector("main.prose, .prose");
      if (prose) {
        let notice = document.getElementById("lsps-lang-notice");
        if (!notice) {
          notice = document.createElement("p");
          notice.id = "lsps-lang-notice";
          notice.className = "lang-notice";
          const h1 = prose.querySelector("h1");
          if (h1 && h1.nextSibling) prose.insertBefore(notice, h1.nextSibling);
          else prose.prepend(notice);
        }
        if (dict.docNotice) {
          notice.textContent = dict.docNotice;
          notice.style.display = "block";
        } else {
          notice.style.display = "none";
        }
      }
    }

    // Highlight active footer language link
    document.querySelectorAll("footer .languages a").forEach((a) => {
      const l = norm(a.getAttribute("data-lang-code") || a.getAttribute("lang"));
      if (l === active) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", active);
      window.history.replaceState({}, "", url.toString());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const info = pageInfo();
    apply(resolveInitial(info), false);

    document.querySelectorAll("[data-lang-select]").forEach((sel) => {
      sel.addEventListener("change", () => apply(sel.value, true));
    });

    // Make footer language links switch instantaneously without page reload!
    document.querySelectorAll("footer .languages a").forEach((a) => {
      a.addEventListener("click", (e) => {
        const l = norm(a.getAttribute("data-lang-code") || a.getAttribute("lang"));
        if (!l) return;
        e.preventDefault();
        apply(l, true);
      });
    });
  });
})();
