import { ACTIVITY_FACTORS, ACTIVITY_LABELS } from "../data/customers";
import { ORDER_COPY } from "../data/copy";
import { formatProtein } from "../lib/game";
import type { Customer } from "../types";
import TagChip from "./TagChip";

type CustomerCardProps = {
  customer: Customer;
  dailyTarget: number;
};

export default function CustomerCard({ customer, dailyTarget }: CustomerCardProps) {
  return (
    <section className="customer-card ticket-card">
      <div className="ticket-label">{ORDER_COPY.customerLabel}</div>
      <div className="customer-top">
        <div className="customer-avatar">{customer.icon}</div>
        <div>
          <p className="customer-title">{customer.title}</p>
          <h2>{customer.name}</h2>
          <p className="customer-line">「{customer.line}」</p>
        </div>
      </div>
      <dl className="info-grid">
        <div>
          <dt>{ORDER_COPY.weight}</dt>
          <dd>{customer.weightKg}kg</dd>
        </div>
        <div>
          <dt>{ORDER_COPY.activity}</dt>
          <dd>{ACTIVITY_LABELS[customer.activity]}</dd>
        </div>
        <div>
          <dt>{ORDER_COPY.factor}</dt>
          <dd>{ACTIVITY_FACTORS[customer.activity]}</dd>
        </div>
        <div>
          <dt>{ORDER_COPY.mealScene}</dt>
          <dd>{customer.mealScene}</dd>
        </div>
        <div>
          <dt>{ORDER_COPY.dailyTargetLabel}</dt>
          <dd>{formatProtein(dailyTarget)}</dd>
        </div>
        <div>
          <dt>{ORDER_COPY.mealTargetLabel}</dt>
          <dd>{formatProtein(customer.mealTargetProtein)}</dd>
        </div>
      </dl>
      <div className="tag-row">
        {customer.conditionTags.map((tag) => (
          <TagChip key={tag} label={tag} />
        ))}
      </div>
    </section>
  );
}
