import { useState } from 'react';
import type { PickleSales } from '@/backend';
import { usePickleSales, useDeletePickleSale } from '@/hooks/useQueries';
import { formatCurrency, formatDate } from '@/lib/utils';
import { PickleSalesForm } from './PickleSalesForm';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, Pencil, Trash2, Loader2, PackageOpen } from 'lucide-react';

export function PicklesSalesSection() {
  const { data: records, isLoading } = usePickleSales();
  const deleteMutation = useDeletePickleSale();

  const [formOpen, setFormOpen] = useState(false);
  const [editRecord, setEditRecord] = useState<PickleSales | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PickleSales | null>(null);

  function openAdd() {
    setEditRecord(null);
    setFormOpen(true);
  }

  function openEdit(record: PickleSales) {
    setEditRecord(record);
    setFormOpen(true);
  }

  function handleFormSuccess() {
    setFormOpen(false);
    setEditRecord(null);
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await deleteMutation.mutateAsync(deleteTarget.id);
    setDeleteTarget(null);
  }

  return (
    <section className="w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Pickles Sales</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Track your pickle product sales</p>
        </div>
        <Button onClick={openAdd} size="sm" className="gap-1.5">
          <Plus size={15} />
          Add Record
        </Button>
      </div>

      <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : !records || records.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <PackageOpen size={36} className="text-muted-foreground mb-3 opacity-50" />
            <p className="text-sm font-medium text-muted-foreground">No sales records yet</p>
            <p className="text-xs text-muted-foreground mt-1">Click "Add Record" to get started</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground">Date</TableHead>
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground">Product</TableHead>
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground text-right">Qty</TableHead>
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground text-right">Price</TableHead>
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground text-right">Total</TableHead>
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground">Buyer</TableHead>
                  <TableHead className="w-20"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={String(record.id)} className="hover:bg-muted/20 transition-colors">
                    <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                      {formatDate(record.date)}
                    </TableCell>
                    <TableCell className="text-sm font-medium">{record.productName}</TableCell>
                    <TableCell className="text-sm text-right">{String(record.quantity)}</TableCell>
                    <TableCell className="text-sm text-right">{formatCurrency(record.price)}</TableCell>
                    <TableCell className="text-sm font-medium text-right">
                      {formatCurrency(record.price * record.quantity)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{record.buyer}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground hover:text-foreground"
                          onClick={() => openEdit(record)}
                        >
                          <Pencil size={13} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive"
                          onClick={() => setDeleteTarget(record)}
                        >
                          <Trash2 size={13} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Add / Edit Dialog */}
      <Dialog open={formOpen} onOpenChange={(open) => { if (!open) { setFormOpen(false); setEditRecord(null); } }}>
        <DialogContent className="sm:max-w-md">
          <PickleSalesForm
            record={editRecord}
            onSuccess={handleFormSuccess}
            onCancel={() => { setFormOpen(false); setEditRecord(null); }}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => { if (!open) setDeleteTarget(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Sale Record?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the sale record for{' '}
              <strong>{deleteTarget?.productName}</strong>. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
