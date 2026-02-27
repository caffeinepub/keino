import { useState } from 'react';
import type { Order } from '@/backend';
import { useOrders, useDeleteOrder } from '@/hooks/useQueries';
import { formatCurrency } from '@/lib/utils';
import { OrderForm } from './OrderForm';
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
import { Plus, Pencil, Trash2, Loader2, ClipboardList } from 'lucide-react';

function formatOrderDate(createdAt: bigint): string {
  // createdAt is stored as nanoseconds (Int)
  const ms = Number(createdAt / 1_000_000n);
  return new Date(ms).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function CustomerOrdersSection() {
  const { data: records, isLoading } = useOrders();
  const deleteMutation = useDeleteOrder();

  const [formOpen, setFormOpen] = useState(false);
  const [editRecord, setEditRecord] = useState<Order | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Order | null>(null);

  function openAdd() {
    setEditRecord(null);
    setFormOpen(true);
  }

  function openEdit(record: Order) {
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

  // Sort orders by createdAt descending
  const sortedRecords = records
    ? [...records].sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1))
    : [];

  return (
    <section className="w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Customer Orders</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Track and manage customer orders</p>
        </div>
        <Button onClick={openAdd} size="sm" className="gap-1.5">
          <Plus size={15} />
          Place Order
        </Button>
      </div>

      <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : sortedRecords.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <ClipboardList size={36} className="text-muted-foreground mb-3 opacity-50" />
            <p className="text-sm font-medium text-muted-foreground">No orders yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Click "Place Order" to record a customer order
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground">
                    Date
                  </TableHead>
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground">
                    Product
                  </TableHead>
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground text-right">
                    Qty
                  </TableHead>
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground text-right">
                    Unit Price
                  </TableHead>
                  <TableHead className="font-semibold text-xs uppercase tracking-wide text-muted-foreground text-right">
                    Total
                  </TableHead>
                  <TableHead className="w-20" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedRecords.map((record) => (
                  <TableRow key={String(record.id)} className="hover:bg-muted/20 transition-colors">
                    <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                      {formatOrderDate(record.createdAt)}
                    </TableCell>
                    <TableCell className="text-sm font-medium">{record.productName}</TableCell>
                    <TableCell className="text-sm text-right">{String(record.quantity)}</TableCell>
                    <TableCell className="text-sm text-right">
                      {formatCurrency(record.priceAtOrder)}
                    </TableCell>
                    <TableCell className="text-sm font-semibold text-right">
                      {formatCurrency(record.total)}
                    </TableCell>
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
      <Dialog
        open={formOpen}
        onOpenChange={(open) => {
          if (!open) {
            setFormOpen(false);
            setEditRecord(null);
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <OrderForm
            record={editRecord}
            onSuccess={handleFormSuccess}
            onCancel={() => {
              setFormOpen(false);
              setEditRecord(null);
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Order?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the order for{' '}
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
