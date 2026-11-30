'use client';

import { AdminOrder, OrderStatus, WholesaleLead } from '@/types/admin';
import { MdCheckCircle, MdLocalShipping, MdStorefront } from 'react-icons/md';

interface AdminOrdersPanelProps {
  orders: AdminOrder[];
  leads: WholesaleLead[];
  error: string;
  onChangeStatus: (id: string, status: OrderStatus) => void;
}

function statusLabel(status: OrderStatus) {
  switch (status) {
    case 'new': return 'New';
    case 'confirmed': return 'Confirmed';
    case 'delivered': return 'Delivered';
    case 'cancelled': return 'Cancelled';
  }
}

export default function AdminOrdersPanel({
  orders,
  leads,
  error,
  onChangeStatus,
}: AdminOrdersPanelProps) {
  return (
    <div className="space-y-8">
      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          {error}
        </p>
      )}

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#244C38] font-heading">Orders ({orders.length})</h2>
        </div>
        {orders.length === 0 ? (
          <p className="rounded-2xl border border-stone-200 bg-white p-5 text-sm text-stone-500">No orders yet.</p>
        ) : orders.map((order) => {
          const nextStatus: OrderStatus | null =
            order.status === 'new' ? 'confirmed' : order.status === 'confirmed' ? 'delivered' : null;
          return (
            <article key={order.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-bold text-[#303630]">{order.customer_name}</h3>
                  <a className="text-sm text-[#244C38] underline" href={`tel:${order.customer_phone}`}>
                    {order.customer_phone}
                  </a>
                  <p className="mt-1 text-sm text-stone-600">{order.customer_address}</p>
                  {order.customer_notes && <p className="mt-1 text-xs text-stone-500">{order.customer_notes}</p>}
                  <p className="mt-1 text-[11px] text-stone-400">{new Date(order.created_at).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#244C38]/10 px-3 py-1 text-xs font-semibold text-[#244C38]">
                    {statusLabel(order.status)}
                  </span>
                  {nextStatus && (
                    <button
                      type="button"
                      onClick={() => onChangeStatus(order.id, nextStatus)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#244C38] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1a3829]"
                    >
                      {nextStatus === 'confirmed' ? <MdCheckCircle size={15} /> : <MdLocalShipping size={15} />}
                      {nextStatus === 'confirmed' ? 'Confirm' : 'Mark delivered'}
                    </button>
                  )}
                </div>
              </div>
              <ul className="mt-3 space-y-1 border-t border-stone-100 pt-3 text-xs text-stone-600">
                {order.items.map((item, index) => (
                  <li key={`${order.id}-${index}`} className="flex justify-between gap-3">
                    <span>{item.name_en} × {item.quantity} ({item.weight})</span>
                    <span className="shrink-0">Rs. {item.line_total}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap justify-between gap-2 border-t border-stone-100 pt-3 text-xs text-stone-600">
                <span>Subtotal Rs. {order.subtotal} · Delivery Rs. {order.delivery_charge} · {order.payment_method}</span>
                <strong className="text-sm text-[#244C38]">Total Rs. {order.total}</strong>
              </div>
            </article>
          );
        })}
      </section>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[#244C38] font-heading">
          <MdStorefront /> Wholesale leads ({leads.length})
        </h2>
        {leads.length === 0 ? (
          <p className="rounded-2xl border border-stone-200 bg-white p-5 text-sm text-stone-500">No wholesale enquiries yet.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {leads.map((lead) => (
              <article key={lead.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
                <h3 className="font-bold text-[#303630]">{lead.shop_name}</h3>
                <p className="text-xs text-stone-600">{lead.owner_name} · {lead.location}</p>
                <a className="mt-1 inline-block text-xs text-[#244C38] underline" href={`tel:${lead.phone}`}>{lead.phone}</a>
                <p className="mt-2 text-xs text-stone-600">{lead.categories.join(', ')}</p>
                <p className="mt-1 text-xs text-stone-600">{lead.monthly_volume}</p>
                {lead.notes && <p className="mt-1 text-xs text-stone-500">{lead.notes}</p>}
                <p className="mt-2 text-[11px] text-stone-400">{new Date(lead.created_at).toLocaleString()}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
