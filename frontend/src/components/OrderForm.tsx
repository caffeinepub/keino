import { useState, useEffect, useMemo } from 'react';
import type { Order } from '@/backend';
import { useCreateOrder, useUpdateOrder, useProducts } from '@/hooks/useQueries';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';

interface OrderFormProps {
  record?: Order | null;
  onSuccess: () => void;
  onCancel: () => void;
}

interface FormState {
  productId: string;
  quantity: string;
}

const emptyForm: FormState = { productId: '', quantity: '' };

export function OrderForm({ record, onSuccess, onCancel }: OrderFormProps) {
  const isEdit = !!record;
  const createMutation = useCreateOrder();
  const updateMutation = useUpdateOrder();
  const isPending = createMutation.isPending || updateMutation.isPending;

  const { data: products = [] } = useProducts();

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  useEffect(() => {
    if (record) {
      setForm({
        productId: String(record.productId),
        quantity: String(record.quantity),
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [record]);

  const selectedProduct = useMemo(
    () => products.find((p) => String(p.id) === form.productId) ?? null,
    [products, form.productId],
  );

  const computedTotal = useMemo(() => {
    if (!selectedProduct || !form.quantity) return null;
    const qty = Number(form.quantity);
    if (isNaN(qty) || qty <= 0) return null;
    return selectedProduct.price * qty;
  }, [selectedProduct, form.quantity]);

  function validate(): boolean {
    const newErrors: Partial<FormState> = {};
    if (!form.productId) newErrors.productId = 'Please select a product';
    const qty = Number(form.quantity);
    if (!form.quantity || isNaN(qty) || qty <= 0 || !Number.isInteger(qty))
      newErrors.quantity = 'Quantity must be a positive whole number';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || !selectedProduct) return;

    const qty = BigInt(Math.round(Number(form.quantity)));
    const priceAtOrder = selectedProduct.price;
    const total = priceAtOrder * Number(qty);
    const createdAt = record ? record.createdAt : BigInt(Date.now()) * 1_000_000n;

    const payload = {
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      quantity: qty,
      priceAtOrder,
      total,
      createdAt,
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

  return (
    <form onSubmit={handleSubmit} noValidate>
      <DialogHeader>
        <DialogTitle>{isEdit ? 'Edit Order' : 'Place Order'}</DialogTitle>
        <DialogDescription>
          {isEdit
            ? 'Update the details of this customer order.'
            : 'Select a product and enter the quantity to place a new order.'}
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-4 py-5">
        {/* Product selector */}
        <div className="space-y-1.5">
          <Label htmlFor="order-product">Product</Label>
          <Select
            value={form.productId}
            onValueChange={(val) => {
              setForm((prev) => ({ ...prev, productId: val }));
              if (errors.productId) setErrors((prev) => ({ ...prev, productId: undefined }));
            }}
          >
            <SelectTrigger
              id="order-product"
              className={errors.productId ? 'border-destructive' : ''}
            >
              <SelectValue placeholder="Select a product…" />
            </SelectTrigger>
            <SelectContent>
              {products.length === 0 ? (
                <SelectItem value="__none__" disabled>
                  No products available
                </SelectItem>
              ) : (
                products.map((p) => (
                  <SelectItem key={String(p.id)} value={String(p.id)}>
                    {p.name} — {formatCurrency(p.price)}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
          {errors.productId && <p className="text-xs text-destructive">{errors.productId}</p>}
        </div>

        {/* Quantity */}
        <div className="space-y-1.5">
          <Label htmlFor="order-qty">Quantity</Label>
          <Input
            id="order-qty"
            type="number"
            min="1"
            step="1"
            placeholder="1"
            value={form.quantity}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, quantity: e.target.value }));
              if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: undefined }));
            }}
            className={errors.quantity ? 'border-destructive' : ''}
          />
          {errors.quantity && <p className="text-xs text-destructive">{errors.quantity}</p>}
        </div>

        {/* Computed total */}
        {computedTotal !== null && (
          <div className="rounded-md bg-muted/50 border border-border px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Order Total</span>
            <span className="text-base font-semibold text-foreground">
              {formatCurrency(computedTotal)}
            </span>
          </div>
        )}
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEdit ? 'Save Changes' : 'Place Order'}
        </Button>
      </DialogFooter>
    </form>
  );
}
