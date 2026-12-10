import { FC, useState, useEffect } from 'react';

interface ProductQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  modalTitle?: string;
  icon?: string;
  selectedCompany?: string;
  targetEmail?: string;
  defaultMessage?: string;
  placeholderMessage?: string;
  submitLabel?: string;
}

export const ProductQuoteModal: FC<ProductQuoteModalProps> = ({
  isOpen,
  onClose,
  productName,
  modalTitle = 'Request a Quote',
  icon = 'request_quote',
  selectedCompany = 'Theta Controls and Systems Private Limited',
  targetEmail = 'webleads@thetacosys.com',
  defaultMessage,
  placeholderMessage = 'Share required model, input channels, specifications, and quantity...',
  submitLabel = 'Send Quote Request',
}) => {
  const initialMessage =
    defaultMessage || `Requesting quotation and technical details for ${productName}.`;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: initialMessage,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setError('');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: initialMessage,
      });
    }
  }, [isOpen, initialMessage]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          selectedCompany,
          message: `[Product Quote: ${productName}]\n${formData.message}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to submit quote request.');
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 fade-in"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest max-w-xl w-full rounded-xs shadow-2xl border border-outline-variant/30 flex flex-col overflow-hidden max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 border-b border-outline-variant/15 bg-surface-container-low flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xs bg-secondary text-white flex items-center justify-center shrink-0 shadow-xs">
              <span className="material-symbols-outlined text-[20px]">{icon}</span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-primary">
                {modalTitle}
              </h3>
              <span className="text-[11px] text-outline font-body block">
                {productName}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-outline hover:text-primary cursor-pointer"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-secondary/15 text-secondary flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-[36px]">check_circle</span>
              </div>
              <h4 className="font-display text-lg font-bold text-primary mb-2">
                Quote Request Sent!
              </h4>
              <p className="font-body text-xs text-on-surface-variant max-w-md mx-auto leading-relaxed mb-5">
                Your quotation request for <strong className="text-primary">{productName}</strong> has been dispatched directly to <strong className="text-primary">{selectedCompany}</strong> (<span className="font-mono text-secondary">{targetEmail}</span>).
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-secondary text-white font-body text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-primary transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Target Company Routing Banner */}
              <div className="p-3 bg-surface-container-low rounded-xs border border-outline-variant/20 flex items-start gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">corporate_fare</span>
                <div className="text-xs font-body">
                  <div className="font-bold text-primary">{selectedCompany}</div>
                  <div className="text-[11px] text-outline">
                    Direct Quotation Desk: <span className="font-mono text-secondary font-semibold">{targetEmail}</span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xs text-xs text-red-700 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">error</span>
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-body text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant/30 rounded-xs font-body text-xs text-primary focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-body text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. r.sharma@company.com"
                    className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant/30 rounded-xs font-body text-xs text-primary focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-body text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +91 98220 00000"
                    className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant/30 rounded-xs font-body text-xs text-primary focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-body text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                    Organization / Company
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Bharat Forge Ltd"
                    className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant/30 rounded-xs font-body text-xs text-primary focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-body text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                  Product / Technical Requirements *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={placeholderMessage}
                  className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant/30 rounded-xs font-body text-xs text-primary leading-relaxed focus:outline-none focus:border-secondary transition-colors"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-outline-variant/15">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-outline hover:text-primary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 bg-secondary hover:bg-primary text-white font-body text-xs font-bold uppercase tracking-wider rounded-xs shadow-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <span>{submitting ? 'Sending...' : submitLabel}</span>
                  <span className="material-symbols-outlined text-[16px]">send</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
