'use client';

import { useEffect, useMemo, useState } from 'react';
import ProductOverview from './ProductOverview';
import { withBase } from '../../utils/basePath';
import styles from './index.module.css';

const PROJECT_TIMING_OPTIONS = [
  { id: 'entro_30', label: 'Entro 30 giorni' },
  { id: 'entro_90', label: 'In 2-3 mesi' },
  { id: 'oltre_90', label: 'Più avanti' },
];

const PROPERTY_STATUS_OPTIONS = [
  { id: 'abitato', label: 'Abitazione abitata' },
  { id: 'ristrutturazione', label: 'In ristrutturazione' },
  { id: 'nuova_costruzione', label: 'Nuova costruzione' },
];

const INITIAL_FORM_STATE = {
  workType: '',
  extras: [],
  projectTiming: '',
  propertyStatus: '',
  location: '',
  notes: '',
  name: '',
  email: '',
  phone: '',
};

function StepIndicator({ current, total }) {
  if (total <= 1) return null;
  return (
    <div className={styles.stepIndicator} aria-hidden="true">
      {Array.from({ length: total }).map((_, index) => (
        <span
          key={index}
          className={`${styles.stepDot} ${index === current ? styles.stepDotActive : ''}`}
        />
      ))}
    </div>
  );
}

const DEFAULT_EXTRAS = [
  { id: 'persiane', label: 'Persiane' },
  { id: 'tapparelle', label: 'Tapparelle' },
  { id: 'cassonetti', label: 'Cassonetti' },
  { id: 'zanzariere', label: 'Zanzariere' },
  { id: 'porte', label: 'Porte interne' },
];

const TYPE_RECOMMENDATIONS = {
  pvc: ['persiane', 'tapparelle', 'cassonetti', 'zanzariere'],
  alluminio: ['persiane', 'tapparelle', 'cassonetti'],
  porta: ['tapparelle', 'cassonetti'],
  scorrevole: ['zanzariere', 'tapparelle', 'persiane'],
  default: ['tapparelle', 'cassonetti', 'zanzariere'],
};

function formatList(items = []) {
  const filtered = items.filter(Boolean);
  if (filtered.length === 0) return '';
  if (filtered.length === 1) return filtered[0];
  if (filtered.length === 2) return `${filtered[0]} e ${filtered[1]}`;
  return `${filtered.slice(0, -1).join(', ')} e ${filtered.at(-1)}`;
}

