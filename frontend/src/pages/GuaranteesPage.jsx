import React, { useState } from 'react';
import { FileBadge, Languages } from 'lucide-react';
import GuaranteeForm from '../components/guarantees/GuaranteeForm';
import { GUARANTEE_TRANSLATIONS } from '../components/guarantees/guaranteeTranslations';

export default function GuaranteesPage() {
  const [language, setLanguage] = useState('ar');
  const [lastDraft, setLastDraft] = useState(null);

  const t = GUARANTEE_TRANSLATIONS[language] || GUARANTEE_TRANSLATIONS.ar;

  const handleFormSubmit = (payload) => {
    setLastDraft(payload);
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

      {/* Guarantee Form */}
      <GuaranteeForm language={language} onSubmitSuccess={handleFormSubmit} />

      {/* Compact Draft Summary (for verification in Step 1 before Print & Backend persistence in Step 2) */}
      {lastDraft && (
        <div style={styles.draftSummary} dir={t.dir}>
          <div style={styles.draftSummaryHeader}>
            {language === 'ar' ? 'ملخص البيانات الجاهزة للخطوة التالية' : 'Résumé des données prêtes pour l’étape suivante'}
          </div>
          <div style={styles.draftGrid}>
            <div>
              <strong>{t.clientName}:</strong> {lastDraft.client_name}
            </div>
            <div>
              <strong>{t.clientPhone}:</strong>{' '}
              <span dir="ltr">{lastDraft.client_phone}</span>
            </div>
            {lastDraft.client_cin && (
              <div>
                <strong>{t.clientCin}:</strong>{' '}
                <span dir="ltr">{lastDraft.client_cin}</span>
              </div>
            )}
            <div>
              <strong>{t.deviceType}:</strong> {lastDraft.device_type_label}
            </div>
            <div>
              <strong>{t.deviceBrand} / {t.deviceModel}:</strong> {lastDraft.device_brand} {lastDraft.device_model}
            </div>
            {lastDraft.device_imei && (
              <div>
                <strong>{lastDraft.device_type === 'phone' ? t.deviceImeiRequired : t.deviceSerialOptional}:</strong>{' '}
                <span dir="ltr" style={{ fontFamily: 'monospace' }}>{lastDraft.device_imei}</span>
              </div>
            )}
            <div>
              <strong>{t.deviceCondition}:</strong> {t.conditions[lastDraft.device_condition]}
            </div>
            <div>
              <strong>{t.warrantyDuration}:</strong> {lastDraft.warranty_months} {t.monthsUnit} ({lastDraft.start_date} → {lastDraft.end_date})
            </div>
            <div>
              <strong>{t.conditionsCountLabel}:</strong> {lastDraft.terms.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  pageContainer: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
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
  draftSummary: {
    backgroundColor: '#f8fafc',
    border: '1px dashed #94a3b8',
    borderRadius: '12px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  draftSummaryHeader: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#0f2b5b',
  },
  draftGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
    gap: '8px 16px',
    fontSize: '13px',
    color: '#334155',
  },
};
