import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSaveProfile } from "@/hooks/useQueries";
import { Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  open: boolean;
  onComplete: (name: string) => void;
};

export function ProfileSetupModal({ open, onComplete }: Props) {
  const [name, setName] = useState("");
  const { mutateAsync: saveProfile, isPending } = useSaveProfile();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    try {
      await saveProfile(trimmed);
      toast.success(`Welcome, ${trimmed}! 🌸`);
      onComplete(trimmed);
    } catch {
      toast.error("Couldn't save your name. Please try again.");
    }
  }

  return (
    <Dialog open={open}>
      <DialogContent
        data-ocid="profile_setup.modal"
        className="max-w-sm rounded-2xl border-border bg-card p-8"
        // Prevent closing by clicking outside
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader className="text-center mb-2">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
          </div>
          <DialogTitle className="font-display text-2xl font-semibold text-foreground">
            Welcome to Æsthética
          </DialogTitle>
          <DialogDescription className="font-body text-sm text-muted-foreground mt-1.5 leading-relaxed">
            Tell us your name so we can personalize your experience.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor="display-name"
              className="font-body text-sm font-medium text-foreground"
            >
              Your name
            </Label>
            <Input
              id="display-name"
              data-ocid="profile_setup.name_input"
              type="text"
              placeholder="e.g. Sophie"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              autoComplete="given-name"
              className="rounded-xl font-body h-11 border-border focus-visible:ring-primary/40"
              maxLength={60}
            />
          </div>

          <Button
            type="submit"
            data-ocid="profile_setup.submit_button"
            disabled={!name.trim() || isPending}
            className="w-full rounded-full h-11 font-body font-medium bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving…
              </>
            ) : (
              "Let's go →"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