function capitalize(str = '') {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatExtras(extras) {
  if (!extras.length) return 'Nessun elemento aggiuntivo';
  const labels = extras
    .map((item) => (typeof item === 'string' ? item : item?.label))
    .filter(Boolean);
  if (labels.length === 0) return 'Nessun elemento aggiuntivo';
  return formatList(labels);
}

function getRecommendedExtras(product, extras = []) {
  const types = Array.isArray(product?.types) ? product.types : [];
  const recommendedIds = new Set();

  if (types.length === 0) {
    TYPE_RECOMMENDATIONS.default.forEach((id) => recommendedIds.add(id));
  } else {
    types.forEach((type) => {
      const list = TYPE_RECOMMENDATIONS[type] || TYPE_RECOMMENDATIONS.default;
      list.forEach((id) => recommendedIds.add(id));
    });
  }

  const recommended = extras.filter((extra) => recommendedIds.has(extra.id));
  if (recommended.length > 0) return recommended;

  return extras.slice(0, 3);
}

function formatCategoryLabel(categoryName) {
  if (!categoryName) return 'elementi';
  const lower = categoryName.toLowerCase();
  return lower;
}

function buildPrimaryOptions(productName, product, recommendedExtras, categoryName) {
  const name = productName || 'questo prodotto';
  const lowerName = name.toLowerCase();
  const extrasLabels = recommendedExtras.map((extra) => extra.label.toLowerCase());
  const extrasText = formatList(extrasLabels);

  const categoryLabel = formatCategoryLabel(categoryName);
  const soloDescription = `Nuova installazione o sostituzione degli attuali ${categoryLabel} con ${name}.`;
  const comboDescription = extrasText
    ? `Abbiamo già pronto il pacchetto con ${extrasText}. Scegli solo quello che ti serve, al miglior prezzo.`
    : 'Abbiamo già pronto un pacchetto con elementi coordinati. Scegli solo quello che ti serve, al miglior prezzo.';
  const comboMeta = extrasText ? `esempio: ${categoryLabel} + ${capitalize(extrasText)}` : undefined;

  const personalDescription = `Non so cosa devo cambiare esattamente, se solo ${categoryLabel} o più elementi.`;
  const needsConsultation =
    Array.isArray(product?.types) && product.types.some((type) => type === 'scorrevole');

  return [
    {
      id: 'solo_principale',
      title: `Solo ${categoryLabel}`,
      description: soloDescription,
      meta: 'Offriamo sopralluogo gratuito con rilievo misure e preventivo completo di posa trasparente.',
    },
    {
      id: 'combo',
      title: `${categoryLabel} + altri elementi`,
      description: comboDescription,
      badge: 'PACCHETTO COMPLETO',
      meta: comboMeta,
    },
    {
      id: 'personalizzato',
      title: needsConsultation ? 'Progetto completo con consulenza' : 'Non lo so',
      description: personalDescription,
      meta: 'Valutiamo insieme con un sopralluogo e preventivo',
    },
  ];
}

function buildMailtoLink(categoryName, formState, primaryOptions, product) {
  const subject = `Richiesta preventivo ${categoryName || 'X-INFISSI'}`;
  const lines = [
    `Categoria: ${categoryName || 'Prodotti'}`,
    product?.modelName ? `Prodotto: ${product.modelName}` : undefined,
    `Tipo di lavoro: ${
      primaryOptions.find((option) => option.id === formState.workType)?.title ||
      formState.workType ||
      'Non specificato'
    }`,
    `Elementi aggiuntivi: ${formatExtras(formState.extras)}`,
    `Tempistiche: ${
      PROJECT_TIMING_OPTIONS.find((option) => option.id === formState.projectTiming)?.label ||
      'Non indicate'
    }`,
    `Stato immobile: ${
      PROPERTY_STATUS_OPTIONS.find((option) => option.id === formState.propertyStatus)?.label ||
      'Non indicato'
    }`,
    `Località: ${formState.location || 'Non indicata'}`,
    `Note: ${formState.notes || '—'}`,
    '',
    `Nome: ${formState.name || '—'}`,
    `Email: ${formState.email || '—'}`,
    `Telefono: ${formState.phone || '—'}`,
  ].filter(Boolean);

  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:info@x-infissi.it?subject=${encodeURIComponent(subject)}&body=${body}`;
}

function PreventivoPopUp({
  categoryName,
  renderTrigger,
  defaultProduct = null,
  products = [],
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [productList, setProductList] = useState(Array.isArray(products) ? products : []);
  const [activeProduct, setActiveProduct] = useState(defaultProduct);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [formState, setFormState] = useState(INITIAL_FORM_STATE);
  const [currentStep, setCurrentStep] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setProductList(Array.isArray(products) ? products : []);
  }, [products]);

  useEffect(() => {
    setGalleryIndex(0);
  }, [activeProduct]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const openModal = (productData = null, options = {}) => {
    const optionProducts = Array.isArray(options.products) ? options.products : [];
    const sourceProducts =
      optionProducts.length > 0 ? optionProducts : Array.isArray(products) ? products : [];

    // ERRORE LOGICO RIMOSSO DA QUI
    
    setProductList(sourceProducts);
    const nextProduct = productData || sourceProducts.find(Boolean) || defaultProduct || null;
    setActiveProduct(nextProduct);
    setGalleryIndex(0);
    setFormState(INITIAL_FORM_STATE);
    setCurrentStep(0);
    setIsOpen(true);
  };

  // LOGICA DI RESET SPOSTATA QUI
  const closeModal = () => {
    setIsOpen(false);
    setIsExpanded(false); // Aggiunto reset
  };

  const productDisplayName =
    activeProduct?.modalDetails?.title ||
    activeProduct?.modelName ||
    categoryName ||
    'questo prodotto';

  const extrasOptions = DEFAULT_EXTRAS;
  const recommendedExtras = useMemo(
    () => getRecommendedExtras(activeProduct, extrasOptions),
    [activeProduct, extrasOptions],
  );
  const productLabelCopy = productDisplayName || 'questo prodotto';
  const primaryOptions = useMemo(
    () => buildPrimaryOptions(productDisplayName, activeProduct, recommendedExtras, categoryName),
    [productDisplayName, activeProduct, recommendedExtras, categoryName],
  );
  const primaryQuestion = 'Di cosa hai bisogno?';
  const extrasQuestion = 'Vuoi aggiungere elementi coordinati?';

  const showExtrasStep =
    formState.workType === 'combo' && Array.isArray(extrasOptions) && extrasOptions.length > 0;
  const steps = useMemo(() => {
    const sequence = ['workType'];
    if (showExtrasStep) sequence.push('extras');
    sequence.push('project');
    sequence.push('contact');
    return sequence;
  }, [showExtrasStep]);

  const activeStepKey = steps[currentStep] ?? steps[0];

  const handleRadioChange = (field, value) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'workType' ? { extras: [] } : {}),
    }));
  };

  const toggleExtra = (extra) => {
    setFormState((prev) => {
      const exists = prev.extras.some((item) => item.id === extra.id);
      return {
        ...prev,
        extras: exists ? prev.extras.filter((item) => item.id !== extra.id) : [...prev.extras, extra],
      };
    });
  };

  const handleInputChange = (field, value) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const mailtoLink = useMemo(
    () => buildMailtoLink(categoryName, formState, primaryOptions, activeProduct),
    [categoryName, formState, primaryOptions, activeProduct],
  );

  const canProceed = () => {
    if (activeStepKey === 'workType') return Boolean(formState.workType);
    if (activeStepKey === 'project') return Boolean(formState.projectTiming && formState.propertyStatus);
    if (activeStepKey === 'contact')
      return Boolean(formState.name && formState.email && formState.phone);
    return true;
  };

  const goNext = () => {
    if (currentStep < steps.length - 1 && canProceed()) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };
  
  // HANDLER PER LO SCROLL
  const handleModalScroll = (event) => {
    const scrollTop = event.currentTarget.scrollTop;
    if (scrollTop > 0 && !isExpanded) {
      setIsExpanded(true);
    } else if (scrollTop === 0 && isExpanded) {
      setIsExpanded(false);
    }
  };

  const triggerNode = renderTrigger ? renderTrigger({ open: openModal }) : null;
  const hasProductSwitch = productList.length > 1;

  const productDetails = activeProduct?.modalDetails || {};
  const productGallery = Array.isArray(productDetails.gallery) && productDetails.gallery.length > 0
    ? productDetails.gallery
    : activeProduct?.imageUrl
      ? [activeProduct.imageUrl]
      : [];
  const productBadge = productDetails.badge || activeProduct?.tag || '';
  const productTitle = productDetails.title || activeProduct?.modelName || categoryName;
  const productPrice = productDetails.price || activeProduct?.price || '';
  const productFeatureItems = Array.isArray(productDetails.features) && productDetails.features.length > 0
    ? productDetails.features
    : (Array.isArray(productDetails.highlights) ? productDetails.highlights : (activeProduct?.description ? [{ description: activeProduct.description }] : []));
  const productColorPalette = Array.isArray(productDetails.colors)
    ? productDetails.colors
    : Array.isArray(activeProduct?.colors)
      ? activeProduct.colors
      : [];

  const modalContent = !isOpen
    ? null
    : (
      <div className={styles.backdrop} role="presentation" onClick={closeModal}>
        <div className={styles.modalWrapper} onClick={(event) => event.stopPropagation()}>
            {hasProductSwitch && (
              <div className={styles.switcherPopover}>
                <div className={styles.productSwitcher} role="tablist" aria-label="Seleziona modello">
                  {productList.map((product) => {
                    const chipLabel =
                      product?.modalDetails?.chipLabel ||
                      product?.modelName ||
                      product?.modalDetails?.title ||
                      'Prodotto';
                    const isActive = product?.id === activeProduct?.id;
                    return (
                      <button
                        key={product?.id || chipLabel}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`${styles.productChip} ${isActive ? styles.productChipActive : ''}`}
                        onClick={() => setActiveProduct(product)}
                      >
                        {chipLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div
              role="dialog"
              aria-modal="true"
              // APPLICA CLASSE E ON SCROLL
              className={`${styles.modal} ${isExpanded ? styles.modalExpanded : ''}`}
            >
              <div className={styles.modalHeader}>
                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={closeModal}
                  aria-label="Chiudi panoramica prodotto"
                >
                  ×
                </button>
              </div>

              <div className={styles.modalBody} onScroll={handleModalScroll}>
                <ProductOverview
                  activeProduct={activeProduct}
                  productList={productList}
                  onSelectProduct={setActiveProduct}
                  galleryImages={productGallery}
                  galleryIndex={galleryIndex}
                  onGalleryPrev={() =>
                    setGalleryIndex((prev) =>
                      productGallery.length ? (prev - 1 + productGallery.length) % productGallery.length : 0,
                    )
                  }
                  onGalleryNext={() =>
                    setGalleryIndex((prev) =>
                      productGallery.length ? (prev + 1) % productGallery.length : 0,
                    )
                  }
                  onGalleryDotSelect={setGalleryIndex}
                  productBadge={productBadge}
                  productTitle={productTitle}
                  productPrice={productPrice}
                  productFeatureItems={productFeatureItems}
                  productColorPalette={productColorPalette}
                />

                <div className={styles.quizSection}>
                  {activeStepKey === 'workType' && (
                    <div className={styles.quizBlock}>
                      <div className={styles.quizHeader}>
                        <div className={styles.quizTitleRow}>
                          <div className={styles.quizTitleGroup}>
                            <p className={`${styles.quizQuestion} ${styles.quizMainQuestion}`}>
                              {primaryQuestion}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className={styles.quizOptions}>
                        {primaryOptions.map((option) => (
                          <label
                            key={option.id}
                            className={`${styles.optionCard} ${
                              formState.workType === option.id ? styles.optionCardActive : ''
                            }`}
                          >
                            <input
                              type="radio"
                              name="workType"
                              value={option.id}
                              checked={formState.workType === option.id}
                              onChange={() => handleRadioChange('workType', option.id)}
                            />
                            <div className={styles.optionContent}>
                              {option.badge ? <span className={styles.optionBadge}>{option.badge}</span> : null}
                              <span className={styles.optionTitle}>{option.title}</span>
                              {option.description ? (
                                <span className={styles.optionDescription}>{option.description}</span>
                              ) : null}
                              {option.meta ? <span className={styles.optionMeta}>{option.meta}</span> : null}
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeStepKey === 'extras' && (
                    <div className={styles.quizBlock}>
                      <div className={styles.quizHeader}>
                        <p className={styles.quizQuestion}>{extrasQuestion}</p>
                        <p className={styles.quizLead}>
                          Possiamo coordinare più elementi nella stessa uscita della posa.
                        </p>
                      </div>
                      {recommendedExtras.length > 0 && (
                        <p className={styles.chipHint}>
                          Suggeriti per {productLabelCopy}: {formatList(recommendedExtras.map((item) => item.label))}
                        </p>
                      )}
                      <div className={styles.quizChips}>
                        {extrasOptions.map((extra) => {
                          const isSelected = formState.extras.some((item) => item.id === extra.id);
                          const isRecommended = recommendedExtras.some((item) => item.id === extra.id);
                          return (
                            <button
                              type="button"
                              key={extra.id}
                              className={`${styles.chipOption} ${isSelected ? styles.chipOptionActive : ''} ${
                                isRecommended ? styles.chipOptionRecommended : ''
                              }`}
                              onClick={() => toggleExtra(extra)}
                            >
                              {extra.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeStepKey === 'project' && (
                    <div className={styles.quizBlock}>
                      <div className={styles.quizHeader}>
                        <p className={styles.quizQuestion}>Tempistiche e stato degli ambienti</p>
                        <p className={styles.quizLead}>
                          Queste informazioni ci aiutano a pianificare rilievi, produzione e posa senza imprevisti.
                        </p>
                      </div>

                      <div className={styles.quizDualGrid}>
                        <div className={styles.choiceGroup}>
                          <p className={styles.choiceLabel}>Quando vorresti installare?</p>
                          <div className={styles.quizOptions}>
                            {PROJECT_TIMING_OPTIONS.map((option) => (
                              <label
                                key={option.id}
                                className={`${styles.optionCard} ${
                                  formState.projectTiming === option.id ? styles.optionCardActive : ''
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="projectTiming"
                                  value={option.id}
                                  checked={formState.projectTiming === option.id}
                                  onChange={() => handleRadioChange('projectTiming', option.id)}
                                />
                                <span>{option.label}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div className={styles.choiceGroup}>
                          <p className={styles.choiceLabel}>Com'è lo stato degli ambienti?</p>
                          <div className={styles.quizOptions}>
                            {PROPERTY_STATUS_OPTIONS.map((option) => (
                              <label
                                key={option.id}
                                className={`${styles.optionCard} ${
                                  formState.propertyStatus === option.id ? styles.optionCardActive : ''
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="propertyStatus"
                                  value={option.id}
                                  checked={formState.propertyStatus === option.id}
                                  onChange={() => handleRadioChange('propertyStatus', option.id)}
                                />
                                <span>{option.label}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className={styles.detailInputs}>
                        <label className={styles.inputField}>
                          <span>Località / Comune</span>
                          <input
                            type="text"
                            value={formState.location}
                            onChange={(event) => handleInputChange('location', event.target.value)}
                            placeholder="Es. Varese, Busto Arsizio..."
                          />
                        </label>
                        <label className={styles.inputField}>
                          <span>Note per il team</span>
                          <textarea
                            rows={3}
                            value={formState.notes}
                            onChange={(event) => handleInputChange('notes', event.target.value)}
                            placeholder="Specifica numero di serramenti, accessi o esigenze particolari"
                          />
                        </label>
                      </div>
                    </div>
                  )}

                {activeStepKey === 'contact' && (
                  <div className={styles.quizBlock}>
                    <div className={styles.quizHeader}>
                      <p className={styles.quizQuestion}>Come possiamo contattarti?</p>
                      <p className={styles.quizLead}>
                        Ti scriveremo o chiameremo entro poche ore lavorative con la proposta dedicata.
                      </p>
                    </div>
                    <div className={styles.contactGrid}>
                      <label className={styles.inputField}>
                        <span>Nome e cognome</span>
                        <input
                          type="text"
                          value={formState.name}
                          onChange={(event) => handleInputChange('name', event.target.value)}
                          placeholder="Il tuo nome"
                        />
                      </label>
                      <label className={styles.inputField}>
                        <span>Email</span>
                        <input
                          type="email"
                          value={formState.email}
                          onChange={(event) => handleInputChange('email', event.target.value)}
                          placeholder="nome@email.com"
                        />
                      </label>
                      <label className={styles.inputField}>
                        <span>Telefono</span>
                        <input
                          type="tel"
                          value={formState.phone}
                          onChange={(event) => handleInputChange('phone', event.target.value)}
                          placeholder="+39 ..."
                        />
                      </label>
                    </div>

                    <div className={styles.summaryCard}>
                      <p className={styles.summaryTitle}>Il tuo riepilogo</p>
                      <ul className={styles.summaryList}>
                        <li>
                          <span className={styles.summaryKey}>Modello scelto</span>
                          <span className={styles.summaryValue}>{productDisplayName}</span>
                        </li>
                        <li>
                          <span className={styles.summaryKey}>Tipo di intervento</span>
                          <span className={styles.summaryValue}>
                            {primaryOptions.find((option) => option.id === formState.workType)?.title || '—'}
                          </span>
                        </li>
                        {showExtrasStep && (
                          <li>
                            <span className={styles.summaryKey}>Elementi aggiuntivi</span>
                            <span className={styles.summaryValue}>{formatExtras(formState.extras)}</span>
                          </li>
                        )}
                        <li>
                          <span className={styles.summaryKey}>Tempistiche previste</span>
                          <span className={styles.summaryValue}>
                            {PROJECT_TIMING_OPTIONS.find((option) => option.id === formState.projectTiming)?.label || '—'}
                          </span>
                        </li>
                        <li>
                          <span className={styles.summaryKey}>Stato ambienti</span>
                          <span className={styles.summaryValue}>
                            {PROPERTY_STATUS_OPTIONS.find((option) => option.id === formState.propertyStatus)?.label || '—'}
                          </span>
                        </li>
                        {formState.location ? (
                          <li>
                            <span className={styles.summaryKey}>Località</span>
                            <span className={styles.summaryValue}>{formState.location}</span>
                          </li>
                        ) : null}
                        {formState.notes ? (
                          <li>
                            <span className={styles.summaryKey}>Note</span>
                            <span className={styles.summaryValue}>{formState.notes}</span>
                          </li>
                        ) : null}
                      </ul>
                    </div>
                  </div>
                )}

                <div className={styles.quizFooter}>
                  {currentStep > 0 && (
                    <button type="button" className={styles.secondaryBtn} onClick={goBack}>
                      Indietro
                    </button>
                  )}
                  {currentStep < steps.length - 1 && (
                    <button
                      type="button"
                      className={`${styles.primaryBtn} ${!canProceed() ? styles.primaryBtnDisabled : ''}`}
                      onClick={goNext}
                      disabled={!canProceed()}
                    >
                      Avanti
                    </button>
                  )}
                  {currentStep === steps.length - 1 && (
                    <a
                      href={mailtoLink}
                      className={`${styles.primaryBtn} ${!canProceed() ? styles.primaryBtnDisabled : ''}`}
                      onClick={closeModal}
                    >
                      Richiedi
                    </a>
                  )}
                  <StepIndicator current={currentStep} total={steps.length} />
                </div>
              </div>

              {activeStepKey === 'workType' && (
                <div className={styles.quizCta}>
                  <a className={styles.callCta} href="tel:+390000000000">
                    Chiama per sopralluogo
                    <span className={styles.techAvatar} aria-hidden="true">
                      <img src={withBase("/images/tecnico.jpg")} alt="Tecnico X-Infissi" />
                    </span>
                  </a>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    );

  return (
    <>
      {triggerNode}
      {modalContent}
    </>
  );
}

export default PreventivoPopUp;
