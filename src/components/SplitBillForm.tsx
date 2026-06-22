import { useState } from "react";
import type { Friend } from "../types/friend";
import Button from "./Button";

type Props = {
  selectedFriend: Friend;
  onSplitBill: (value: number) => void;
};

type Payer = "user" | "friend";

const inputClass =
  "flex-1 rounded-xl border border-stone-200 bg-white/80 px-3 py-2 text-sm text-stone-700 placeholder-stone-400 outline-none focus:border-[#d89b73] focus:ring-2 focus:ring-orange-100 disabled:bg-stone-100 disabled:text-stone-400";

const SplitBillForm = ({ selectedFriend, onSplitBill }: Props) => {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const [whoIsPaying, setWhoIsPaying] = useState<Payer>("user");

  const billValue = Number(bill);
  const paidByUserValue = Number(paidByUser);
  const paidByFriend = bill === "" ? "" : billValue - paidByUserValue;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!billValue || paidByUserValue > billValue) return;

    onSplitBill(
      whoIsPaying === "user" ? billValue - paidByUserValue : -paidByUserValue
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-2xl border border-stone-100 bg-[#fdfaf4] p-6 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-stone-700">
        Split a bill with {selectedFriend.name}
      </h2>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-600 sm:flex-row sm:items-center sm:gap-3">
        <span className="sm:w-44">💰 Bill value</span>
        <input
          type="number"
          min={0}
          placeholder="0"
          className={inputClass}
          value={bill}
          onChange={(e) => setBill(e.target.value)}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-600 sm:flex-row sm:items-center sm:gap-3">
        <span className="sm:w-44">🧍 Your expense</span>
        <input
          type="number"
          min={0}
          placeholder="0"
          className={inputClass}
          value={paidByUser}
          onChange={(e) =>
            setPaidByUser(
              Number(e.target.value) > billValue ? paidByUser : e.target.value
            )
          }
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-600 sm:flex-row sm:items-center sm:gap-3">
        <span className="sm:w-44">👬 {selectedFriend.name}'s expense</span>
        <input type="number" disabled className={inputClass} value={paidByFriend} />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-600 sm:flex-row sm:items-center sm:gap-3">
        <span className="sm:w-44">🤑 Who is paying the bill?</span>
        <select
          className={inputClass}
          value={whoIsPaying}
          onChange={(e) => setWhoIsPaying(e.target.value as Payer)}
        >
          <option value="user">You</option>
          <option value="friend">{selectedFriend.name}</option>
        </select>
      </label>

      <div className="self-end">
        <Button type="submit">Split bill</Button>
      </div>
    </form>
  );
};

export default SplitBillForm;
