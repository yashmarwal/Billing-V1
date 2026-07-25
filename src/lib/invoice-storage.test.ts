import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { emptyTemplateInvoice } from './invoice-storage';
import type { TemplateConfig } from './types';

describe('emptyTemplateInvoice', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2024-01-15T12:00:00Z'));

    // Mock crypto.randomUUID
    vi.stubGlobal('crypto', {
      randomUUID: () => 'mock-uuid-1234'
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  const getBaseConfig = (): TemplateConfig => ({
    category: 'test-category',
    documentTitle: 'Test Document',
    displayName: 'Test',
    icon: 'file',
    description: 'Test description',
    senderLabel: 'From',
    receiverLabel: 'To',
    senderFields: [],
    receiverFields: [],
    lineItemColumns: [],
    lineItemCompute: 'qty*rate',
    extraFields: [],
    taxes: [],
    notes: '',
    showAmountInWords: false,
    showSignatureBlock: false,
    color: '#000000',
    accentBg: '#ffffff',
  });

  it('should correctly initialize taxEnabled mapped from config.taxes', () => {
    const config = getBaseConfig();
    config.taxes = [
      { key: 'tax1', label: 'Tax 1', rate: 10, enabled: true, toggleable: true },
      { key: 'tax2', label: 'Tax 2', rate: 5, enabled: false, toggleable: true },
    ];

    const result = emptyTemplateInvoice(config);
    expect(result.taxEnabled).toEqual({
      tax1: true,
      tax2: false,
    });
  });

  it('should format specific date extra fields correctly based on current time', () => {
    const config = getBaseConfig();
    config.extraFields = [
      { key: 'invoiceDate', label: 'Invoice Date', type: 'date' },
      { key: 'billDate', label: 'Bill Date', type: 'date' },
      { key: 'paymentDate', label: 'Payment Date', type: 'date' },
      { key: 'otherField', label: 'Other', type: 'text' },
    ];

    const result = emptyTemplateInvoice(config);
    expect(result.extraFields).toEqual({
      invoiceDate: '2024-01-15',
      billDate: '2024-01-15',
      paymentDate: '2024-01-15',
      otherField: '',
    });
  });

  it('should correctly initialize line item columns', () => {
    const config = getBaseConfig();
    config.lineItemColumns = [
      { key: 'desc', label: 'Description', type: 'text' },
      { key: 'amount', label: 'Amount', type: 'number' },
      { key: 'customSelect', label: 'Select', type: 'select' },
    ];

    const result = emptyTemplateInvoice(config);
    expect(result.items).toHaveLength(1);
    expect(result.items[0]).toEqual({
      id: 'mock-uuid-1234',
      desc: '',
      amount: 0,
      customSelect: '',
    });
  });

  it('should correctly initialize sender and receiver fields', () => {
    const config = getBaseConfig();
    config.senderFields = [
      { key: 's1', label: 'Sender 1', type: 'text' },
      { key: 's2', label: 'Sender 2', type: 'number' }, // type shouldn't matter for initial value
    ];
    config.receiverFields = [
      { key: 'r1', label: 'Receiver 1', type: 'text' },
    ];

    const result = emptyTemplateInvoice(config);
    expect(result.sender).toEqual({
      logo: '',
      s1: '',
      s2: '',
    });
    expect(result.receiver).toEqual({
      r1: '',
    });
  });

  it('should have correct default settings including mapped documentTitle', () => {
    const config = getBaseConfig();
    config.documentTitle = 'Custom Title';

    const result = emptyTemplateInvoice(config);
    expect(result.settings).toEqual({
      roundOff: false,
      saveToLocal: true,
      watermark: false,
      taxMode: 'cgst-sgst',
      documentTitle: 'Custom Title',
    });
  });
});
