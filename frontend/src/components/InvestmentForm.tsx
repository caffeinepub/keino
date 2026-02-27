import { useState, useEffect } from 'react';
import type { Investment } from '@/backend';
import { useCreateInvestment, useUpdateInvestment } from '@/hooks/useQueries';
import { dateToNanoseconds, nanosecondsToDateInput } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';

interface InvestmentFormProps {
  record?: Investment | null;
  onSuccess: () => void;
  onCancel: () => void;
}

interface FormState {
  date: string;
  amountInvested: string;
  returnProfit: string;
  notes: string;
}

const emptyForm: FormState = {
  date: '',
  amountInvested: '',
  returnProfit: '',
  notes: '',
};

export function InvestmentForm({ record, onSuccess, onCancel }: InvestmentFormProps) {
  const isEdit = !!record;
  const createMutation = useCreateInvestment();
  const updateMutation = useUpdateInvestment();
  const isPending = createMutation.isPending || updateMutation.isPending;

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  useEffect(() => {
    if (record) {
      setForm({
        date: nanosecondsToDateInput(record.date),
        amountInvested: String(record.amountInvested),
        returnProfit: String(record.returnProfit),
        notes: record.notes,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [record]);

  function validate(): boolean {
    const newErrors: Partial<FormState> = {};
    if (!form.date) newErrors.date = 'Date is required';
    if (!form.amountInvested || isNaN(Number(form.amountInvested)) || Number(form.amountInvested) < 0)
      newErrors.amountInvested = 'Valid amount is required';
    if (!form.returnProfit || isNaN(Number(form.returnProfit)) || Number(form.returnProfit) < 0)
      newErrors.returnProfit = 'Valid return/profit is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      date: dateToNanoseconds(form.date),
      amountInvested: BigInt(Math.round(Number(form.amountInvested))),
      returnProfit: BigInt(Math.round(Number(form.returnProfit))),
      notes: form.notes.trim(),
    };

    try {
      if (isEdit && record) {
        await updateMutation.mutateAsync({ id: record.id, ...payload });
      } else {
        await createMutation.mutateAsync(payload);
      }
      onSuccess();
    } catch {
      // error handled by mutation state
    }
  }

  function handleChange(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <DialogHeader>
        <DialogTitle>{isEdit ? 'Edit Investment' : 'Add Investment'}</DialogTitle>
        <DialogDescription>
          {isEdit ? 'Update the details of this investment record.' : 'Enter the details for the new investment record.'}
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-4 py-5">
        <div className="space-y-1.5">
          <Label htmlFor="inv-date">Date</Label>
          <Input
            id="inv-date"
            type="date"
            value={form.date}
            onChange={handleChange('date')}
            className={errors.date ? 'border-destructive' : ''}
          />
          {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="inv-amount">Amount Invested ($)</Label>
            <Input
              id="inv-amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={form.amountInvested}
              onChange={handleChange('amountInvested')}
              className={errors.amountInvested ? 'border-destructive' : ''}
            />
            {errors.amountInvested && <p className="text-xs text-destructive">{errors.amountInvested}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="inv-return">Return / Profit ($)</Label>
            <Input
              id="inv-return"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={form.returnProfit}
              onChange={handleChange('returnProfit')}
              className={errors.returnProfit ? 'border-destructive' : ''}
            />
            {errors.returnProfit && <p className="text-xs text-destructive">{errors.returnProfit}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="inv-notes">Notes <span className="text-muted-foreground font-normal">(optional)</span></Label>
          <Textarea
            id="inv-notes"
            placeholder="Any additional notes..."
            value={form.notes}
            onChange={handleChange('notes')}
            rows={3}
            className="resize-none"
          />
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEdit ? 'Save Changes' : 'Add Record'}
        </Button>
      </DialogFooter>
    </form>
  );
}
