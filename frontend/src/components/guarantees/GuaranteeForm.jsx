import React, { useState, useMemo, useEffect } from 'react';
import {
  User,
  Laptop,
  ShieldCheck,
  Gift,
  FileText,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Calendar,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  GUARANTEE_TRANSLATIONS,
  DEVICE_TYPE_KEYS,
  POPULAR_DEVICE_BRANDS,
  WARRANTY_DURATION_PRESETS,
  MAX_CONDITIONS_COUNT,
  MAX_CONDITION_CHARS,
  MAX_TOTAL_CONDITIONS_CHARS,
} from './guaranteeTranslations';

const getTodayDate = () => new Date().toISOString().split('T')[0];

const createInitialFormState = (lang = 'ar') => ({
  client_name: '',
  client_phone: '',
  client_cin: '',
  device_type: 'phone',
  custom_device_type: '',
  device_brand: '',
  device_model: '',
  device_imei: '',
  device_condition: 'excellent',
  warranty_months: 3,
  start_date: getTodayDate(),
  accessories: {
    charger: false,
    cable: false,
    case: false,
    other: false,
  },
  other_accessory: '',
  terms: [...(GUARANTEE_TRANSLATIONS[lang] || GUARANTEE_TRANSLATIONS.ar).terms],
});

function computeEndDate(startDateStr, months) {
  if (!startDateStr || !months || Number(months) < 1) return '';
  const date = new Date(startDateStr + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return '';
  date.setMonth(date.getMonth() + Number(months));
  return date.toISOString().split('T')[0];
}

export default function GuaranteeForm({
  language = 'ar',
  onSubmitSuccess,
  isSubmitting = false,
  serverError = '',
}) {
  const t = GUARANTEE_TRANSLATIONS[language] || GUARANTEE_TRANSLATIONS.ar;
  const isRtl = t.dir === 'rtl';

  const [form, setForm] = useState(() => createInitialFormState(language));
  const [termsEdited, setTermsEdited] = useState(false);
  const [customDuration, setCustomDuration] = useState(false);
  const [showTerms, setShowTerms] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState(null);

  // Sync default terms when switching language if user hasn't customized them yet
  useEffect(() => {
    if (!termsEdited) {
      setForm((prev) => ({
        ...prev,
        terms: [...t.terms],
      }));
    }
  }, [language, termsEdited, t.terms]);

  const endDate = useMemo(
    () => computeEndDate(form.start_date, form.warranty_months),
    [form.start_date, form.warranty_months]
  );

  const totalTermsChars = useMemo(
    () => form.terms.reduce((sum, item) => sum + item.length, 0),
    [form.terms]
  );

  const isPhone = form.device_type === 'phone';
  const isCustomDevice = form.device_type === 'other';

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

  const handleUpdateTerm = (index, value) => {
    const otherChars = form.terms.reduce(
      (sum, item, idx) => (idx === index ? sum : sum + item.length),
      0
    );
    const allowedForThis = Math.min(
      MAX_CONDITION_CHARS,
      Math.max(0, MAX_TOTAL_CONDITIONS_CHARS - otherChars)
    );
    const clampedValue = value.slice(0, allowedForThis);

    setTermsEdited(true);
    setForm((prev) => {
      const next = [...prev.terms];
      next[index] = clampedValue;
      return { ...prev, terms: next };
    });
    if (errorMsg) setErrorMsg('');
    if (submittedPayload) setSubmittedPayload(null);
  };

  const handleAddTerm = () => {
    if (form.terms.length >= MAX_CONDITIONS_COUNT) return;
    if (totalTermsChars >= MAX_TOTAL_CONDITIONS_CHARS) return;
    setTermsEdited(true);
    setForm((prev) => ({
      ...prev,
      terms: [...prev.terms, ''],
    }));
  };

  const handleRemoveTerm = (index) => {
    if (form.terms.length <= 1) return;
    setTermsEdited(true);
    setForm((prev) => ({
      ...prev,
      terms: prev.terms.filter((_, idx) => idx !== index),
    }));
  };

  const handleResetTerms = () => {
    setTermsEdited(false);
    setForm((prev) => ({
      ...prev,
      terms: [...t.terms],
    }));
  };

  const handleReset = () => {
    setForm(createInitialFormState(language));
    setTermsEdited(false);
    setCustomDuration(false);
    setErrorMsg('');
    setSubmittedPayload(null);
  };

  const validateForm = () => {
    if (!form.client_name.trim()) return t.validation.clientName;
    if (!form.client_phone.trim()) return t.validation.clientPhone;
    if (isCustomDevice && !form.custom_device_type.trim()) return t.validation.customDeviceType;
    if (!form.device_brand.trim()) return t.validation.deviceBrand;
    if (!form.device_model.trim()) return t.validation.deviceModel;
    if (isPhone && !form.device_imei.trim()) return t.validation.deviceImei;
    if (!form.start_date) return t.validation.startDate;
    if (!form.warranty_months || Number(form.warranty_months) < 1) return t.validation.duration;

    const nonEmptyTerms = form.terms.map((item) => item.trim()).filter(Boolean);
    if (nonEmptyTerms.length === 0) return t.validation.termsEmpty;
    if (totalTermsChars > MAX_TOTAL_CONDITIONS_CHARS) return t.validation.termsTooLong;

    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    const resolvedDeviceTypeLabel = isCustomDevice
      ? form.custom_device_type.trim()
      : t.deviceTypes[form.device_type];

    const payload = {
      ...form,
      client_name: form.client_name.trim(),
      client_phone: form.client_phone.trim(),
      client_cin: form.client_cin.trim(),
      device_type: form.device_type,
      device_type_label: resolvedDeviceTypeLabel,
      custom_device_type: isCustomDevice ? form.custom_device_type.trim() : '',
      device_brand: form.device_brand.trim(),
      device_model: form.device_model.trim(),
      device_imei: form.device_imei.trim(),
      warranty_months: Number(form.warranty_months),
      end_date: endDate,
      language,
      other_accessory: form.accessories.other ? form.other_accessory.trim() : '',
      terms: form.terms.map((item) => item.trim()).filter(Boolean),
    };

    setErrorMsg('');
    setSubmittedPayload(payload);
    if (onSubmitSuccess) {
      onSubmitSuccess(payload);
    }
  };

  const canAddTerm =
    form.terms.length < MAX_CONDITIONS_COUNT && totalTermsChars < MAX_TOTAL_CONDITIONS_CHARS - 10;

  return (
    <form onSubmit={handleSubmit} dir={t.dir} style={styles.formContainer}>
      {(errorMsg || serverError) && (
        <div style={styles.errorBanner} role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>{errorMsg || serverError}</span>
        </div>
      )}

      {submittedPayload && (
        <div style={styles.successBanner} role="status">
          <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: '700' }}>{t.savedNotice}</div>
            <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.9 }}>
              {submittedPayload.client_name} — {submittedPayload.device_type_label} ({submittedPayload.device_brand}{' '}
              {submittedPayload.device_model})
              {submittedPayload.device_imei && (
                <>
                  {' '}
                  • IMEI/SN:{' '}
                  <span dir="ltr" style={{ fontFamily: 'monospace', fontWeight: '600' }}>
                    {submittedPayload.device_imei}
                  </span>
                </>
              )}{' '}
              • {submittedPayload.warranty_months} {t.monthsUnit}
            </div>
          </div>
        </div>
      )}

      {/* Top 2-Column Grid: Client Info & Product/Device Info */}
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

        {/* Product / Device Info Card */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <Laptop size={18} />
            <span>{t.deviceSection}</span>
          </div>
          <div style={styles.cardBody}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {t.deviceType} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <select
                value={form.device_type}
                onChange={(e) => updateField('device_type', e.target.value)}
                style={styles.input}
              >
                {DEVICE_TYPE_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t.deviceTypes[key]}
                  </option>
                ))}
              </select>
            </div>

            {isCustomDevice && (
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  {t.customDeviceType} <span style={styles.required}>{t.requiredMark}</span>
                </label>
                <input
                  type="text"
                  value={form.custom_device_type}
                  onChange={(e) => updateField('custom_device_type', e.target.value)}
                  placeholder={t.customDevicePlaceholder}
                  style={styles.input}
                />
              </div>
            )}

            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {t.deviceBrand} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <input
                type="text"
                value={form.device_brand}
                onChange={(e) => updateField('device_brand', e.target.value)}
                placeholder={t.deviceBrandPlaceholder}
                style={styles.input}
              />
              <div style={styles.chipRow}>
                {POPULAR_DEVICE_BRANDS.map((brand) => {
                  const active = form.device_brand.toLowerCase() === brand.toLowerCase();
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => updateField('device_brand', brand)}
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
                {t.deviceModel} <span style={styles.required}>{t.requiredMark}</span>
              </label>
              <input
                type="text"
                value={form.device_model}
                onChange={(e) => updateField('device_model', e.target.value)}
                placeholder={t.deviceModelPlaceholder}
                style={styles.input}
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {isPhone ? t.deviceImeiRequired : t.deviceSerialOptional}{' '}
                {isPhone && <span style={styles.required}>{t.requiredMark}</span>}
              </label>
              <input
                type="text"
                dir="ltr"
                value={form.device_imei}
                onChange={(e) => updateField('device_imei', e.target.value)}
                placeholder={isPhone ? t.deviceImeiPlaceholder : t.deviceSerialPlaceholder}
                style={{
                  ...styles.input,
                  fontFamily: 'monospace',
                  letterSpacing: '0.5px',
                  textAlign: isRtl ? 'right' : 'left',
                }}
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>{t.deviceCondition}</label>
              <div style={styles.conditionRow}>
                {['excellent', 'good', 'used_marks'].map((condKey) => {
                  const isSelected = form.device_condition === condKey;
                  return (
                    <button
                      key={condKey}
                      type="button"
                      onClick={() => updateField('device_condition', condKey)}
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
            {['charger', 'cable', 'case', 'other'].map((accKey) => {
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

      {/* Editable Warranty Conditions (Single-page size constrained) */}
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

        {showTerms && (
          <div style={styles.cardBody}>
            <div style={styles.termsMetaBar}>
              <span style={styles.termsHintText}>
                {t.conditionsSizeHint}: {MAX_CONDITIONS_COUNT} {t.conditionsCountLabel} /{' '}
                {MAX_TOTAL_CONDITIONS_CHARS} {t.charBudgetLabel}
              </span>
              <div style={styles.termsCounters}>
                <span style={styles.counterBadge}>
                  {t.conditionsCountLabel}: {form.terms.length} / {MAX_CONDITIONS_COUNT}
                </span>
                <span
                  style={{
                    ...styles.counterBadge,
                    ...(totalTermsChars > MAX_TOTAL_CONDITIONS_CHARS * 0.9
                      ? styles.counterBadgeWarn
                      : {}),
                  }}
                >
                  {t.charBudgetLabel}: {totalTermsChars} / {MAX_TOTAL_CONDITIONS_CHARS}
                </span>
              </div>
            </div>

            <div style={styles.termsEditList}>
              {form.terms.map((term, idx) => (
                <div key={idx} style={styles.termEditRow}>
                  <span style={styles.termNumber}>{idx + 1}</span>
                  <input
                    type="text"
                    value={term}
                    maxLength={MAX_CONDITION_CHARS}
                    onChange={(e) => handleUpdateTerm(idx, e.target.value)}
                    placeholder={t.conditionPlaceholder}
                    style={styles.termInput}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveTerm(idx)}
                    disabled={form.terms.length <= 1}
                    title={t.removeConditionTitle}
                    style={{
                      ...styles.removeTermBtn,
                      opacity: form.terms.length <= 1 ? 0.35 : 1,
                      cursor: form.terms.length <= 1 ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            <div style={styles.termsActionsRow}>
              <button
                type="button"
                onClick={handleAddTerm}
                disabled={!canAddTerm}
                style={{
                  ...styles.addTermBtn,
                  opacity: canAddTerm ? 1 : 0.45,
                  cursor: canAddTerm ? 'pointer' : 'not-allowed',
                }}
              >
                <Plus size={15} />
                <span>{t.addCondition}</span>
              </button>

              <button type="button" onClick={handleResetTerms} style={styles.resetTermsBtn}>
                <RotateCcw size={14} />
                <span>{t.resetConditions}</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Form Footer Actions */}
      <div style={styles.actionsBar}>
        <button type="button" onClick={handleReset} style={styles.resetBtn}>
          <RotateCcw size={16} />
          <span>{t.resetBtn}</span>
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            ...styles.submitBtn,
            opacity: isSubmitting ? 0.7 : 1,
            cursor: isSubmitting ? 'wait' : 'pointer',
          }}
        >
          <CheckCircle2 size={18} />
          <span>
            {isSubmitting
              ? language === 'ar'
                ? 'جاري الحفظ...'
                : 'Enregistrement...'
              : t.submitBtn}
          </span>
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
  termsMetaBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '8px',
    padding: '8px 12px',
    backgroundColor: '#f8fafc',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
  },
  termsHintText: {
    fontSize: '12px',
    color: '#475569',
    fontWeight: '500',
  },
  termsCounters: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  counterBadge: {
    fontSize: '12px',
    fontWeight: '700',
    padding: '3px 8px',
    borderRadius: '6px',
    backgroundColor: '#e2e8f0',
    color: '#1e293b',
  },
  counterBadgeWarn: {
    backgroundColor: '#fef3c7',
    color: '#92400e',
  },
  termsEditList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  termEditRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  termNumber: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: '#dc2626',
    color: '#ffffff',
    fontSize: '12px',
    fontWeight: '700',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  termInput: {
    flex: 1,
    padding: '8px 12px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    fontSize: '13px',
    color: '#111827',
    backgroundColor: '#ffffff',
    outline: 'none',
  },
  removeTermBtn: {
    padding: '8px',
    borderRadius: '8px',
    border: '1px solid #fecaca',
    backgroundColor: '#fef2f2',
    color: '#dc2626',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  termsActionsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '10px',
    paddingTop: '4px',
  },
  addTermBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    borderRadius: '8px',
    border: '1px solid #0f2b5b',
    backgroundColor: '#eff6ff',
    color: '#0f2b5b',
    fontSize: '13px',
    fontWeight: '600',
  },
  resetTermsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 12px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#ffffff',
    color: '#4b5563',
    fontSize: '12px',
    fontWeight: '600',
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
