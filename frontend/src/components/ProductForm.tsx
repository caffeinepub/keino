import { useState, useEffect } from 'react';
import type { Product } from '@/backend';
import { useCreateProduct, useUpdateProduct } from '@/hooks/useQueries';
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

interface ProductFormProps {
  record?: Product | null;
  onSuccess: () => void;
  onCancel: () => void;
}

interface FormState {
  name: string;
  price: string;
}

const emptyForm: FormState = { name: '', price: '' };

export function ProductForm({ record, onSuccess, onCancel }: ProductFormProps) {
  const isEdit = !!record;
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const isPending = createMutation.isPending || updateMutation.isPending;

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  useEffect(() => {
    if (record) {
      setForm({ name: record.name, price: String(record.price) });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [record]);

  function validate(): boolean {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = 'Product name is required';
    const priceNum = Number(form.price);
    if (!form.price || isNaN(priceNum) || priceNum <= 0)
      newErrors.price = 'Price must be a positive number';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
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
        <DialogTitle>{isEdit ? 'Edit Product' : 'Add Product'}</DialogTitle>
        <DialogDescription>
          {isEdit
            ? 'Update the details of this product.'
            : 'Enter the details for the new food product.'}
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-4 py-5">
        <div className="space-y-1.5">
          <Label htmlFor="prod-name">Product Name</Label>
          <Input
            id="prod-name"
            type="text"
            placeholder="e.g. Spicy Pickle Jar"
            value={form.name}
            onChange={handleChange('name')}
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="prod-price">Price ($)</Label>
          <Input
            id="prod-price"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            value={form.price}
            onChange={handleChange('price')}
            className={errors.price ? 'border-destructive' : ''}
          />
          {errors.price && <p className="text-xs text-destructive">{errors.price}</p>}
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEdit ? 'Save Changes' : 'Add Product'}
        </Button>
      </DialogFooter>
    </form>
  );
}
