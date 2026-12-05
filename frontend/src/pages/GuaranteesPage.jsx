import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  FileBadge,
  Languages,
  PlusCircle,
  History,
  Search,
  Printer,
  Trash2,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import GuaranteeForm from '../components/guarantees/GuaranteeForm';
import PrintableBonGarantie from '../components/guarantees/PrintableBonGarantie';
import {
  GUARANTEE_TRANSLATIONS,
  DEVICE_TYPE_KEYS,
} from '../components/guarantees/guaranteeTranslations';
import {
  useGetGuaranteesQuery,
  useCreateGuaranteeMutation,
  useDeleteGuaranteeMutation,
} from '../api/apiSlice';
import { selectCurrentUser } from '../store/authSlice';

export default function GuaranteesPage() {
  const user = useSelector(selectCurrentUser);
  const isAdmin = user?.role === 'admin';

  const [language, setLanguage] = useState('ar');
  const [activeTab, setActiveTab] = useState('create'); // 'create' | 'history'
  const [printableGuarantee, setPrintableGuarantee] = useState(null);
  const [serverError, setServerError] = useState('');

  // History filters
  const [searchTerm, setSearchTerm] = useState('');
  const [deviceFilter, setDeviceFilter] = useState('all');
  const [langFilter, setLangFilter] = useState('all');
  const [guaranteeToDelete, setGuaranteeToDelete] = useState(null);

  const t = GUARANTEE_TRANSLATIONS[language] || GUARANTEE_TRANSLATIONS.ar;
  const isAr = language === 'ar';

  const queryParams = {};
  if (searchTerm.trim()) queryParams.search = searchTerm.trim();
  if (deviceFilter !== 'all') queryParams.device_type = deviceFilter;
  if (langFilter !== 'all') queryParams.language = langFilter;

  const { data: guaranteesData, isLoading: isLoadingList } = useGetGuaranteesQuery(queryParams);
  const [createGuarantee, { isLoading: isCreating }] = useCreateGuaranteeMutation();
  const [deleteGuarantee, { isLoading: isDeleting }] = useDeleteGuaranteeMutation();

  const guaranteesList = guaranteesData?.data || [];
  const stats = guaranteesData?.stats || { total_count: 0, active_count: 0 };

  const handleFormSubmit = async (payload) => {
    setServerError('');
    try {
      const response = await createGuarantee(payload).unwrap();
      const savedGuarantee = response?.data || response;
      setPrintableGuarantee(savedGuarantee);
    } catch (err) {
      const msg =
        err?.data?.message ||
        (isAr
          ? 'حدث خطأ أثناء حفظ بطاقة الضمان.'
          : "Erreur lors de l'enregistrement du bon de garantie.");
      setServerError(msg);
    }
  };

  const handleConfirmDelete = async () => {
    if (!guaranteeToDelete) return;
    try {
      await deleteGuarantee(guaranteeToDelete.id).unwrap();
      setGuaranteeToDelete(null);
    } catch {
      setGuaranteeToDelete(null);
    }
  };

  const isWarrantyActive = (endDateStr) => {
    if (!endDateStr) return false;
    const today = new Date().toISOString().split('T')[0];
    return String(endDateStr).split('T')[0] >= today;
  };

  return (
    <div style={styles.pageContainer}>
      {/* Top Header with Bilingual Language Switcher */}
      <div style={styles.headerCard}>
        <div style={styles.titleBlock} dir={t.dir}>
          <div style={styles.iconBadge}>
            <FileBadge size={24} color="#ffffff" />
          </div>
          <div>
            <h1 style={styles.pageTitle}>{t.pageTitle}</h1>
            <p style={styles.pageSubtitle}>{t.pageSubtitle}</p>
          </div>
        </div>

        <div style={styles.langSwitcherWrapper}>
          <div style={styles.langLabel}>
            <Languages size={15} />
            <span>Langue / اللغة :</span>
          </div>
          <div style={styles.langPillGroup}>
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              style={{
                ...styles.langBtn,
                ...(language === 'ar' ? styles.langBtnActive : {}),
              }}
            >
              🇲🇦 العربية
            </button>
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              style={{
                ...styles.langBtn,
                ...(language === 'fr' ? styles.langBtnActive : {}),
              }}
            >
              🇫🇷 Français
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs: Create vs History */}
      <div style={styles.tabsRow} dir={t.dir}>
        <button
          type="button"
          onClick={() => setActiveTab('create')}
          style={{
            ...styles.tabBtn,
            ...(activeTab === 'create' ? styles.tabBtnActive : {}),
          }}
        >
          <PlusCircle size={17} />
          <span>{isAr ? 'إنشاء بطاقة ضمان جديدة' : 'Créer un Bon de Garantie'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('history')}
          style={{
            ...styles.tabBtn,
            ...(activeTab === 'history' ? styles.tabBtnActive : {}),
          }}
        >
          <History size={17} />
          <span>{isAr ? 'سجل بطاقات الضمان' : 'Historique des Garanties'}</span>
          <span style={styles.tabBadge}>{stats.total_count ?? guaranteesList.length}</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'create' ? (
        <GuaranteeForm
          language={language}
          onSubmitSuccess={handleFormSubmit}
          isSubmitting={isCreating}
          serverError={serverError}
        />
      ) : (
        <div style={styles.historyCard} dir={t.dir}>
          {/* KPIs + Filters */}
          <div style={styles.historyTopBar}>
            <div style={styles.kpiGroup}>
              <div style={styles.kpiPill}>
                <FileBadge size={15} color="#0f2b5b" />
                <span>
                  {isAr ? 'الإجمالي:' : 'Total :'}{' '}
                  <strong>{stats.total_count ?? guaranteesList.length}</strong>
                </span>
              </div>
              <div style={{ ...styles.kpiPill, backgroundColor: '#ecfdf5', color: '#065f46' }}>
                <ShieldCheck size={15} color="#059669" />
                <span>
                  {isAr ? 'سارية المفعول:' : 'Actives :'}{' '}
                  <strong>{stats.active_count ?? 0}</strong>
                </span>
              </div>
            </div>

            <div style={styles.filtersGroup}>
              <div style={styles.searchBox}>
                <Search size={15} color="#64748b" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={
                    isAr
                      ? 'بحث (الاسم، الهاتف، IMEI، الرقم...)'
                      : 'Rechercher (nom, tél, IMEI, N°...)'
                  }
                  style={styles.searchInput}
                />
              </div>

              <select
                value={deviceFilter}
                onChange={(e) => setDeviceFilter(e.target.value)}
                style={styles.filterSelect}
              >
                <option value="all">{isAr ? 'كل الأجهزة' : 'Tous les produits'}</option>
                {DEVICE_TYPE_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t.deviceTypes[key]}
                  </option>
                ))}
              </select>

              <select
                value={langFilter}
                onChange={(e) => setLangFilter(e.target.value)}
                style={styles.filterSelect}
              >
                <option value="all">{isAr ? 'كل اللغات' : 'Toutes langues'}</option>
                <option value="ar">🇲🇦 العربية</option>
                <option value="fr">🇫🇷 Français</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="responsive-table-container" style={styles.tableWrapper}>
            {isLoadingList ? (
              <div style={styles.emptyState}>
                {isAr ? 'جاري تحميل السجل...' : 'Chargement de l’historique...'}
              </div>
            ) : guaranteesList.length === 0 ? (
              <div style={styles.emptyState}>
                {isAr
                  ? 'لا توجد بطاقات ضمان مسجلة مطابقة للبحث.'
                  : 'Aucun bon de garantie trouvé.'}
              </div>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>{isAr ? 'رقم البطاقة' : 'N° Bon'}</th>
                    <th style={styles.th}>{isAr ? 'الزبون' : 'Client'}</th>
                    <th style={styles.th}>{isAr ? 'المنتج / الجهاز' : 'Produit / Appareil'}</th>
                    <th style={styles.th}>{isAr ? 'المدة والصلاحية' : 'Durée & Validité'}</th>
                    <th style={styles.th}>{isAr ? 'اللغة' : 'Langue'}</th>
                    <th style={{ ...styles.th, textAlign: 'center' }}>
                      {isAr ? 'إجراءات' : 'Actions'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {guaranteesList.map((g) => {
                    const active = isWarrantyActive(g.end_date);
                    return (
                      <tr key={g.id} style={styles.tr}>
                        <td style={styles.td}>
                          <span dir="ltr" style={styles.garNumber}>
                            {g.guarantee_number}
                          </span>
                          {g.user?.name && (
                            <div style={styles.subText}>{g.user.name}</div>
                          )}
                        </td>
                        <td style={styles.td}>
                          <div style={{ fontWeight: '700', color: '#111827' }}>{g.client_name}</div>
                          <div style={styles.subText} dir="ltr">
                            {g.client_phone}
                            {g.client_cin ? ` • ${g.client_cin}` : ''}
                          </div>
                        </td>
                        <td style={styles.td}>
                          <div style={{ fontWeight: '600', color: '#0f2b5b' }}>
                            {g.device_type_label}
                          </div>
                          <div style={styles.subText}>
                            {g.device_brand} {g.device_model}
                            {g.device_imei && (
                              <span dir="ltr" style={{ fontFamily: 'monospace' }}>
                                {' '}
                                • {g.device_imei}
                              </span>
                            )}
                          </div>
                        </td>
                        <td style={styles.td}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span
                              style={{
                                ...styles.statusBadge,
                                backgroundColor: active ? '#dcfce7' : '#fee2e2',
                                color: active ? '#166534' : '#991b1b',
                              }}
                            >
                              <Clock size={11} />
                              <span>
                                {g.warranty_months} {isAr ? 'أشهر' : 'mois'}
                              </span>
                            </span>
                          </div>
                          <div style={styles.subText} dir="ltr">
                            {String(g.start_date).split('T')[0]} → {String(g.end_date).split('T')[0]}
                          </div>
                        </td>
                        <td style={styles.td}>
                          <span style={styles.langTag}>
                            {g.language === 'fr' ? '🇫🇷 FR' : '🇲🇦 AR'}
                          </span>
                        </td>
                        <td style={{ ...styles.td, textAlign: 'center' }}>
                          <div style={styles.actionCell}>
                            <button
                              type="button"
                              onClick={() => setPrintableGuarantee(g)}
                              style={styles.printRowBtn}
                              title={isAr ? 'طباعة / معاينة' : 'Imprimer / Aperçu'}
                            >
                              <Printer size={15} />
                              <span>{isAr ? 'طباعة' : 'Imprimer'}</span>
                            </button>

                            {isAdmin && (
                              <button
                                type="button"
                                onClick={() => setGuaranteeToDelete(g)}
                                style={styles.deleteRowBtn}
                                title={isAr ? 'حذف' : 'Supprimer'}
                              >
                                <Trash2 size={15} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* Printable Guarantee Sheet Modal */}
      {printableGuarantee && (
        <PrintableBonGarantie
          guarantee={printableGuarantee}
          onClose={() => setPrintableGuarantee(null)}
        />
      )}

      {/* Delete Confirmation Modal (Admin only) */}
      {guaranteeToDelete && (
        <div style={styles.modalOverlay}>
          <div style={styles.confirmModal} dir={t.dir}>
            <h3 style={{ margin: 0, fontSize: '16px', color: '#111827' }}>
              {isAr ? 'تأكيد حذف بطاقة الضمان' : 'Confirmer la suppression'}
            </h3>
            <p style={{ fontSize: '13px', color: '#4b5563', margin: '10px 0 16px' }}>
              {isAr
                ? `هل أنت متأكد من حذف البطاقة ${guaranteeToDelete.guarantee_number}؟`
                : `Voulez-vous vraiment supprimer le bon ${guaranteeToDelete.guarantee_number} ?`}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setGuaranteeToDelete(null)}
                style={styles.cancelBtn}
              >
                {isAr ? 'إلغاء' : 'Annuler'}
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                style={styles.confirmDeleteBtn}
              >
                {isAr ? 'حذف' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  pageContainer: {
    maxWidth: '1120px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  headerCard: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    border: '1px solid #e5e7eb',
    padding: '18px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
  },
  titleBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  iconBadge: {
    width: '46px',
    height: '46px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #0f2b5b 0%, #dc2626 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  pageTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#111827',
    margin: 0,
  },
  pageSubtitle: {
    fontSize: '13px',
    color: '#6b7280',
    marginTop: '3px',
  },
  langSwitcherWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
  },
  langLabel: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#6b7280',
  },
  langPillGroup: {
    display: 'inline-flex',
    padding: '4px',
    backgroundColor: '#f3f4f6',
    borderRadius: '10px',
    border: '1px solid #e5e7eb',
    gap: '4px',
  },
  langBtn: {
    padding: '7px 14px',
    borderRadius: '7px',
    border: 'none',
    backgroundColor: 'transparent',
    color: '#4b5563',
    fontSize: '13px',
    fontWeight: '600',
  },
  langBtnActive: {
    backgroundColor: '#0f2b5b',
    color: '#ffffff',
    boxShadow: '0 1px 2px rgba(0,0,0,0.12)',
  },
  tabsRow: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  tabBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 18px',
    borderRadius: '10px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    color: '#4b5563',
    fontSize: '14px',
    fontWeight: '700',
  },
  tabBtnActive: {
    backgroundColor: '#0f2b5b',
    borderColor: '#0f2b5b',
    color: '#ffffff',
  },
  tabBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: '2px 8px',
    borderRadius: '9999px',
    fontSize: '12px',
  },
  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    border: '1px solid #e5e7eb',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
  },
  historyTopBar: {
    padding: '16px',
    borderBottom: '1px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '12px',
  },
  kpiGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  kpiPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '8px',
    backgroundColor: '#eff6ff',
    color: '#1e3a8a',
    fontSize: '13px',
  },
  filtersGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '7px 12px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#f9fafb',
    minWidth: '230px',
  },
  searchInput: {
    border: 'none',
    backgroundColor: 'transparent',
    outline: 'none',
    fontSize: '13px',
    width: '100%',
    color: '#111827',
  },
  filterSelect: {
    padding: '8px 10px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#f9fafb',
    fontSize: '13px',
    color: '#374151',
    outline: 'none',
  },
  tableWrapper: {
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '13px',
  },
  th: {
    textAlign: 'start',
    padding: '12px 14px',
    backgroundColor: '#f8fafc',
    color: '#475569',
    fontWeight: '700',
    fontSize: '12px',
    borderBottom: '1px solid #e2e8f0',
    whiteSpace: 'nowrap',
  },
  tr: {
    borderBottom: '1px solid #f1f5f9',
  },
  td: {
    padding: '12px 14px',
    verticalAlign: 'middle',
  },
  garNumber: {
    fontFamily: 'monospace',
    fontWeight: '700',
    color: '#0f2b5b',
    fontSize: '12.5px',
  },
  subText: {
    fontSize: '12px',
    color: '#64748b',
    marginTop: '2px',
  },
  statusBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '3px 8px',
    borderRadius: '9999px',
    fontSize: '11.5px',
    fontWeight: '700',
  },
  langTag: {
    display: 'inline-block',
    padding: '3px 8px',
    borderRadius: '6px',
    backgroundColor: '#f1f5f9',
    fontSize: '12px',
    fontWeight: '700',
    color: '#334155',
  },
  actionCell: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  printRowBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '6px 10px',
    borderRadius: '7px',
    border: '1px solid #0f2b5b',
    backgroundColor: '#eff6ff',
    color: '#0f2b5b',
    fontSize: '12px',
    fontWeight: '700',
  },
  deleteRowBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px',
    borderRadius: '7px',
    border: '1px solid #fecaca',
    backgroundColor: '#fef2f2',
    color: '#dc2626',
  },
  emptyState: {
    padding: '40px 20px',
    textAlign: 'center',
    color: '#64748b',
    fontSize: '14px',
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    padding: '16px',
  },
  confirmModal: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '20px',
    maxWidth: '400px',
    width: '100%',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
  },
  cancelBtn: {
    padding: '8px 14px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#ffffff',
    color: '#374151',
    fontWeight: '600',
    fontSize: '13px',
  },
  confirmDeleteBtn: {
    padding: '8px 14px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#dc2626',
    color: '#ffffff',
    fontWeight: '700',
    fontSize: '13px',
  },
};
