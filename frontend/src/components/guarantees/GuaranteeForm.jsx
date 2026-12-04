import React, { useState, useMemo } from 'react';
import {
  User,
  Smartphone,
  ShieldCheck,
  Gift,
  FileText,
  Handshake,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Calendar,
} from 'lucide-react';
import {
  GUARANTEE_TRANSLATIONS,
  POPULAR_PHONE_BRANDS,
  WARRANTY_DURATION_PRESETS,
} from './guaranteeTranslations';

const getTodayDate = () => new Date().toISOString().split('T')[0];

const createInitialFormState = () => ({
  client_name: '',
  client_phone: '',
  client_cin: '',
  phone_brand: '',
  phone_model: '',
  phone_imei: '',
  phone_condition: 'excellent',
  warranty_months: 3,
  start_date: getTodayDate(),
  accessories: {
    charger: false,
    cable: false,
    case: false,
    other: false,
  },
  other_accessory: '',
  terms_accepted: true,
});

function computeEndDate(startDateStr, months) {
  if (!startDateStr || !months || Number(months) < 1) return '';
  const date = new Date(startDateStr + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return '';
  date.setMonth(date.getMonth() + Number(months));
  return date.toISOString().split('T')[0];
}

export default function GuaranteeForm({ language = 'ar', onSubmitSuccess }) {
  const t = GUARANTEE_TRANSLATIONS[language] || GUARANTEE_TRANSLATIONS.ar;
  const isRtl = t.dir === 'rtl';

  const [form, setForm] = useState(createInitialFormState);
  const [customDuration, setCustomDuration] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const endDate = useMemo(
    () => computeEndDate(form.start_date, form.warranty_months),
    [form.start_date, form.warranty_months]
  );

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg('');
    if (submittedPayload) setSubmittedPayload(null);
  };

  const toggleAccessory = (key) => {
    setForm((prev) => ({
      ...prev,
      accessories: {
        ...prev.accessories,
        [key]: !prev.accessories[key],
      },
      other_accessory: key === 'other' && prev.accessories.other ? '' : prev.other_accessory,
    }));
    if (submittedPayload) setSubmittedPayload(null);
  };

  const handleSelectDurationPreset = (months) => {
    setCustomDuration(false);
    updateField('warranty_months', months);
  };

  const handleReset = () => {
    setForm(createInitialFormState());
    setCustomDuration(false);
    setErrorMsg('');
    setSubmittedPayload(null);
  };

  const validateForm = () => {
    if (!form.client_name.trim()) return t.validation.clientName;
    if (!form.client_phone.trim()) return t.validation.clientPhone;
    if (!form.phone_brand.trim()) return t.validation.phoneBrand;
    if (!form.phone_model.trim()) return t.validation.phoneModel;
    if (!form.phone_imei.trim()) return t.validation.phoneImei;
    if (!form.start_date) return t.validation.startDate;
    if (!form.warranty_months || Number(form.warranty_months) < 1) return t.validation.duration;
    if (!form.terms_accepted) return t.validation.declaration;
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    const payload = {
      ...form,
      client_name: form.client_name.trim(),
      client_phone: form.client_phone.trim(),
      client_cin: form.client_cin.trim(),
      phone_brand: form.phone_brand.trim(),
      phone_model: form.phone_model.trim(),
      phone_imei: form.phone_imei.trim(),
      warranty_months: Number(form.warranty_months),
      end_date: endDate,
      language,
      other_accessory: form.accessories.other ? form.other_accessory.trim() : '',
    };

    setErrorMsg('');
    setSubmittedPayload(payload);
    if (onSubmitSuccess) {
      onSubmitSuccess(payload);
    }
  };

  return (
    <form onSubmit={handleSubmit} dir={t.dir} style={styles.formContainer}>
      {errorMsg && (
        <div style={styles.errorBanner} role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>{errorMsg}</span>
        </div>
      )}

      {submittedPayload && (
        <div style={styles.successBanner} role="status">
          <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: '700' }}>{t.savedNotice}</div>
            <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.9 }}>
              {submittedPayload.client_name} — {submittedPayload.phone_brand} {submittedPayload.phone_model} (IMEI:{' '}
              <span dir="ltr" style={{ fontFamily: 'monospace', fontWeight: '600' }}>
                {submittedPayload.phone_imei}
              </span>
              ) • {submittedPayload.warranty_months} {t.monthsUnit}
            </div>
          </div>
        </div>
      )}

      {/* Top 2-Column Grid: Client Info & Phone Info */}
      <div style={styles.twoColGrid}>
        {/* Client Info Card */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <User size={18} />
            <span>{t.clientSection}</span>
          </div>
          <div style={styles.cardBody}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {t.clientName} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <input
                type="text"
                value={form.client_name}
                onChange={(e) => updateField('client_name', e.target.value)}
                placeholder={t.clientNamePlaceholder}
                style={styles.input}
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {t.clientPhone} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <input
                type="tel"
                dir="ltr"
                value={form.client_phone}
                onChange={(e) => updateField('client_phone', e.target.value)}
                placeholder={t.clientPhonePlaceholder}
                style={{ ...styles.input, textAlign: isRtl ? 'right' : 'left' }}
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>{t.clientCin}</label>
              <input
                type="text"
                dir="ltr"
                value={form.client_cin}
                onChange={(e) => updateField('client_cin', e.target.value)}
                placeholder={t.clientCinPlaceholder}
                style={{ ...styles.input, textAlign: isRtl ? 'right' : 'left' }}
              />
            </div>
          </div>
        </section>

        {/* Phone Info Card */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <Smartphone size={18} />
            <span>{t.phoneSection}</span>
          </div>
          <div style={styles.cardBody}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {t.phoneBrand} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <input
                type="text"
                value={form.phone_brand}
                onChange={(e) => updateField('phone_brand', e.target.value)}
                placeholder={t.phoneBrandPlaceholder}
                style={styles.input}
              />
              <div style={styles.chipRow}>
                {POPULAR_PHONE_BRANDS.map((brand) => {
                  const active = form.phone_brand.toLowerCase() === brand.toLowerCase();
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => updateField('phone_brand', brand)}
                      style={{
                        ...styles.chip,
                        ...(active ? styles.chipActive : {}),
                      }}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {t.phoneModel} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <input
                type="text"
                value={form.phone_model}
                onChange={(e) => updateField('phone_model', e.target.value)}
                placeholder={t.phoneModelPlaceholder}
                style={styles.input}
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {t.phoneImei} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <input
                type="text"
                dir="ltr"
                value={form.phone_imei}
                onChange={(e) => updateField('phone_imei', e.target.value)}
                placeholder={t.phoneImeiPlaceholder}
                style={{
                  ...styles.input,
                  fontFamily: 'monospace',
                  letterSpacing: '0.5px',
                  textAlign: isRtl ? 'right' : 'left',
                }}
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>{t.phoneCondition}</label>
              <div style={styles.conditionRow}>
                {(['excellent', 'good', 'used_marks']).map((condKey) => {
                  const isSelected = form.phone_condition === condKey;
                  return (
                    <button
                      key={condKey}
                      type="button"
                      onClick={() => updateField('phone_condition', condKey)}
                      style={{
                        ...styles.conditionBtn,
                        ...(isSelected ? styles.conditionBtnActive : {}),
                      }}
                    >
                      <span
                        style={{
                          ...styles.radioDot,
                          ...(isSelected ? styles.radioDotActive : {}),
                        }}
                      />
                      <span>{t.conditions[condKey]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Warranty Duration & Start Date */}
      <section style={styles.card}>
        <div style={styles.cardHeader}>
          <ShieldCheck size={18} />
          <span>{t.durationSection}</span>
        </div>
        <div style={styles.cardBody}>
          <div style={styles.durationGrid}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {t.warrantyDuration} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <div style={styles.presetRow}>
                {WARRANTY_DURATION_PRESETS.map((months) => {
                  const active = !customDuration && Number(form.warranty_months) === months;
                  return (
                    <button
                      key={months}
                      type="button"
                      onClick={() => handleSelectDurationPreset(months)}
                      style={{
                        ...styles.presetBtn,
                        ...(active ? styles.presetBtnActive : {}),
                      }}
                    >
                      {String(months).padStart(2, '0')} {months === 1 ? t.monthSingular : t.monthsUnit}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setCustomDuration(true)}
                  style={{
                    ...styles.presetBtn,
                    ...(customDuration ? styles.presetBtnActive : {}),
                  }}
                >
                  {t.customMonths}
                </button>
              </div>

              {customDuration && (
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={form.warranty_months}
                  onChange={(e) => updateField('warranty_months', e.target.value)}
                  style={{ ...styles.input, marginTop: '10px', maxWidth: '180px' }}
                />
              )}
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {t.startDate} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type="date"
                  value={form.start_date}
                  onChange={(e) => updateField('start_date', e.target.value)}
                  style={styles.input}
                />
              </div>
              {endDate && (
                <div style={styles.endDateBadge}>
                  <Calendar size={14} />
                  <span>
                    {t.endDatePreview}: <strong dir="ltr">{endDate}</strong>
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Included Accessories */}
      <section style={styles.card}>
        <div style={styles.cardHeader}>
          <Gift size={18} />
          <span>{t.accessoriesSection}</span>
        </div>
        <div style={styles.cardBody}>
          <div style={styles.accessoriesGrid}>
            {(['charger', 'cable', 'case', 'other']).map((accKey) => {
              const checked = form.accessories[accKey];
              return (
                <label
                  key={accKey}
                  style={{
                    ...styles.checkboxCard,
                    ...(checked ? styles.checkboxCardActive : {}),
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAccessory(accKey)}
                    style={styles.checkboxInput}
                  />
                  <span>{t.accessories[accKey]}</span>
                </label>
              );
            })}
          </div>

          {form.accessories.other && (
            <div style={{ marginTop: '12px' }}>
              <input
                type="text"
                value={form.other_accessory}
                onChange={(e) => updateField('other_accessory', e.target.value)}
                placeholder={t.otherAccessoryPlaceholder}
                style={styles.input}
              />
            </div>
          )}
        </div>
      </section>

      {/* Terms & Client Declaration */}
      <section style={styles.card}>
        <div
          style={{
            ...styles.cardHeader,
            justifyContent: 'space-between',
            cursor: 'pointer',
          }}
          onClick={() => setShowTerms((prev) => !prev)}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={18} />
            <span>{t.termsSection}</span>
          </div>
          <button
            type="button"
            style={styles.toggleTermsBtn}
            onClick={(e) => {
              e.stopPropagation();
              setShowTerms((prev) => !prev);
            }}
          >
            <span>{showTerms ? t.hideTerms : t.showTerms}</span>
            {showTerms ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        <div style={styles.cardBody}>
          {showTerms && (
            <ol style={styles.termsList}>
              {t.terms.map((term, idx) => (
                <li key={idx} style={styles.termItem}>
                  <span style={styles.termNumber}>{idx + 1}</span>
                  <span>{term}</span>
                </li>
              ))}
            </ol>
          )}

          <div style={styles.declarationBox}>
            <div style={styles.declarationTitle}>
              <Handshake size={16} />
              <span>{t.declarationSection}</span>
            </div>
            <p style={styles.declarationText}>{t.declarationText}</p>
            <label style={styles.confirmLabel}>
              <input
                type="checkbox"
                checked={form.terms_accepted}
                onChange={(e) => updateField('terms_accepted', e.target.checked)}
                style={styles.checkboxInput}
              />
              <span>{t.declarationConfirm}</span>
            </label>
          </div>
        </div>
      </section>

      {/* Form Footer Actions */}
      <div style={styles.actionsBar}>
        <button type="button" onClick={handleReset} style={styles.resetBtn}>
          <RotateCcw size={16} />
          <span>{t.resetBtn}</span>
        </button>

        <button type="submit" style={styles.submitBtn}>
          <CheckCircle2 size={18} />
          <span>{t.submitBtn}</span>
        </button>
      </div>
    </form>
  );
}

const styles = {
  formContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  errorBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    backgroundColor: '#fef2f2',
    border: '1px solid #fca5a5',
    borderRadius: '10px',
    color: '#b91c1c',
    fontSize: '14px',
    fontWeight: '600',
  },
  successBanner: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    padding: '14px 16px',
    backgroundColor: '#ecfdf5',
    border: '1px solid #6ee7b7',
    borderRadius: '10px',
    color: '#065f46',
    fontSize: '14px',
  },
  twoColGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
    gap: '18px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    border: '1px solid #e5e7eb',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
  },
  cardHeader: {
    backgroundColor: '#0f2b5b',
    color: '#ffffff',
    padding: '11px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    fontWeight: '700',
  },
  cardBody: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#374151',
  },
  required: {
    color: '#dc2626',
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    fontSize: '14px',
    color: '#111827',
    backgroundColor: '#f9fafb',
    outline: 'none',
  },
  chipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '4px',
  },
  chip: {
    padding: '4px 10px',
    borderRadius: '9999px',
    border: '1px solid #d1d5db',
    backgroundColor: '#ffffff',
    color: '#4b5563',
    fontSize: '12px',
    fontWeight: '500',
  },
  chipActive: {
    backgroundColor: '#0f2b5b',
    borderColor: '#0f2b5b',
    color: '#ffffff',
  },
  conditionRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  conditionBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 14px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#ffffff',
    color: '#374151',
    fontSize: '13px',
    fontWeight: '600',
  },
  conditionBtnActive: {
    borderColor: '#0f2b5b',
    backgroundColor: '#eff6ff',
    color: '#0f2b5b',
  },
  radioDot: {
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    border: '2px solid #9ca3af',
    display: 'inline-block',
  },
  radioDotActive: {
    borderColor: '#0f2b5b',
    backgroundColor: '#0f2b5b',
    boxShadow: 'inset 0 0 0 2px #ffffff',
  },
  durationGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '16px',
    alignItems: 'start',
  },
  presetRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  presetBtn: {
    padding: '9px 14px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#f9fafb',
    color: '#374151',
    fontSize: '13px',
    fontWeight: '600',
  },
  presetBtnActive: {
    backgroundColor: '#0f2b5b',
    borderColor: '#0f2b5b',
    color: '#ffffff',
  },
  endDateBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    marginTop: '6px',
    padding: '6px 10px',
    backgroundColor: '#eff6ff',
    color: '#1e40af',
    borderRadius: '6px',
    fontSize: '12px',
    width: 'fit-content',
  },
  accessoriesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '10px',
  },
  checkboxCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#f9fafb',
    fontSize: '13px',
    fontWeight: '600',
    color: '#374151',
    cursor: 'pointer',
  },
  checkboxCardActive: {
    borderColor: '#0f2b5b',
    backgroundColor: '#eff6ff',
    color: '#0f2b5b',
  },
  checkboxInput: {
    width: '16px',
    height: '16px',
    accentColor: '#0f2b5b',
    cursor: 'pointer',
  },
  toggleTermsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(255,255,255,0.14)',
    border: 'none',
    color: '#ffffff',
    padding: '5px 10px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '600',
  },
  termsList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '12px',
    backgroundColor: '#f8fafc',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
  },
  termItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '13px',
    color: '#334155',
    lineHeight: '1.5',
  },
  termNumber: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: '#dc2626',
    color: '#ffffff',
    fontSize: '11px',
    fontWeight: '700',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: '2px',
  },
  declarationBox: {
    padding: '14px',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  declarationTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#b91c1c',
    fontWeight: '700',
    fontSize: '14px',
  },
  declarationText: {
    fontSize: '13px',
    color: '#374151',
    lineHeight: '1.6',
  },
  confirmLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    fontWeight: '700',
    color: '#111827',
    cursor: 'pointer',
    marginTop: '4px',
  },
  actionsBar: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
    paddingTop: '4px',
  },
  resetBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '11px 18px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#ffffff',
    color: '#374151',
    fontSize: '14px',
    fontWeight: '600',
  },
  submitBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '11px 22px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#dc2626',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: '700',
    boxShadow: '0 2px 4px rgba(220, 38, 38, 0.25)',
  },
};
