import React, { useState } from "react";
import { toast } from "sonner";
import { GitCommitHorizontal, GitPullRequest } from "lucide-react";
import { useCommitType } from "../../hooks/useCommitType";
import { useOnboarding } from "../../context/onboarding-context";
import { LiquidTabs } from "@/components/ui/liquid-tabs";

const COMMIT_TYPES = [
  { value: "direct", label: "Direct", icon: GitCommitHorizontal },
  { value: "pull-request", label: "Pull Request", icon: GitPullRequest },
];

const CommitTypeToggle = () => {
  const { commitType, saveCommitType } = useCommitType();
  const onboarding = useOnboarding();
  const [isSaving, setIsSaving] = useState(false);

  const handleSelect = async (nextType) => {
    if (isSaving || nextType === commitType) return;

    setIsSaving(true);

    try {
      const savedType = await saveCommitType(nextType);
      toast.success(
        savedType === "pull-request"
          ? "README updates will be raised as pull requests"
          : "README updates will be committed directly",
      );
      onboarding?.refresh();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not update commit type. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <LiquidTabs
      aria-label="README commit type"
      aria-busy={isSaving}
      options={COMMIT_TYPES}
      value={commitType}
      onChange={handleSelect}
      disabled={isSaving}
      compact
      className="shrink-0"
    />
  );
};

export default CommitTypeToggle;
