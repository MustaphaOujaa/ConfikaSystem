export const GUARANTEE_TRANSLATIONS = {
  ar: {
    dir: 'rtl',
    langLabel: 'العربية (للمغاربة)',
    pageTitle: 'بطاقة الضمان',
    pageSubtitle: 'إنشاء وتعبئة استمارة الضمان للزبون',
    brandTagline: 'CONFIANCE • QUALITÉ • PERFORMANCE',
    docTitle: 'بطاقة الضمان',
    docSubtitle: 'BON DE GARANTIE',

    // Sections
    clientSection: 'معلومات الزبون',
    deviceSection: 'معلومات الجهاز / المنتج',
    durationSection: 'مدة الضمان',
    accessoriesSection: 'الملحقات المسلمة',
    termsSection: 'شروط وأحكام الضمان',

    // Client fields
    clientName: 'الاسم الكامل',
    clientNamePlaceholder: 'مثال: محمد العلمي',
    clientPhone: 'رقم الهاتف',
    clientPhonePlaceholder: 'مثال: 0612345678',
    clientCin: 'رقم البطاقة الوطنية / جواز السفر',
    clientCinPlaceholder: 'مثال: AB123456',

    // Device fields
    deviceType: 'نوع الجهاز / المنتج',
    deviceTypes: {
      phone: 'هاتف (Smartphone)',
      laptop: 'حاسوب محمول (PC Portable)',
      desktop: 'حاسوب مكتبي (PC Bureau)',
      tablet: 'لوحة إلكترونية (Tablette)',
      smartwatch: 'ساعة ذكية (Smartwatch)',
      accessories: 'إكسسوارات (Accessoires)',
      other: 'أخرى (كتابة يدوية)',
    },
    customDeviceType: 'حدد نوع المنتج المباع',
    customDevicePlaceholder: 'مثال: سماعات AirPods، شاشة، طابعة...',
    deviceBrand: 'الماركة',
    deviceBrandPlaceholder: 'اختر أو اكتب الماركة (Apple, Samsung, HP...)',
    deviceModel: 'الموديل',
    deviceModelPlaceholder: 'مثال: iPhone 14 Pro / HP EliteBook 840',
    deviceImeiRequired: 'رقم IMEI',
    deviceImeiPlaceholder: 'أدخل رقم IMEI (15 رقماً)',
    deviceSerialOptional: 'الرقم التسلسلي (S/N) أو IMEI (اختياري)',
    deviceSerialPlaceholder: 'أدخل الرقم التسلسلي إن وجد',
    deviceCondition: 'حالة الجهاز',
    conditions: {
      excellent: 'ممتازة',
      good: 'جيدة',
      used_marks: 'بها آثار استعمال',
    },

    // Duration & Date
    warrantyDuration: 'مدة الضمان',
    monthsUnit: 'أشهر',
    monthSingular: 'شهر',
    customMonths: 'مدة أخرى (بالأشهر)',
    startDate: 'تاريخ بداية الضمان',
    endDatePreview: 'تاريخ انتهاء الضمان (تلقائي)',

    // Accessories
    accessories: {
      charger: 'الشاحن',
      cable: 'كابل الشحن',
      case: 'جراب / حقيبة حماية',
      other: 'أخرى',
    },
    otherAccessoryPlaceholder: 'حدد الملحقات الأخرى المسلمة...',

    // Editable Terms
    terms: [
      'يضمن المحل للأعطال التقنية غير الناتجة عن سوء الاستعمال أو السقوط أو السوائل.',
      'لا يشمل الضمان أي ضرر ناتج عن إصلاح لدى جهة غير معتمدة.',
      'يجب على الزبون الحفاظ على الجهاز واستعماله بطريقة سليمة.',
      'الضمان لا يغطي الخدوش والكسر والتلف الناتج عن الاستعمال العادي.',
      'يتم إلغاء الضمان في حالة عدم الالتزام بالشروط المذكورة أعلاه.',
      'يقر الزبون بأنه عاين الجهاز وجربه ويوافق على شروط الضمان.',
    ],
    addCondition: 'إضافة شرط',
    resetConditions: 'استعادة الشروط الافتراضية',
    conditionPlaceholder: 'اكتب نص الشرط هنا...',
    conditionsSizeHint: 'للحفاظ على الطباعة في صفحة واحدة، الحد الأقصى',
    conditionsCountLabel: 'الشروط',
    charBudgetLabel: 'الأحرف',
    removeConditionTitle: 'حذف هذا الشرط',
    declarationText:
      'أقر بأنني اطلعت على شروط الضمان المذكورة أعلاه، وتوصلت بالمعلومات المتعلقة بحالة الجهاز، وأوافق على مقتضياتها.',

    // Actions & Validation
    resetBtn: 'مسح النموذج',
    submitBtn: 'حفظ ومعاينة بطاقة الضمان',
    showTerms: 'تعديل / عرض الشروط',
    hideTerms: 'إخفاء الشروط',
    requiredMark: '*',
    validation: {
      clientName: 'يرجى إدخال الاسم الكامل للزبون.',
      clientPhone: 'يرجى إدخال رقم هاتف الزبون.',
      customDeviceType: 'يرجى تحديد نوع المنتج المباع.',
      deviceBrand: 'يرجى إدخال ماركة الجهاز.',
      deviceModel: 'يرجى إدخال موديل الجهاز.',
      deviceImei: 'رقم IMEI إلزامي بالنسبة للهواتف.',
      startDate: 'يرجى تحديد تاريخ بداية الضمان.',
      duration: 'يرجى تحديد مدة ضمان صالحة (شهر واحد على الأقل).',
      termsEmpty: 'يرجى كتابة شرط واحد على الأقل أو إزالة السطور الفارغة.',
      termsTooLong: 'تجاوزت الشروط الحد الأقصى المسموح به للطباعة في صفحة واحدة.',
    },
    savedNotice: 'تم تجهيز بيانات بطاقة الضمان بنجاح! (جاهز للخطوة التالية: الطباعة والحفظ في النظام)',
    footerSlogan: 'اختيارك الذكي ... هو راحتك معنا',
  },

  fr: {
    dir: 'ltr',
    langLabel: 'Français (Étrangers)',
    pageTitle: 'Bon de Garantie',
    pageSubtitle: 'Créer et remplir le formulaire de garantie produit pour le client',
    brandTagline: 'CONFIANCE • QUALITÉ • PERFORMANCE',
    docTitle: 'BON DE GARANTIE',
    docSubtitle: 'بطاقة الضمان',

    // Sections
    clientSection: 'Informations du Client',
    deviceSection: 'Informations du Produit / Appareil',
    durationSection: 'Durée de Garantie',
    accessoriesSection: 'Accessoires Remis',
    termsSection: 'Conditions Générales de Garantie',

    // Client fields
    clientName: 'Nom complet',
    clientNamePlaceholder: 'Ex: Jean Dupont',
    clientPhone: 'Téléphone',
    clientPhonePlaceholder: 'Ex: +212 6 12 34 56 78',
    clientCin: 'N° CIN / Passeport',
    clientCinPlaceholder: 'Ex: Passeport / CIN',

    // Device fields
    deviceType: "Nature de l'appareil / Produit",
    deviceTypes: {
      phone: 'Téléphone (Smartphone)',
      laptop: 'PC Portable',
      desktop: 'PC Bureau',
      tablet: 'Tablette',
      smartwatch: 'Montre connectée (Smartwatch)',
      accessories: 'Accessoires',
      other: 'Autre (saisie libre)',
    },
    customDeviceType: 'Préciser le produit vendu',
    customDevicePlaceholder: 'Ex: Écouteurs AirPods, Écran, Imprimante...',
    deviceBrand: 'Marque',
    deviceBrandPlaceholder: 'Choisir ou saisir (Apple, Samsung, HP...)',
    deviceModel: 'Modèle',
    deviceModelPlaceholder: 'Ex: iPhone 14 Pro / HP EliteBook 840',
    deviceImeiRequired: 'Numéro IMEI',
    deviceImeiPlaceholder: 'Saisir le numéro IMEI (15 chiffres)',
    deviceSerialOptional: 'N° de série (S/N) ou IMEI (optionnel)',
    deviceSerialPlaceholder: 'Saisir le numéro de série si disponible',
    deviceCondition: "État de l'appareil",
    conditions: {
      excellent: 'Excellent',
      good: 'Bon',
      used_marks: "Traces d'utilisation",
    },

    // Duration & Date
    warrantyDuration: 'Durée de garantie',
    monthsUnit: 'mois',
    monthSingular: 'mois',
    customMonths: 'Autre durée (en mois)',
    startDate: 'Date de début de garantie',
    endDatePreview: 'Date de fin estimée',

    // Accessories
    accessories: {
      charger: 'Chargeur',
      cable: 'Câble de charge',
      case: 'Coque / Sacoche de protection',
      other: 'Autres',
    },
    otherAccessoryPlaceholder: 'Préciser les autres accessoires remis...',

    // Editable Terms
    terms: [
      'Le magasin garantit les pannes techniques non causées par une mauvaise utilisation, une chute ou un liquide.',
      "La garantie ne couvre aucun dommage résultant d'une réparation effectuée par un service non agréé.",
      "Le client doit prendre soin de l'appareil et l'utiliser de manière appropriée.",
      "La garantie ne couvre pas les rayures, casses et détériorations liées à l'usure normale.",
      'La garantie est annulée en cas de non-respect des conditions mentionnées ci-dessus.',
      "Le client déclare avoir inspecté et testé l'appareil et accepte les conditions de garantie.",
    ],
    addCondition: 'Ajouter une condition',
    resetConditions: 'Rétablir par défaut',
    conditionPlaceholder: 'Saisir la condition ici...',
    conditionsSizeHint: 'Pour garantir une impression sur une seule page, limite',
    conditionsCountLabel: 'Conditions',
    charBudgetLabel: 'Caractères',
    removeConditionTitle: 'Supprimer cette condition',
    declarationText:
      "Je déclare avoir pris connaissance des conditions de garantie ci-dessus, avoir reçu les informations relatives à l'état de l'appareil, et j'en accepte les termes.",

    // Actions & Validation
    resetBtn: 'Réinitialiser',
    submitBtn: 'Valider et Préparer le Bon',
    showTerms: 'Modifier / Voir les conditions',
    hideTerms: 'Masquer les conditions',
    requiredMark: '*',
    validation: {
      clientName: 'Veuillez saisir le nom complet du client.',
      clientPhone: 'Veuillez saisir le numéro de téléphone du client.',
      customDeviceType: 'Veuillez préciser le type de produit vendu.',
      deviceBrand: "Veuillez saisir la marque de l'appareil.",
      deviceModel: "Veuillez saisir le modèle de l'appareil.",
      deviceImei: 'Le numéro IMEI est obligatoire pour un téléphone.',
      startDate: 'Veuillez sélectionner la date de début de garantie.',
      duration: 'Veuillez indiquer une durée de garantie valide (minimum 1 mois).',
      termsEmpty: 'Veuillez saisir au moins une condition ou supprimer les lignes vides.',
      termsTooLong: "Les conditions dépassent la taille maximale pour tenir sur une seule page imprimée.",
    },
    savedNotice: 'Formulaire de garantie validé avec succès ! (Prêt pour l’étape suivante : impression & sauvegarde)',
    footerSlogan: 'Votre choix intelligent ... votre tranquillité avec nous',
  },
};

export const DEVICE_TYPE_KEYS = [
  'phone',
  'laptop',
  'desktop',
  'tablet',
  'smartwatch',
  'accessories',
  'other',
];

export const POPULAR_DEVICE_BRANDS = [
  'Apple',
  'Samsung',
  'HP',
  'Dell',
  'Lenovo',
  'Asus',
  'Xiaomi',
  'Oppo',
  'Huawei',
];

export const WARRANTY_DURATION_PRESETS = [1, 3, 6, 12];

// Single-page print budget limits for editable conditions
export const MAX_CONDITIONS_COUNT = 8;
export const MAX_CONDITION_CHARS = 120;
export const MAX_TOTAL_CONDITIONS_CHARS = 650;
