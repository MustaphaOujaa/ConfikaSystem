export const GUARANTEE_TRANSLATIONS = {
  ar: {
    dir: 'rtl',
    langLabel: 'العربية (للمغاربة)',
    pageTitle: 'بطاقة الضمان',
    pageSubtitle: 'إنشاء وتعبئة استمارة ضمان الهاتف للزبون',
    brandTagline: 'CONFIANCE • QUALITÉ • PERFORMANCE',
    docTitle: 'بطاقة الضمان',
    docSubtitle: 'BON DE GARANTIE',

    // Sections
    clientSection: 'معلومات الزبون',
    phoneSection: 'معلومات الهاتف',
    durationSection: 'مدة الضمان',
    accessoriesSection: 'الملحقات المسلمة',
    termsSection: 'شروط وأحكام الضمان',
    declarationSection: 'إقرار الزبون',

    // Client fields
    clientName: 'الاسم الكامل',
    clientNamePlaceholder: 'مثال: محمد العلمي',
    clientPhone: 'رقم الهاتف',
    clientPhonePlaceholder: 'مثال: 0612345678',
    clientCin: 'رقم البطاقة الوطنية / جواز السفر',
    clientCinPlaceholder: 'مثال: AB123456',

    // Phone fields
    phoneBrand: 'ماركة الهاتف',
    phoneBrandPlaceholder: 'اختر أو اكتب الماركة (Apple, Samsung...)',
    phoneModel: 'موديل الهاتف',
    phoneModelPlaceholder: 'مثال: iPhone 14 Pro Max 256GB',
    phoneImei: 'رقم IMEI',
    phoneImeiPlaceholder: 'أدخل رقم IMEI (15 رقماً)',
    phoneCondition: 'حالة الهاتف',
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
      case: 'جراب حماية',
      other: 'أخرى',
    },
    otherAccessoryPlaceholder: 'حدد الملحقات الأخرى المسلمة...',

    // Terms & Declaration
    terms: [
      'يضمن المحل للأعطال التقنية غير الناتجة عن سوء الاستعمال أو السقوط أو السوائل.',
      'لا يشمل الضمان أي ضرر ناتج عن إصلاح لدى جهة غير معتمدة.',
      'يجب على الزبون الحفاظ على الهاتف واستعماله بطريقة سليمة.',
      'الضمان لا يغطي الخدوش والكسر والتلف الناتج عن الاستعمال العادي.',
      'يتم إلغاء الضمان في حالة عدم الالتزام بالشروط المذكورة أعلاه.',
      'يقر الزبون بأنه عاين الهاتف وجربه ويوافق على شروط الضمان.',
    ],
    declarationText:
      'أقر بأنني اطلعت على شروط الضمان المذكورة أعلاه، وتوصلت بالمعلومات المتعلقة بحالة الهاتف، وأوافق على مقتضياتها.',
    declarationConfirm: 'أؤكد موافقة الزبون على شروط الضمان المذكورة أعلاه',

    // Actions & Validation
    resetBtn: 'مسح النموذج',
    submitBtn: 'حفظ ومعاينة بطاقة الضمان',
    showTerms: 'عرض الشروط والأحكام',
    hideTerms: 'إخفاء الشروط والأحكام',
    requiredMark: '*',
    validation: {
      clientName: 'يرجى إدخال الاسم الكامل للزبون.',
      clientPhone: 'يرجى إدخال رقم هاتف الزبون.',
      phoneBrand: 'يرجى إدخال ماركة الهاتف.',
      phoneModel: 'يرجى إدخال موديل الهاتف.',
      phoneImei: 'يرجى إدخال رقم IMEI الخاص بالهاتف.',
      startDate: 'يرجى تحديد تاريخ بداية الضمان.',
      duration: 'يرجى تحديد مدة ضمان صالحة (شهر واحد على الأقل).',
      declaration: 'يرجى تأكيد موافقة الزبون على شروط الضمان.',
    },
    savedNotice: 'تم تجهيز بيانات بطاقة الضمان بنجاح! (جاهز للخطوة التالية: الطباعة والحفظ في النظام)',
    footerSlogan: 'اختيارك الذكي ... هو راحتك معنا',
  },

  fr: {
    dir: 'ltr',
    langLabel: 'Français (Étrangers)',
    pageTitle: 'Bon de Garantie',
    pageSubtitle: 'Créer et remplir le formulaire de garantie téléphone pour le client',
    brandTagline: 'CONFIANCE • QUALITÉ • PERFORMANCE',
    docTitle: 'BON DE GARANTIE',
    docSubtitle: 'بطاقة الضمان',

    // Sections
    clientSection: 'Informations du Client',
    phoneSection: 'Informations du Téléphone',
    durationSection: 'Durée de Garantie',
    accessoriesSection: 'Accessoires Remis',
    termsSection: 'Conditions Générales de Garantie',
    declarationSection: 'Déclaration du Client',

    // Client fields
    clientName: 'Nom complet',
    clientNamePlaceholder: 'Ex: Jean Dupont',
    clientPhone: 'Téléphone',
    clientPhonePlaceholder: 'Ex: +212 6 12 34 56 78',
    clientCin: 'N° CIN / Passeport',
    clientCinPlaceholder: 'Ex: Passeport / CIN',

    // Phone fields
    phoneBrand: 'Marque du téléphone',
    phoneBrandPlaceholder: 'Choisir ou saisir (Apple, Samsung...)',
    phoneModel: 'Modèle du téléphone',
    phoneModelPlaceholder: 'Ex: iPhone 14 Pro Max 256Go',
    phoneImei: 'Numéro IMEI',
    phoneImeiPlaceholder: 'Saisir le numéro IMEI (15 chiffres)',
    phoneCondition: 'État du téléphone',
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
      case: 'Coque de protection',
      other: 'Autres',
    },
    otherAccessoryPlaceholder: 'Préciser les autres accessoires remis...',

    // Terms & Declaration
    terms: [
      'Le magasin garantit les pannes techniques non causées par une mauvaise utilisation, une chute ou un liquide.',
      "La garantie ne couvre aucun dommage résultant d'une réparation effectuée par un service non agréé.",
      'Le client doit prendre soin du téléphone et l’utiliser de manière appropriée.',
      "La garantie ne couvre pas les rayures, casses et détériorations liées à l'usure normale.",
      'La garantie est annulée en cas de non-respect des conditions mentionnées ci-dessus.',
      'Le client déclare avoir inspecté et testé le téléphone et accepte les conditions de garantie.',
    ],
    declarationText:
      'Je déclare avoir pris connaissance des conditions de garantie ci-dessus, avoir reçu les informations relatives à l’état du téléphone, et j’en accepte les termes.',
    declarationConfirm: 'Je confirme l’accord du client sur les conditions de garantie ci-dessus',

    // Actions & Validation
    resetBtn: 'Réinitialiser',
    submitBtn: 'Valider et Préparer le Bon',
    showTerms: 'Afficher les conditions',
    hideTerms: 'Masquer les conditions',
    requiredMark: '*',
    validation: {
      clientName: 'Veuillez saisir le nom complet du client.',
      clientPhone: 'Veuillez saisir le numéro de téléphone du client.',
      phoneBrand: 'Veuillez saisir la marque du téléphone.',
      phoneModel: 'Veuillez saisir le modèle du téléphone.',
      phoneImei: 'Veuillez saisir le numéro IMEI du téléphone.',
      startDate: 'Veuillez sélectionner la date de début de garantie.',
      duration: 'Veuillez indiquer une durée de garantie valide (minimum 1 mois).',
      declaration: 'Veuillez confirmer l’acceptation des conditions par le client.',
    },
    savedNotice: 'Formulaire de garantie validé avec succès ! (Prêt pour l’étape suivante : impression & sauvegarde)',
    footerSlogan: 'Votre choix intelligent ... votre tranquillité avec nous',
  },
};

export const POPULAR_PHONE_BRANDS = [
  'Apple',
  'Samsung',
  'Xiaomi',
  'Oppo',
  'Huawei',
  'Google',
  'OnePlus',
  'Realme',
  'Infinix',
];

export const WARRANTY_DURATION_PRESETS = [1, 3, 6, 12];
