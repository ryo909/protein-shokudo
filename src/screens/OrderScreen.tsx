import AppShell from "../components/AppShell";
import CustomerCard from "../components/CustomerCard";
import NoticeBox from "../components/NoticeBox";
import PrimaryButton from "../components/PrimaryButton";
import { ACTIVITY_DESCRIPTIONS } from "../data/customers";
import { ORDER_COPY } from "../data/copy";
import { formatProtein } from "../lib/game";
import type { Customer } from "../types";

type OrderScreenProps = {
  customer: Customer;
  customerNumber: number;
  customerCount: number;
  dailyTarget: number;
  onBack: () => void;
  onAccept: () => void;
};

export default function OrderScreen({
  customer,
  customerNumber,
  customerCount,
  dailyTarget,
  onBack,
  onAccept
}: OrderScreenProps) {
  return (
    <AppShell title={ORDER_COPY.screenTitle} onBack={onBack}>
      <p className="screen-kicker">
        {customerNumber}/{customerCount}人目の注文伝票
      </p>
      <CustomerCard customer={customer} dailyTarget={dailyTarget} />
      <section className="target-ticket">
        <div>
          <span>{ORDER_COPY.dailyTargetLabel}</span>
          <strong>{formatProtein(dailyTarget)}</strong>
        </div>
        <div>
          <span>{ORDER_COPY.mealTargetLabel}</span>
          <strong>{formatProtein(customer.mealTargetProtein)}</strong>
        </div>
      </section>
      <NoticeBox title="厨房メモ">
        <p>{ACTIVITY_DESCRIPTIONS[customer.activity]}</p>
      </NoticeBox>
      <PrimaryButton onClick={onAccept}>{ORDER_COPY.cta}</PrimaryButton>
    </AppShell>
  );
}
