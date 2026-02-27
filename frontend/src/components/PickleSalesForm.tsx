import { useState, useEffect } from 'react';
import type { PickleSales } from '@/backend';
import { useCreatePickleSale, useUpdatePickleSale } from '@/hooks/useQueries';
import { dateToNanoseconds, nanosecondsToDateInput } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';

interface PickleSalesFormProps {
  record?: PickleSales | null;
  onSuccess: () => void;
  onCancel: () => void;
}

interface FormState {
  date: string;
  productName: string;
  quantity: string;
  price: string;
  buyer: string;
}

const emptyForm: FormState = {
  date: '',
  productName: '',
  quantity: '',
  price: '',
  buyer: '',
};

export function PickleSalesForm({ record, onSuccess, onCancel }: PickleSalesFormProps) {
  const isEdit = !!record;
  const createMutation = useCreatePickleSale();
  const updateMutation = useUpdatePickleSale();
  const isPending = createMutation.isPending || updateMutation.isPending;

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  useEffect(() => {
    if (record) {
      setForm({
        date: nanosecondsToDateInput(record.date),
        productName: record.productName,
        quantity: String(record.quantity),
        price: String(record.price),
        buyer: record.buyer,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [record]);

  function validate(): boolean {
    const newErrors: Partial<FormState> = {};
    if (!form.date) newErrors.date = 'Date is required';
    if (!form.productName.trim()) newErrors.productName = 'Product name is required';
    if (!form.quantity || isNaN(Number(form.quantity)) || Number(form.quantity) <= 0)
      newErrors.quantity = 'Valid quantity is required';
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) < 0)
      newErrors.price = 'Valid price is required';
    if (!form.buyer.trim()) newErrors.buyer = 'Buyer is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      date: dateToNanoseconds(form.date),
      productName: form.productName.trim(),
      quantity: BigInt(Math.round(Number(form.quantity))),
      price: BigInt(Math.round(Number(form.price))),
      buyer: form.buyer.trim(),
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
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <DialogHeader>
        <DialogTitle>{isEdit ? 'Edit Pickle Sale' : 'Add Pickle Sale'}</DialogTitle>
        <DialogDescription>
          {isEdit ? 'Update the details of this sale record.' : 'Enter the details for the new sale record.'}
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-4 py-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="ps-date">Date</Label>
            <Input
              id="ps-date"
              type="date"
              value={form.date}
              onChange={handleChange('date')}
              className={errors.date ? 'border-destructive' : ''}
            />
            {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ps-buyer">Buyer</Label>
            <Input
              id="ps-buyer"
              placeholder="e.g. John Doe"
              value={form.buyer}
              onChange={handleChange('buyer')}
              className={errors.buyer ? 'border-destructive' : ''}
            />
            {errors.buyer && <p className="text-xs text-destructive">{errors.buyer}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="ps-product">Product Name</Label>
          <Input
            id="ps-product"
            placeholder="e.g. Dill Pickles 500g"
            value={form.productName}
            onChange={handleChange('productName')}
            className={errors.productName ? 'border-destructive' : ''}
          />
          {errors.productName && <p className="text-xs text-destructive">{errors.productName}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="ps-quantity">Quantity</Label>
            <Input
              id="ps-quantity"
              type="number"
              min="1"
              placeholder="0"
              value={form.quantity}
              onChange={handleChange('quantity')}
              className={errors.quantity ? 'border-destructive' : ''}
            />
            {errors.quantity && <p className="text-xs text-destructive">{errors.quantity}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ps-price">Price (per unit, $)</Label>
            <Input
              id="ps-price"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={form.price}
              onChange={handleChange('price')}
              className={errors.price ? 'border-destructive' : ''}
            />
            {errors.price && <p className="text-xs text-destructive">{errors.price}</p>}
          </div>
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
