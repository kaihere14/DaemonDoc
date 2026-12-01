import React from "react";
import { Send, ChevronRight, Check, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDialog } from "../../hooks/useDialog";

const EmailComposerModal = ({
  isOpen,
  showConfirmModal,
  currentStep,
  steps,
  completedSteps,
  isRecipientsLoading,
  subject,
  setSubject,
  featureName,
  setFeatureName,
  recipientOptions,
  selectedRecipientIds,
  toggleRecipient,
  selectAllRecipients,
  clearAllRecipients,
  intro,
  setIntro,
  heroDescription,
  setHeroDescription,
  changes,
  addChangeBlock,
  removeChangeBlock,
  handleChangeUpdate,
  primaryCTA,
  setPrimaryCTA,
  date,
  setDate,
  goToPrevStep,
  goToNextStep,
  onClose,
}) => {
  useDialog(isOpen && !showConfirmModal, onClose);

  return (
    <AnimatePresence>
      {isOpen && !showConfirmModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="composer-step-title"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="rounded-panel-lg shadow-overlay border-border bg-card flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden border sm:h-[90vh] lg:flex-row"
          >
            <div className="border-border from-muted to-card border-b bg-linear-to-b p-5 sm:p-6 lg:w-72 lg:border-r lg:border-b-0">
              <div className="mb-8 hidden lg:block">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Send size={24} />
                </div>
                <h3 className="text-foreground font-black tracking-tight uppercase">
                  Broadcast
                </h3>
                <p className="text-muted-foreground text-xs">
                  Configure your update
                </p>
              </div>

              <div className="rounded-panel mb-5 border border-blue-100 bg-blue-50/70 p-4 dark:border-blue-950 dark:bg-blue-950">
                <p className="text-muted-foreground mb-1 font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                  Progress
                </p>
                <p className="text-2xl font-black text-blue-700 dark:text-blue-300">
                  {currentStep}/4
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-blue-100 dark:bg-blue-950">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${(currentStep / steps.length) * 100}%` }}
                  />
                </div>
                <p className="text-muted-foreground mt-2 text-xs">
                  {completedSteps} steps completed
                </p>
              </div>

              <div className="flex gap-3 overflow-x-auto lg:flex-col lg:gap-4">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className={`min-w-[150px] rounded-2xl border p-3 transition-all lg:min-w-0 ${
                      currentStep >= step.number
                        ? "border-blue-100 bg-blue-50/70 dark:border-blue-950 dark:bg-blue-950"
                        : "border-border bg-card"
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                          currentStep >= step.number
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {currentStep > step.number ? (
                          <Check size={14} />
                        ) : (
                          step.number
                        )}
                      </div>
                      <p
                        className={`text-sm font-bold ${
                          currentStep >= step.number
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {step.title}
                      </p>
                    </div>
                    <p className="text-muted-foreground text-xs">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col">
              <div className="border-border flex items-center justify-between border-b p-5 sm:p-6 sm:pb-4">
                <div>
                  <p className="text-muted-foreground mb-1 font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                    Step {currentStep}
                  </p>
                  <h2
                    id="composer-step-title"
                    className="text-foreground text-xl font-black sm:text-2xl"
                  >
                    {steps[currentStep - 1].title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close composer"
                  className="bg-muted text-muted-foreground hover:bg-muted flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
                {currentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-5 sm:space-y-6"
                  >
                    <div className="group">
                      <label className="text-muted-foreground mb-2 block font-mono text-[10px] font-black tracking-[0.24em] uppercase transition-colors group-focus-within:text-blue-600">
                        Email Subject
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="What's this update about?"
                        className="bg-muted text-foreground focus:bg-card w-full rounded-2xl border-2 border-transparent px-4 py-3.5 transition-all outline-none focus:border-blue-600 sm:px-5 sm:py-4"
                      />
                    </div>

                    <div className="group">
                      <label className="text-muted-foreground mb-2 block font-mono text-[10px] font-black tracking-[0.24em] uppercase transition-colors group-focus-within:text-blue-600">
                        Feature Name
                      </label>
                      <input
                        type="text"
                        value={featureName}
                        onChange={(e) => setFeatureName(e.target.value)}
                        placeholder="The name of the highlight"
                        className="bg-muted text-foreground focus:bg-card w-full rounded-2xl border-2 border-transparent px-4 py-3.5 transition-all outline-none focus:border-blue-600 sm:px-5 sm:py-4"
                      />
                    </div>

                    <div className="rounded-panel shadow-panel sm:rounded-panel-lg border-border bg-card/85 border p-4 sm:p-5">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-muted-foreground mb-2 font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                            Audience
                          </p>
                          <p className="text-foreground text-lg font-black">
                            {isRecipientsLoading
                              ? "Loading recipients..."
                              : `${selectedRecipientIds.length} of ${recipientOptions.length} recipients selected`}
                          </p>
                          <p className="text-muted-foreground mt-1 text-sm">
                            Pick exactly who should receive this update before
                            you send it.
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={selectAllRecipients}
                            disabled={
                              isRecipientsLoading ||
                              recipientOptions.length === 0
                            }
                            className="border-border bg-card text-foreground rounded-xl border px-4 py-2 text-sm font-semibold disabled:opacity-40"
                          >
                            Select all
                          </button>
                          <button
                            type="button"
                            onClick={clearAllRecipients}
                            disabled={
                              isRecipientsLoading ||
                              selectedRecipientIds.length === 0
                            }
                            className="border-border bg-card text-foreground rounded-xl border px-4 py-2 text-sm font-semibold disabled:opacity-40"
                          >
                            Clear
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
                        {!isRecipientsLoading &&
                          recipientOptions.length === 0 && (
                            <div className="border-border bg-card text-muted-foreground rounded-2xl border border-dashed px-4 py-6 text-sm">
                              No eligible email recipients were found.
                            </div>
                          )}

                        {(recipientOptions ?? []).map((recipient) => {
                          const isSelected = selectedRecipientIds.includes(
                            recipient.id,
                          );

                          return (
                            <label
                              key={recipient.id}
                              className={`flex cursor-pointer items-center gap-4 rounded-2xl border px-4 py-3 transition-all ${
                                isSelected
                                  ? "border-blue-200 bg-blue-50/80 dark:border-blue-950 dark:bg-blue-950"
                                  : "border-border bg-card"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleRecipient(recipient.id)}
                                className="border-border h-4 w-4 rounded text-blue-600 focus:ring-blue-500 dark:text-blue-300"
                              />
                              <div className="min-w-0">
                                <p className="text-foreground truncate font-semibold">
                                  {recipient.githubUsername
                                    ? `@${recipient.githubUsername}`
                                    : recipient.email}
                                </p>
                                <p className="text-muted-foreground truncate text-sm">
                                  {recipient.email}
                                </p>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-5 sm:space-y-6"
                  >
                    <div className="group">
                      <label className="text-muted-foreground mb-2 block font-mono text-[10px] font-black tracking-[0.24em] uppercase transition-colors group-focus-within:text-blue-600">
                        Hook / Intro
                      </label>
                      <textarea
                        value={intro}
                        onChange={(e) => setIntro(e.target.value)}
                        placeholder="Capture their attention..."
                        className="bg-muted text-foreground focus:bg-card h-24 w-full resize-none rounded-2xl border-2 border-transparent px-4 py-3.5 transition-all outline-none focus:border-blue-600 sm:px-5 sm:py-4"
                      />
                    </div>

                    <div className="group">
                      <label className="text-muted-foreground mb-2 block font-mono text-[10px] font-black tracking-[0.24em] uppercase transition-colors group-focus-within:text-blue-600">
                        Detailed Description
                      </label>
                      <textarea
                        value={heroDescription}
                        onChange={(e) => setHeroDescription(e.target.value)}
                        placeholder="Go into the details..."
                        className="bg-muted text-foreground focus:bg-card h-32 w-full resize-none rounded-2xl border-2 border-transparent px-4 py-3.5 transition-all outline-none focus:border-blue-600 sm:px-5 sm:py-4"
                      />
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-5 sm:space-y-6"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-muted-foreground text-sm">
                        Add granular changes to this update
                      </p>
                      <button
                        onClick={addChangeBlock}
                        className="rounded-xl bg-blue-50 px-4 py-2 text-xs font-bold tracking-widest text-blue-600 uppercase transition-all hover:bg-blue-600 hover:text-white dark:bg-blue-950 dark:text-blue-300"
                      >
                        Add Change
                      </button>
                    </div>

                    <div className="space-y-4">
                      {changes.map((change, index) => (
                        <div
                          key={index}
                          className="rounded-panel shadow-panel border-border bg-card/85 relative border p-4 sm:p-5"
                        >
                          {changes.length > 1 && (
                            <button
                              onClick={() => removeChangeBlock(index)}
                              className="text-muted-foreground absolute top-4 right-4 transition-colors hover:text-red-500"
                            >
                              <X size={16} />
                            </button>
                          )}

                          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label className="text-muted-foreground mb-1 block font-mono text-[10px] font-black tracking-[0.2em] uppercase">
                                Type
                              </label>
                              <select
                                value={change.tagClass}
                                onChange={(e) =>
                                  handleChangeUpdate(
                                    index,
                                    "tagClass",
                                    e.target.value,
                                  )
                                }
                                className="border-border bg-card w-full rounded-xl border px-3 py-2 text-sm transition-all outline-none focus:border-blue-600"
                              >
                                <option value="tag-new">New</option>
                                <option value="tag-improved">Improved</option>
                                <option value="tag-fixed">Fixed</option>
                                <option value="tag-security">Security</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-muted-foreground mb-1 block font-mono text-[10px] font-black tracking-[0.2em] uppercase">
                                Label
                              </label>
                              <input
                                type="text"
                                value={change.tag}
                                onChange={(e) =>
                                  handleChangeUpdate(
                                    index,
                                    "tag",
                                    e.target.value,
                                  )
                                }
                                placeholder="e.g. HOT"
                                className="border-border bg-card w-full rounded-xl border px-3 py-2 text-sm transition-all outline-none focus:border-blue-600"
                              />
                            </div>
                          </div>

                          <div className="space-y-4">
                            <input
                              type="text"
                              value={change.title}
                              onChange={(e) =>
                                handleChangeUpdate(
                                  index,
                                  "title",
                                  e.target.value,
                                )
                              }
                              placeholder="Change title"
                              className="border-border bg-card w-full rounded-xl border px-3 py-2 text-sm font-bold transition-all outline-none focus:border-blue-600"
                            />
                            <textarea
                              value={change.description}
                              onChange={(e) =>
                                handleChangeUpdate(
                                  index,
                                  "description",
                                  e.target.value,
                                )
                              }
                              placeholder="Short explanation"
                              className="border-border bg-card h-16 w-full resize-none rounded-xl border px-3 py-2 text-sm transition-all outline-none focus:border-blue-600"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {currentStep === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6 sm:space-y-8"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                      <div className="group">
                        <label className="text-muted-foreground mb-2 block font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                          CTA Label
                        </label>
                        <input
                          type="text"
                          value={primaryCTA}
                          onChange={(e) => setPrimaryCTA(e.target.value)}
                          className="bg-muted text-foreground focus:bg-card w-full rounded-2xl border-2 border-transparent px-4 py-3.5 transition-all outline-none focus:border-blue-600 sm:px-5 sm:py-4"
                        />
                      </div>
                      <div className="group">
                        <label className="text-muted-foreground mb-2 block font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                          Display Date
                        </label>
                        <input
                          type="text"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="bg-muted text-foreground focus:bg-card w-full rounded-2xl border-2 border-transparent px-4 py-3.5 transition-all outline-none focus:border-blue-600 sm:px-5 sm:py-4"
                        />
                      </div>
                    </div>

                    <div className="rounded-panel flex gap-4 border border-blue-100 bg-blue-50/60 p-4 sm:p-6 dark:border-blue-950 dark:bg-blue-950">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                        <AlertCircle size={24} />
                      </div>
                      <div>
                        <p className="text-lg font-black text-blue-900 dark:text-blue-300">
                          Almost there!
                        </p>
                        <p className="text-sm text-blue-700 dark:text-blue-300/70">
                          You are about to send this update to{" "}
                          {selectedRecipientIds.length} selected recipients.
                          Double check the copy and the audience before you
                          continue.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="border-border flex gap-3 border-t p-5 pt-4 sm:gap-4 sm:p-6 sm:pt-4">
                <button
                  onClick={goToPrevStep}
                  disabled={currentStep === 1}
                  className="border-border text-muted-foreground hover:bg-muted flex-1 rounded-2xl border-2 px-4 py-3 text-sm font-bold transition-all disabled:cursor-not-allowed disabled:opacity-30 sm:px-6 sm:py-4"
                >
                  Back
                </button>
                <button
                  onClick={goToNextStep}
                  className="bg-primary flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-xl shadow-blue-200 transition-all hover:bg-blue-800 hover:shadow-blue-300 sm:flex-[1.2] sm:px-6 sm:py-4"
                >
                  {currentStep === 4 ? "Review Broadcast" : "Continue"}
                  {currentStep < 4 && <ChevronRight size={20} />}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EmailComposerModal;
