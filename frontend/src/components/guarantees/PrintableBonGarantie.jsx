import React from 'react';
import { createPortal } from 'react-dom';
import { Printer, X } from 'lucide-react';
import { GUARANTEE_TRANSLATIONS } from './guaranteeTranslations';

export default function PrintableBonGarantie({ guarantee, onClose }) {
  if (!guarantee) return null;

  const lang = guarantee.language === 'fr' ? 'fr' : 'ar';
  const t = GUARANTEE_TRANSLATIONS[lang] || GUARANTEE_TRANSLATIONS.ar;

  const accessories = guarantee.accessories || {};
  const terms = Array.isArray(guarantee.terms) && guarantee.terms.length > 0 ? guarantee.terms : t.terms;

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    try {
      const clean = String(dateStr).split('T')[0];
      const [y, m, d] = clean.split('-');
      if (y && m && d) return `${d}/${m}/${y}`;
      return clean;
    } catch {
      return dateStr;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <div className="guarantee-print-portal" style={styles.overlay}>
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 8mm;
          }
          body > *:not(.guarantee-print-portal) {
            display: none !important;
          }
          .guarantee-print-portal {
            position: static !important;
            background: #ffffff !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            height: auto !important;
            overflow: visible !important;
            display: block !important;
          }
          .guarantee-no-print {
            display: none !important;
          }
          .guarantee-sheet {
            box-shadow: none !important;
            border: none !important;
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      {/* Floating Action Bar */}
      <div className="guarantee-no-print" style={styles.actionBar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={handlePrint} style={styles.printBtn} type="button">
            <Printer size={18} />
            <span>{lang === 'ar' ? 'طباعة بطاقة الضمان' : 'Imprimer le Bon de Garantie'}</span>
          </button>
          <span style={{ fontSize: '13px', color: '#475569' }}>
            {lang === 'ar' ? 'نموذج صفحة واحدة (A4)' : 'Format page unique (A4)'}
          </span>
        </div>
        <button onClick={onClose} style={styles.closeBtn} type="button" aria-label="Fermer">
          <X size={20} />
        </button>
      </div>

      {/* Single-Page Printable Guarantee Sheet */}
      <div className="guarantee-sheet" dir={t.dir} style={styles.sheet}>
        {/* Top Header */}
        <div style={styles.header}>
          <div style={styles.brandLeft}>
            <img
              src="/logo.jpeg"
              alt="CONFIKA STORE"
              style={styles.logoImg}
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
              }}
            />
            <div>
              <div style={styles.storeName}>
                <span style={{ color: '#0f2b5b' }}>CONFIKA</span>{' '}
                <span style={{ color: '#dc2626' }}>STORE</span>
              </div>
              <div style={styles.storeTagline}>{t.brandTagline}</div>
            </div>
          </div>

          <div style={styles.titleRight}>
            <div style={styles.titlePill}>
              <div style={styles.titleMain}>{t.docTitle}</div>
              <div style={styles.titleSub}>{t.docSubtitle}</div>
            </div>
            <div style={styles.docNumber} dir="ltr">
              N° : {guarantee.guarantee_number || `GAR-${guarantee.id || 'NEW'}`}
            </div>
          </div>
        </div>

        {/* 2 Columns: Client Info & Product Info */}
        <div style={styles.twoCols}>
          {/* Client Info */}
          <div style={styles.box}>
            <div style={styles.boxHeader}>{t.clientSection}</div>
            <div style={styles.boxBody}>
              <div style={styles.row}>
                <span style={styles.rowLabel}>{t.clientName} :</span>
                <span style={styles.rowValue}>{guarantee.client_name || '—'}</span>
              </div>
              <div style={styles.row}>
                <span style={styles.rowLabel}>{t.clientPhone} :</span>
                <span style={styles.rowValueLtr} dir="ltr">
                  {guarantee.client_phone || '—'}
                </span>
              </div>
              <div style={styles.row}>
                <span style={styles.rowLabel}>{t.clientCin} :</span>
                <span style={styles.rowValueLtr} dir="ltr">
                  {guarantee.client_cin || '—'}
                </span>
              </div>
            </div>
          </div>

          {/* Product / Device Info */}
          <div style={styles.box}>
            <div style={styles.boxHeader}>{t.deviceSection}</div>
            <div style={styles.boxBody}>
              <div style={styles.row}>
                <span style={styles.rowLabel}>{t.deviceType} :</span>
                <span style={styles.rowValue}>{guarantee.device_type_label || '—'}</span>
              </div>
              <div style={styles.row}>
                <span style={styles.rowLabel}>{t.deviceBrand} / {t.deviceModel} :</span>
                <span style={styles.rowValue}>
                  {guarantee.device_brand} {guarantee.device_model}
                </span>
              </div>
              <div style={styles.row}>
                <span style={styles.rowLabel}>
                  {guarantee.device_type === 'phone' ? 'IMEI :' : 'IMEI / S/N :'}
                </span>
                <span style={{ ...styles.rowValueLtr, fontFamily: 'monospace' }} dir="ltr">
                  {guarantee.device_imei || '—'}
                </span>
              </div>
              <div style={styles.conditionLine}>
                <span style={styles.rowLabel}>{t.deviceCondition} :</span>
                <div style={styles.inlineChecks}>
                  {['excellent', 'good', 'used_marks'].map((condKey) => {
                    const checked = guarantee.device_condition === condKey;
                    return (
                      <span key={condKey} style={styles.checkItem}>
                        <span style={checked ? styles.checkBoxChecked : styles.checkBoxEmpty}>
                          {checked ? '✓' : ''}
                        </span>
                        <span>{t.conditions[condKey]}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Warranty Duration Bar */}
        <div style={styles.box}>
          <div style={styles.boxHeader}>{t.durationSection}</div>
          <div style={styles.durationBar}>
            <div style={styles.durationHighlight}>
              <span>{t.warrantyDuration} :</span>
              <span style={styles.durationPill}>
                {String(guarantee.warranty_months).padStart(2, '0')}{' '}
                {Number(guarantee.warranty_months) === 1 ? t.monthSingular : t.monthsUnit}
              </span>
            </div>
            <div style={styles.dateItem}>
              <span>{t.startDate} :</span>
              <strong dir="ltr">{formatDate(guarantee.start_date)}</strong>
            </div>
            <div style={styles.dateItem}>
              <span>{lang === 'ar' ? 'تاريخ الانتهاء :' : 'Date de fin :'}</span>
              <strong dir="ltr">{formatDate(guarantee.end_date)}</strong>
            </div>
          </div>
        </div>

        {/* Included Accessories Bar */}
        <div style={styles.box}>
          <div style={styles.boxHeader}>{t.accessoriesSection}</div>
          <div style={styles.accessoriesBar}>
            {['charger', 'cable', 'case', 'other'].map((accKey) => {
              const checked = Boolean(accessories[accKey]);
              return (
                <span key={accKey} style={styles.checkItem}>
                  <span style={checked ? styles.checkBoxChecked : styles.checkBoxEmpty}>
                    {checked ? '✓' : ''}
                  </span>
                  <span>
                    {t.accessories[accKey]}
                    {accKey === 'other' && checked && guarantee.other_accessory
                      ? ` (${guarantee.other_accessory})`
                      : ''}
                  </span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Editable Warranty Conditions */}
        <div style={styles.box}>
          <div style={styles.boxHeader}>{t.termsSection}</div>
          <div style={styles.termsList}>
            {terms.map((term, idx) => (
              <div key={idx} style={styles.termItem}>
                <span style={styles.termNumber}>{idx + 1}</span>
                <span>{term}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Client Declaration */}
        <div style={styles.declarationWrapper}>
          <div style={styles.declarationPill}>
            {lang === 'ar' ? 'إقرار الزبون' : 'Déclaration du Client'}
          </div>
          <div style={styles.declarationBox}>
            <p style={styles.declarationText}>{t.declarationText}</p>
          </div>
        </div>

        {/* Signature & Stamp Footer (3 Columns) */}
        <div style={styles.signatureGrid}>
          <div style={styles.sigBox}>
            <div style={styles.sigHeader}>{lang === 'ar' ? 'التاريخ' : 'Date'}</div>
            <div style={styles.sigContent} dir="ltr">
              {formatDate(guarantee.start_date)}
            </div>
          </div>
          <div style={styles.sigBox}>
            <div style={styles.sigHeader}>
              {lang === 'ar' ? 'خاتم المحل' : "Cachet de l'entreprise"}
            </div>
            <div style={styles.sigEmptyArea} />
          </div>
          <div style={styles.sigBox}>
            <div style={styles.sigHeader}>
              {lang === 'ar' ? 'توقيع الزبون' : 'Signature du Client'}
            </div>
            <div style={styles.sigLine} />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    zIndex: 9999,
    overflowY: 'auto',
    padding: '20px 12px 40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '14px',
  },
  actionBar: {
    width: '100%',
    maxWidth: '210mm',
    backgroundColor: '#ffffff',
    padding: '10px 16px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  },
  printBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '9px 18px',
    backgroundColor: '#0f2b5b',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
  },
  closeBtn: {
    backgroundColor: '#f1f5f9',
    color: '#334155',
    border: 'none',
    borderRadius: '8px',
    padding: '8px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  sheet: {
    width: '100%',
    maxWidth: '210mm',
    backgroundColor: '#ffffff',
    padding: '16px 20px',
    borderRadius: '8px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    color: '#111827',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '3px solid #0f2b5b',
    paddingBottom: '10px',
    gap: '12px',
  },
  brandLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoImg: {
    width: '54px',
    height: '54px',
    objectFit: 'contain',
    borderRadius: '8px',
  },
  storeName: {
    fontSize: '20px',
    fontWeight: '900',
    letterSpacing: '0.5px',
    lineHeight: 1.1,
  },
  storeTagline: {
    fontSize: '9.5px',
    fontWeight: '700',
    color: '#334155',
    letterSpacing: '1px',
    marginTop: '2px',
  },
  titleRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '4px',
  },
  titlePill: {
    backgroundColor: '#0f2b5b',
    color: '#ffffff',
    padding: '6px 18px',
    borderRadius: '9999px',
    textAlign: 'center',
  },
  titleMain: {
    fontSize: '15px',
    fontWeight: '800',
  },
  titleSub: {
    fontSize: '10px',
    fontWeight: '600',
    opacity: 0.9,
  },
  docNumber: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#475569',
    fontFamily: 'monospace',
  },
  twoCols: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
  },
  box: {
    border: '1.5px solid #0f2b5b',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  boxHeader: {
    backgroundColor: '#0f2b5b',
    color: '#ffffff',
    padding: '5px 12px',
    fontSize: '12px',
    fontWeight: '700',
  },
  boxBody: {
    padding: '8px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  row: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: '8px',
    borderBottom: '1px dotted #cbd5e1',
    paddingBottom: '3px',
    fontSize: '12px',
  },
  rowLabel: {
    fontWeight: '700',
    color: '#334155',
    whiteSpace: 'nowrap',
  },
  rowValue: {
    fontWeight: '600',
    color: '#0f172a',
  },
  rowValueLtr: {
    fontWeight: '600',
    color: '#0f172a',
    direction: 'ltr',
  },
  conditionLine: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    paddingTop: '2px',
    fontSize: '11px',
    flexWrap: 'wrap',
  },
  inlineChecks: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
  },
  checkItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '11.5px',
    fontWeight: '600',
    color: '#1e293b',
  },
  checkBoxChecked: {
    width: '14px',
    height: '14px',
    borderRadius: '3px',
    backgroundColor: '#0f2b5b',
    color: '#ffffff',
    fontSize: '10px',
    fontWeight: '900',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBoxEmpty: {
    width: '14px',
    height: '14px',
    borderRadius: '3px',
    border: '1.5px solid #64748b',
    backgroundColor: '#ffffff',
    display: 'inline-flex',
  },
  durationBar: {
    padding: '7px 12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '10px',
    fontSize: '12px',
  },
  durationHighlight: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: '700',
  },
  durationPill: {
    backgroundColor: '#dbeafe',
    color: '#0f2b5b',
    padding: '3px 12px',
    borderRadius: '6px',
    fontWeight: '800',
    fontSize: '13px',
  },
  dateItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: '#1e293b',
  },
  accessoriesBar: {
    padding: '7px 12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '10px',
  },
  termsList: {
    padding: '8px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  termItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
    fontSize: '11.2px',
    lineHeight: '1.4',
    color: '#1e293b',
  },
  termNumber: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    backgroundColor: '#dc2626',
    color: '#ffffff',
    fontSize: '10px',
    fontWeight: '800',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: '1px',
  },
  declarationWrapper: {
    position: 'relative',
    marginTop: '6px',
  },
  declarationPill: {
    backgroundColor: '#dc2626',
    color: '#ffffff',
    fontSize: '11px',
    fontWeight: '800',
    padding: '3px 16px',
    borderRadius: '9999px',
    width: 'fit-content',
    margin: '0 auto -10px',
    position: 'relative',
    zIndex: 1,
  },
  declarationBox: {
    border: '1.5px solid #0f2b5b',
    borderRadius: '8px',
    padding: '14px 12px 8px',
    textAlign: 'center',
  },
  declarationText: {
    fontSize: '11.5px',
    fontWeight: '600',
    color: '#1e293b',
    lineHeight: '1.45',
    margin: 0,
  },
  signatureGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '10px',
  },
  sigBox: {
    border: '1.5px solid #0f2b5b',
    borderRadius: '8px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '95px',
  },
  sigHeader: {
    backgroundColor: '#0f2b5b',
    color: '#ffffff',
    fontSize: '11px',
    fontWeight: '700',
    padding: '5px 8px',
    textAlign: 'center',
  },
  sigContent: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: '700',
    padding: '8px',
  },
  sigEmptyArea: {
    flex: 1,
  },
  sigLine: {
    flex: 1,
    borderBottom: '1px dotted #94a3b8',
    margin: '0 14px 14px',
  },
};
